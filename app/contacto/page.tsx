import { paginaPublica } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CarritoDrawer } from "@/components/CarritoDrawer";

export const metadata = paginaPublica(
  "/contacto",
  "Contacto",
  "Contacta al taller de Navajas Javier Calleros por correo o WhatsApp para consultar el estado de tu pedido, envío o devolución.",
);

export default function Contacto() {
  const canales = [
    ["Correo electrónico", "navajascalleros@gmail.com", "mailto:navajascalleros@gmail.com"],
    ["Pedidos y envíos", "Escribir por WhatsApp", process.env.NEXT_PUBLIC_WHATSAPP],
    ["Distribuidores", "Consultar mayoreo", process.env.NEXT_PUBLIC_WHATSAPP_MAYOREO],
  ];
  return (
    <>
      <Header />
      <main className="marco grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <p className="etiqueta">Atención al cliente</p>
          <h1 className="titulo mt-4">
            Habla con <em className="text-brass">el taller</em>
          </h1>
          <div className="mt-8">
            {canales.map(
              ([titulo, texto, destino]) =>
                destino && (
                  <a
                    className="group block border-t border-steel-line py-5"
                    key={titulo}
                    href={destino.startsWith("mailto:") ? destino : "https://wa.me/" + destino}
                  >
                    <span className="etiqueta">{titulo}</span>
                    <span className="mt-2 flex justify-between gap-2 break-all group-hover:text-brass sm:text-xl">
                      {texto}
                      <span>↗</span>
                    </span>
                  </a>
                ),
            )}
          </div>
        </div>
        <section className="bg-steel-panel p-6 sm:p-10">
          <h2 className="font-display text-3xl">Preguntas frecuentes</h2>
          {[
            [
              "¿Cómo consulto mi pedido?",
              "Indica la fecha y el número de operación. No envíes contraseñas, códigos ni datos de tarjeta.",
            ],
            [
              "¿Cuánto tarda la elaboración?",
              "De 3 a 5 días hábiles. El tiempo de envío se suma después.",
            ],
            [
              "¿Cómo confirmo una medida pendiente?",
              "Después del pago, el taller te contactará por WhatsApp antes de fabricar tu pedido.",
            ],
            [
              "¿Qué hago si no hay cobertura?",
              "Comunícate con el taller con tu código postal para consultar alternativas de envío.",
            ],
          ].map(([q, a]) => (
            <details className="border-b border-steel-line py-5" key={q}>
              <summary className="cursor-pointer">{q}</summary>
              <p className="mt-3 text-bone-dim">{a}</p>
            </details>
          ))}
          <a href="/politica-de-devolucion" className="mt-6 inline-block text-brass underline">
            Cambios y devoluciones
          </a>
        </section>
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
