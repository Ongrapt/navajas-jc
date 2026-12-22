const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP;

export function ComoComprar() {
  return (
    <section id="como-comprar" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl uppercase text-bone sm:text-4xl">Cómo comprar</h2>
      <ol className="mt-7 grid gap-4 md:grid-cols-3">
        {[
          ["Elige tu modelo", "Agrega las docenas que necesitas. Puedes elegir la medida ahora o confirmarla por WhatsApp después de pagar."],
          ["Cotiza el envío", "Ingresa tu código postal y elige tu colonia para consultar las tarifas de Estafeta disponibles en tu zona."],
          ["Revisa el total y paga", "Elige el servicio de envío y revisa el total antes de continuar a Mercado Pago."],
        ].map(([titulo, detalle], indice) => (
          <li key={titulo} className="border border-steel-line bg-steel-panel p-6">
            <h3 className="font-display text-lg text-bone">
              <span className="mr-3 text-brass">0{indice + 1}</span>{titulo}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">{detalle}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-sm text-bone">
        <strong className="text-brass">El envío se cobra aparte.</strong>{" "}
        Si Estafeta no tiene cobertura en tu zona, contáctanos para consultar otras opciones.
      </p>
      <div className="mt-5 flex justify-center">
        {WHATSAPP ? (
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              "Hola, tengo una duda sobre el envío de mi pedido."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-sm bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-steel-base transition hover:opacity-90"
          >
            Coordinar envío por WhatsApp
          </a>
        ) : (
          <p className="text-xs text-bone-dim">
            (Falta configurar NEXT_PUBLIC_WHATSAPP en .env para mostrar el botón de WhatsApp.)
          </p>
        )}
      </div>
    </section>
  );
}
