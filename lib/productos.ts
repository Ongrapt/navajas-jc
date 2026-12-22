// ─────────────────────────────────────────────────────────────
// CATÁLOGO — Navajas Javier Calleros (10 modelos)
//
// REVISA ANTES DE PUBLICAR:
//  • precio: en CENTAVOS.
//  • Las líneas se suman a la medida base de una pulgada en todos los modelos.
//  • imagen: apuntan a /public/fotos/navaja-<slug>.jpg (los nombres reales
//    de tus archivos). Ajusta la línea "imagen" si renombras algo.
//  • patentado: true marca la Cobra como pieza destacada y aparte.
// ─────────────────────────────────────────────────────────────

export type Producto = {
  slug: string;
  nombre: string;
  linea: string;
  precio: number;       // en centavos MXN
  medida: string;
  material: string;
  descripcion: string;
  imagen?: string;
  patentado?: boolean;  // pieza destacada / exclusiva
  tiempoProduccion: string;
  oculto?: boolean;     // no aparece en el catálogo público, pero sí es comprable por su slug
  precioPromo?: number;    // en centavos; precio mientras la promoción está vigente
  precioAnterior?: number; // lo calcula precioVigente(); se muestra tachado (no llenar a mano)
};

const MEDIDA = "1 pulgada más 1 a 5 líneas · Doble filo";
const M35 = "Acero M35, forjado y afilado a mano";
const S705 = "Acero S705, forjado y afilado a mano";
const TIEMPO_PRODUCCION =
  "Fabricación artesanal por pedido. Tu navaja estará lista en 3 a 5 días hábiles antes del envío.";

export const MEDIDA_PENDIENTE = "Medida por confirmar por WhatsApp";
export const MEDIDAS_DISPONIBLES = ["1 línea", "2 líneas", "3 líneas", "4 líneas", "5 líneas"] as const;
export type MedidaSeleccionable = (typeof MEDIDAS_DISPONIBLES)[number];

export const productos: Producto[] = [
  {
    slug: "cobra",
    nombre: "Cobra",
    linea: "Modelo Patentado",
    precio: 300000,
    medida: MEDIDA,
    material: S705,
    descripcion: "La hoja nace fuera del centro y dibuja una S que recuerda la silueta de una cobra vista de frente. Este modelo patentado se forja en acero S705.",
    imagen: "/fotos/navaja-cobra.jpg",
    patentado: true,
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "destripadora",
    nombre: "Destripadora",
    linea: "Línea Clásica",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Destripadora tiene una base ancha y una curva interior profunda. El perfil se estrecha de forma marcada en el tramo superior.",
    imagen: "/fotos/navaja-destripadora.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "bayoneta",
    nombre: "Bayoneta",
    linea: "Línea Clásica",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Bayoneta se reconoce por su perfil casi recto. La hoja forma una silueta triangular con una ligera inclinación hacia la punta.",
    imagen: "/fotos/navaja-bayoneta.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "cola-de-rata",
    nombre: "Cola de Rata",
    linea: "Línea Heritage",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Cola de Rata cambia de dirección a media altura. Ese ángulo separa la base corta del tramo superior, más fino y alargado.",
    imagen: "/fotos/navaja-cola-de-rata.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "especial-jalon",
    nombre: "Especial Jalón",
    linea: "Línea Heritage",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Especial Jalón tiene una curva interior corta junto a la base. A partir de ahí, la hoja sigue una línea inclinada hasta la punta.",
    imagen: "/fotos/navaja-especial-jalon.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "especial-calleros",
    nombre: "Especial Calleros",
    linea: "Línea Heritage",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Especial Calleros es el modelo insignia del taller. Su contorno exterior redondeado se prolonga en una curva continua desde la base.",
    imagen: "/fotos/navaja-especial-calleros.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "guadana",
    nombre: "Guadaña",
    linea: "Línea Maestra",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Guadaña toma su nombre de su parecido con una hoz. El arco amplio de la hoja se aprecia de perfil, desde el arranque hasta la punta.",
    imagen: "/fotos/navaja-guadana.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "m35",
    nombre: "M35",
    linea: "Línea Maestra",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "El modelo M35 lleva el nombre del acero con el que se forja. Su silueta combina una base redondeada con una curva larga que se afina gradualmente.",
    imagen: "/fotos/navaja-m35.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "media-luna",
    nombre: "Media Luna",
    linea: "Línea Maestra",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "En la Media Luna, los dos bordes de la hoja dibujan una silueta de creciente. La transición entre la base y la curva es suave.",
    imagen: "/fotos/navaja-media-luna.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "taconuda",
    nombre: "Taconuda",
    linea: "Línea Maestra",
    precio: 230000,
    medida: MEDIDA,
    material: M35,
    descripcion: "La Taconuda se distingue por el tacón que sobresale en la base de la hoja. Sobre ese detalle se levanta un perfil curvo y estrecho.",
    imagen: "/fotos/navaja-taconuda.jpg",
    tiempoProduccion: TIEMPO_PRODUCCION,
  },
  {
    slug: "prueba",
    nombre: "PRODUCTO DE PRUEBA - NO COMPRAR",
    linea: "Prueba interna",
    precio: 100, // $1.00 MXN — para probar el flujo completo sin gastar de más
    medida: "N/A (producto de prueba)",
    material: "N/A — no es una navaja real",
    descripcion:
      "Producto interno para verificar el flujo completo de compra (carrito, checkout, dirección y pago con Mercado Pago) sin usar navajas reales. No aparece en el catálogo público.",
    tiempoProduccion: "No aplica — producto de prueba.",
    oculto: true,
  },
];

// ─────────────────────────────────────────────────────────────
// PROMOCIONES — hoy no hay ninguna activa; todos los productos se venden a
// su `precio` normal. Para lanzar una promo: pon `precioPromo` en los
// productos que apliquen y cambia FIN_PROMO a la fecha en que termina.
// ─────────────────────────────────────────────────────────────
export const FIN_PROMO = new Date("2026-11-17T00:00:00-06:00");

export function promoActiva(ahora: Date = new Date()): boolean {
  return ahora < FIN_PROMO;
}

// Devuelve el producto con el precio que aplica en este momento. Si la promo
// está vigente, `precio` pasa a ser el de promoción y `precioAnterior` el normal.
export function precioVigente(p: Producto, ahora: Date = new Date()): Producto {
  if (p.precioPromo !== undefined && promoActiva(ahora)) {
    return { ...p, precio: p.precioPromo, precioAnterior: p.precio };
  }
  return { ...p, precioAnterior: undefined };
}

// Lo que se muestra en el catálogo público: excluye productos ocultos
// (como el producto de prueba) aunque sí sigan siendo comprables por su slug.
export function obtenerProductosVisibles(ahora: Date = new Date()): Producto[] {
  return productos.filter((p) => !p.oculto).map((p) => precioVigente(p, ahora));
}

export function buscarProducto(slug: string, ahora: Date = new Date()): Producto | undefined {
  const p = productos.find((p) => p.slug === slug);
  return p ? precioVigente(p, ahora) : undefined;
}
