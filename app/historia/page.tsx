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
            La familia <em className="text-brass">Calleros</em>
          </h1>
          <p className="font-serif text-lg leading-relaxed text-bone-dim">
            Navajas Javier Calleros es un taller familiar mexicano fundado en 1955. Tres generaciones de
            la familia Calleros han mantenido el mismo oficio: forjar y afilar cada navaja a mano, pieza
            por pieza.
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
            Recreamos la fragua y el yunque de memoria. Los hornos son los que usamos hoy.
          </figcaption>
        </figure>
        <div className="mx-auto my-14 max-w-3xl">
          <p className="font-serif text-lg leading-relaxed text-bone-dim">
            Hoy trabajamos nueve modelos en acero M35, entre ellos la Especial Calleros, que lleva
            nuestro apellido, y la Cobra, diseño patentado de la casa, en acero S705.
          </p>
          <p className="my-8 border-t border-steel-line pt-8 font-display text-2xl text-brass">
            Más de siete décadas después, el filo sigue saliendo de las mismas manos: las de la familia.
          </p>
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
