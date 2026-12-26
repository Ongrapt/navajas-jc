import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CarritoDrawer } from "@/components/CarritoDrawer";
import { paginaPublica } from "@/lib/seo";

export const metadata = paginaPublica(
  "/historia",
  "Historia del taller familiar",
  "La historia de don Javier Calleros, la fragua y las tres generaciones de la familia que mantienen el oficio desde 1955.",
);

export default function Historia() {
  return (
    <>
      <Header />
      <main className="marco pb-16">
        <div className="mx-auto max-w-3xl py-12 text-center">
          <p className="etiqueta">México · Desde 1955</p>
          <h1 className="titulo my-5">
            Memoria <em className="text-brass">de la forja</em>
          </h1>
          <p className="font-serif text-lg leading-relaxed text-bone-dim">
            Navajas Javier Calleros es un taller familiar mexicano fundado en 1955. Tres generaciones de
            la familia Calleros han mantenido el mismo oficio de forjar y afilar cada navaja a mano,
            pieza por pieza.
          </p>
        </div>
        <figure>
          <img
            src="/fotos/forja.jpg"
            width="1920"
            height="1080"
            alt="Recreación de la fragua y el yunque del taller de don Javier"
          />
          <figcaption className="mt-3 text-sm text-bone-dim">
            Recreación basada en recuerdos del antiguo taller. Los hornos corresponden al taller actual.
          </figcaption>
        </figure>
        <div className="mx-auto my-14 max-w-3xl">
          {[
            [
              "1955",
              "El taller de don Javier",
              "De aquel taller ya desaparecido, la familia recuerda la fragua y el yunque. Sin fotografías del lugar, esos recuerdos dieron forma a la imagen que abre esta historia.",
            ],
            [
              "Tres generaciones",
              "El apellido de la casa",
              "Entre nuestros modelos de acero M35 está la Especial Calleros, que lleva nuestro apellido. La Cobra, diseño patentado de la casa, la forjamos en acero S705.",
            ],
            [
              "Hoy",
              "El oficio continúa",
              "Más de siete décadas después, el filo sigue saliendo de las mismas manos, las de la familia.",
            ],
          ].map(([fecha, titulo, cuerpo]) => (
            <section
              key={fecha}
              className="revelar grid gap-4 border-t border-steel-line py-9 sm:grid-cols-[11rem_1fr]"
            >
              <p className="etiqueta pt-2">{fecha}</p>
              <div>
                <h2 className="font-display text-3xl">{titulo}</h2>
                <p className="mt-3 leading-relaxed text-bone-dim">{cuerpo}</p>
              </div>
            </section>
          ))}
          <a href="/#catalogo" className="text-brass underline underline-offset-4">
            Recorrer la colección →
          </a>
        </div>
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
