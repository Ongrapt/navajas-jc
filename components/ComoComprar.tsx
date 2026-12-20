const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP;

const PASOS = [
  {
    numero: "01",
    titulo: "Elige tu navaja",
    texto: "Selecciona el modelo y la medida en líneas. La venta es por docena: cada precio corresponde a 12 piezas.",
  },
  {
    numero: "02",
    titulo: "Completa tus datos y paga",
    texto: "Paga seguro con Mercado Pago: tarjetas, OXXO o transferencia. El envío se calcula con tu código postal antes de pagar.",
  },
  {
    numero: "03",
    titulo: "Recibe tu pieza",
    texto: "Fabricación artesanal por pedido, lista en 3 a 5 días hábiles. Enviamos por Estafeta a todo México.",
  },
];

export function ComoComprar() {
  return (
    <section id="como-comprar" className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-xs uppercase tracking-[0.4em] text-brass">Cómo comprar</p>
      <h2 className="mt-3 font-display text-3xl uppercase leading-tight text-bone sm:text-4xl">
        Pedido directo,<br />sin intermediarios
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {PASOS.map((paso) => (
          <article key={paso.numero} className="border border-steel-line/70 bg-steel-panel p-5">
            <p className="font-display text-lg text-brass">{paso.numero}</p>
            <h3 className="mt-2 font-display text-xl uppercase tracking-wide text-bone">{paso.titulo}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">{paso.texto}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-bone-dim">
        El envío se cobra aparte y se calcula según tu código postal. En destinos distantes,
        donde Estafeta no llega por vía directa, el costo puede ser mayor; en ese caso también
        podemos cotizarte la entrega a ocurre o coordinar otra opción por WhatsApp antes de que pagues.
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
