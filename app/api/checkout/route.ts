import { createHmac, randomBytes } from "node:crypto";
import { precioPorDocena } from "@/lib/mayoreo";
import { buscarCP } from "@/lib/codigoPostal";
import { NextRequest, NextResponse } from "next/server";
import { MercadoPagoConfig, Preference } from "mercadopago";
import { buscarProducto, MEDIDAS_DISPONIBLES, MEDIDA_PENDIENTE } from "@/lib/productos";
import { cotizarEstafeta } from "@/lib/skydropx";

// Checkout Pro: creamos una "preferencia" en el servidor y devolvemos el
// init_point (la URL alojada de Mercado Pago). El cliente NUNCA ve datos de
// tarjeta: todo ocurre en el dominio seguro de Mercado Pago.

type ItemEntrada = { slug: string; cantidad: number; medida?: string };
type EnvioEntrada = {
  cp: string;
  estado: string;
  municipio: string;
  colonia: string;
  servicioCodigo: string;
  totalCentavos: number;
};
type CompradorEntrada = {
  nombre: string;
  telefono: string;
  email: string;
  calle: string;
  cp: string;
  colonia: string;
  estado: string;
  municipio: string;
};

// Arma payer.address y shipments.receiver_address con los datos del
// formulario, en la forma exacta que espera el SDK de Mercado Pago.
function construirPayerYEnvio(c: CompradorEntrada) {
  const partesNombre = c.nombre.trim().split(/\s+/).filter(Boolean);
  const calleConColonia = c.colonia ? `${c.calle}, ${c.colonia}` : c.calle;

  const payer: {
    name?: string;
    surname?: string;
    email?: string;
    phone?: { number?: string };
    address?: { zip_code?: string; street_name?: string };
  } = {
    name: partesNombre[0],
    email: c.email,
    address: {
      zip_code: c.cp,
      street_name: calleConColonia,
    },
  };
  if (partesNombre.length > 1) payer.surname = partesNombre.slice(1).join(" ");
  if (c.telefono) payer.phone = { number: c.telefono };

  const shipments = {
    receiver_address: {
      zip_code: c.cp,
      street_name: calleConColonia,
      city_name: c.municipio,
      state_name: c.estado,
      country_name: "México",
    },
  };

  return { payer, shipments };
}

