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
            En 1955, don Javier Calleros fundó en México el taller que lleva su nombre.
            Tres generaciones después, en nuestra familia seguimos forjando y afilando
            cada navaja a mano, pieza por pieza.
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
          {[
            [
              "1955",
              "La fragua y el yunque",
              "Cuando pensamos en don Javier, lo primero que nos viene a la memoria es la fragua de su taller y, junto a ella, el yunque. Allí empezó nuestra historia familiar con el acero. Allí nació también el oficio que don Javier nos dejó.",
            ],
            [
              "Tres generaciones",
              "De una mano a otra",
              "En nuestra familia, aprender el oficio ha sido aprender a mirar y a sentir el acero. A reconocer la forma que va tomando la pieza sobre el yunque y a saber cuándo el filo está listo. Es un aprendizaje que, desde los tiempos de don Javier, ha pasado de una generación a la siguiente.",
            ],
            [
              "Hoy",
              "Nuestro apellido en cada pieza",
              "Hoy trabajamos en otro espacio, con los hornos que se ven en la imagen. Seguimos haciendo la Especial Calleros en acero M35, el modelo que lleva nuestro apellido. Y también hemos creado diseños propios como La Cobra, en acero S705, con su característica curva en forma de S.",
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
          <p className="mb-8 border-t border-steel-line pt-8 font-display text-2xl text-brass">
            Más de siete décadas después, el filo sigue saliendo de las mismas manos. Las de la familia.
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
