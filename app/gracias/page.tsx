import { paginaDePago } from "@/lib/seo";
import { createHmac } from "node:crypto";
import Link from "next/link";

import { cookies } from "next/headers";
import { MercadoPagoConfig, Payment } from "mercadopago";

export const metadata = paginaDePago("Confirmación del pago");

export const dynamic = "force-dynamic";

async function verificarPago(id?: string) {
  const token = process.env.MP_ACCESS_TOKEN;
  const pedido = cookies().get("pedido_jc")?.value;
  if (!token || !pedido || typeof id !== "string" || !/^\d+$/.test(id)) return false;
  try {
    const { referencia, total, firma } = JSON.parse(pedido);
    if (!referencia || !Number.isSafeInteger(total) || total <= 0) return false;
    const esperada = createHmac("sha256", token).update(`pedido:${referencia}:${total}`).digest("hex");
    if (firma !== esperada) return false;
    const pago = await new Payment(new MercadoPagoConfig({ accessToken: token })).get({ id });
    return pago.status === "approved" && pago.external_reference === referencia &&
      pago.currency_id === "MXN" && typeof pago.transaction_amount === "number" &&
      Math.round(pago.transaction_amount * 100) === total;
  } catch {
    return false;
  }
}

export default async function Gracias({ searchParams }: { searchParams: { payment_id?: string } }) {
  if (!(await verificarPago(searchParams.payment_id))) {
    return (
      <main className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="font-display text-2xl text-bone">No pudimos confirmar el pago</h1>
        <p className="mt-4 text-bone-dim">
          Revisa el estado de la operación en Mercado Pago antes de volver a pagar.
          Si ya se acreditó, contáctanos con el número de operación.
        </p>
        <Link className="mt-6 inline-block text-brass" href="/">Volver a la tienda</Link>
      </main>
    );
  }
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-5 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-brass">Pago aprobado</p>
      <h1 className="mt-4 font-display text-4xl uppercase text-bone">¡Gracias por tu compra!</h1>
      <p className="mt-4 text-sm text-bone-dim">
        Recibimos tu pedido. Te contactaremos para coordinar el envío de tu pieza.
      </p>
      <Link href="/" className="mt-8 rounded-sm border border-brass px-6 py-3 text-xs uppercase tracking-[0.2em] text-brass hover:bg-brass hover:text-steel-base">
        Volver a la tienda
      </Link>
    </main>
  );
}