export async function POST(req: NextRequest) {
  if (process.env.NEXT_PUBLIC_VISTA_PREVIA === "1") {
    return NextResponse.json({ error: "Vista previa sin pagos." }, { status: 403 });
  }
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token || token.startsWith("APP_USR-xxxx")) {
    return NextResponse.json(
      { error: "Falta configurar MP_ACCESS_TOKEN en el archivo .env" },
      { status: 500 }
    );
  }

  let body: { items?: ItemEntrada[]; envio?: EnvioEntrada; comprador?: CompradorEntrada };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida." }, { status: 400 });
  }

  if (!Array.isArray(body?.items) || !body.comprador || !body.envio) {
    return NextResponse.json({ error: "Se requieren carrito, comprador y envío." }, { status: 400 });
  }
  const c = body.comprador;
  const direccion = typeof c.cp === "string" && /^\d{5}$/.test(c.cp) && buscarCP(c.cp);
  if (![c.nombre, c.telefono, c.email, c.calle, c.colonia, c.estado, c.municipio].every(
    valor => typeof valor === "string" && valor.trim()
  ) || !direccion || direccion.estado !== c.estado || direccion.municipio !== c.municipio ||
    !direccion.colonias.includes(c.colonia) || body.envio.cp !== c.cp ||
    body.envio.estado !== c.estado || body.envio.municipio !== c.municipio ||
    body.envio.colonia !== c.colonia) {
    return NextResponse.json({ error: "Revisa los datos del comprador y la dirección de envío." }, { status: 400 });
  }
  const entrada = body.items;
  if (entrada.length === 0) {
    return NextResponse.json({ error: "El carrito está vacío." }, { status: 400 });
  }

  // IMPORTANTE: los precios se toman del servidor (lib/productos.ts),
  // nunca del cliente. Así nadie puede alterar el importe desde el navegador.
  // La medida o su confirmación pendiente se incluye en el
  // título del ítem para que se vea en el panel de Mercado Pago.
  let docenasM35 = 0;
  for (const item of entrada) {
    if (!Number.isSafeInteger(item?.cantidad) || item.cantidad < 1) {
      return NextResponse.json({ error: "Cantidad inválida." }, { status: 400 });
    }
    if (item.slug === "m35") docenasM35 += item.cantidad;
  }
  const items = [];
  for (const it of entrada) {
    const p = buscarProducto(it?.slug);
    if (!p || (p.oculto && process.env.NODE_ENV !== "development")) {
      return NextResponse.json({ error: "Producto no disponible." }, { status: 400 });
    }
    const medida = it.medida == null || it.medida === "" ? MEDIDA_PENDIENTE : it.medida;
    if (medida !== MEDIDA_PENDIENTE && !MEDIDAS_DISPONIBLES.some(m => m === medida)) {
      return NextResponse.json(
        { error: `Medida inválida para ${p.nombre}.` },
        { status: 400 }
      );
    }
    const cantidad = it.cantidad;
    items.push({
      id: p.slug,
      title: `${p.nombre} — ${p.linea} — ${medida}`,
      description: `Medida: ${medida}`,
      quantity: cantidad,
      unit_price: precioPorDocena(p, docenasM35) / 100, // centavos -> pesos
      currency_id: "MXN",
    });
  }

  // Envío obligatorio: igual que con los productos, el precio NUNCA se toma
  // del navegador — se vuelve a cotizar con Skydropx en el servidor y se usa
  // el precio de la opción elegida solo si sigue existiendo.
  if (body.envio) {
    const { cp, estado, municipio, colonia, servicioCodigo } = body.envio;
    if (!cp || !estado || !municipio || !colonia || !servicioCodigo) {
      return NextResponse.json({ error: "Datos de envío incompletos." }, { status: 400 });
    }
    let cotizacion;
    try {
      cotizacion = await cotizarEstafeta({
        postal_code: cp,
        area_level1: estado,
        area_level2: municipio,
        area_level3: colonia,
      });
    } catch (e) {
      console.error("Error revalidando envío con Skydropx:", e);
      return NextResponse.json(
        { error: "No se pudo confirmar el costo de envío. Intenta de nuevo." },
        { status: 502 }
      );
    }
    const opcion = cotizacion.opciones.find((o) => o.codigo === servicioCodigo);
    if (!opcion || !Number.isFinite(opcion.total) || opcion.total <= 0 ||
        Math.round(opcion.total * 100) !== body.envio.totalCentavos) {
      return NextResponse.json(
        { error: "El costo de envío cambió o ya no está disponible. Vuelve a verificar tu código postal." },
        { status: 409 }
      );
    }
    items.push({
      id: `envio-${opcion.codigo}`,
      title: `Envío — Estafeta ${opcion.servicio}`,
      quantity: 1,
      unit_price: opcion.total,
      currency_id: "MXN",
    });
  }

  const { payer, shipments } = construirPayerYEnvio(c);
  const hoy = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const referencia = `NJC-${hoy}-${randomBytes(4).toString("hex").toUpperCase()}`;
  const total = items.reduce((sum, item) => sum + Math.round(item.unit_price * 100) * item.quantity, 0);

  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  // Mercado Pago exige https en back_urls.success para poder usar auto_return.
  // En desarrollo local (http://localhost) lo omitimos para no romper la preferencia.
  const esHttps = site.startsWith("https://");

  try {
    const client = new MercadoPagoConfig({ accessToken: token });
    const preference = new Preference(client);
    const result = await preference.create({
      body: {
        items,
        payer,
        shipments,
        external_reference: referencia,
        ...(esHttps ? { notification_url: `${site}/api/webhooks/mercadopago?source_news=webhooks` } : {}),
        back_urls: {
          success: `${site}/gracias`,
          pending: `${site}/pago-pendiente`,
          failure: `${site}/pago-error`,
        },
        ...(esHttps ? { auto_return: "approved" as const } : {}),
        statement_descriptor: "NAVAJAS JC",
      },
    });

    const respuesta = NextResponse.json({ init_point: result.init_point, pedido: referencia });
    const firma = createHmac("sha256", token).update(`pedido:${referencia}:${total}`).digest("hex");
    respuesta.cookies.set("pedido_jc", JSON.stringify({ referencia, total, firma }), {
      httpOnly: true, secure: esHttps, sameSite: "lax", path: "/gracias", maxAge: 86400,
    });
    return respuesta;
  } catch (e) {
    console.error("Error creando preferencia MP:", e);
    return NextResponse.json(
      { error: "No se pudo conectar con Mercado Pago. Revisa tu token." },
      { status: 502 }
    );
  }
}
