import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CarritoDrawer } from "@/components/CarritoDrawer";
import { CompraFicha } from "@/components/CompraFicha";
import { buscarProducto, obtenerProductosVisibles } from "@/lib/productos";
import { precioMXN } from "@/lib/formato";
import { paginaPublica, sitio } from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = false;

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return obtenerProductosVisibles().map(({ slug }) => ({ slug }));
}

function modelo(slug: string) {
  const producto = buscarProducto(slug);
  if (!producto || producto.oculto) notFound();
  return producto;
}

export function generateMetadata({ params }: Props) {
  const p = modelo(params.slug);
  return paginaPublica(
    `/productos/${p.slug}`,
    `Navaja ${p.nombre} de doble filo`,
    p.descripcion,
    p.imagen
  );
}

export default function Ficha({ params }: Props) {
  const p = modelo(params.slug);
  const url = `${sitio}/productos/${p.slug}`;
  const datos = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Navaja ${p.nombre} · Docena de 12 piezas`,
    url,
    image: p.imagen ? sitio + p.imagen : undefined,
    description: p.descripcion,
    material: p.material,
    size: p.medida,
    brand: { "@type": "Brand", name: "Navajas Javier Calleros" },
    offers: { "@type": "Offer", url, priceCurrency: "MXN", price: p.precio / 100 },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-14 pt-7">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-bone-dim">
          <a href="/#catalogo" className="text-brass hover:underline">Catálogo</a> / {p.nombre}
        </nav>
        <article className="grid items-start gap-7 md:grid-cols-2 md:gap-12">
          {p.imagen && (
            <a href={p.imagen} aria-label={`Ampliar fotografía de ${p.nombre}`} className="block cursor-zoom-in">
              <img src={p.imagen} alt={`Navaja ${p.nombre} de doble filo`} className="aspect-square w-full border border-steel-line object-contain" />
              <span className="mt-2 block text-center text-xs text-bone-dim">Ampliar fotografía</span>
            </a>
          )}
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.24em] text-brass">{p.linea}</p>
            <h1 className="mt-2 font-display text-4xl uppercase text-bone">{p.nombre}</h1>
            <p className="mt-4 text-sm leading-relaxed text-bone-dim">{p.descripcion}</p>
            <dl className="my-5 divide-y divide-steel-line border-y border-steel-line text-sm">
              {[
                ["Material", p.material],
                ["Filo", "Doble filo"],
                ["Medida base", "1 pulgada"],
                ["Variaciones", "De 1 a 5 líneas adicionales a la pulgada"],
              ].map(([campo, valor]) => (
                <div key={campo} className="grid grid-cols-[6.5rem_1fr] gap-2 py-2">
                  <dt className="text-bone-dim">{campo}</dt>
                  <dd className="text-bone">{valor}</dd>
                </div>
              ))}
            </dl>
            <p className="text-bone">
              <span className="font-display text-2xl">{precioMXN(p.precio)}</span> MXN por docena (12 piezas)
            </p>
            <p className="mt-2 text-sm text-bone-dim">El envío se cotiza aparte según tu código postal y colonia.</p>
            {p.slug === "m35" && <a href="/mayoreo" className="mt-3 inline-block text-sm text-brass underline">20% de descuento desde 3 docenas · Ver precios</a>}
            <CompraFicha producto={p} />
            <p className="mt-4 text-xs leading-relaxed text-bone-dim">{p.tiempoProduccion}</p>
            <a href="/#catalogo" className="mt-5 inline-block text-sm text-brass hover:underline">← Ver todos los modelos</a>
          </div>
        </article>
        <section aria-labelledby="oficio" className="mt-12 grid gap-8 border-t border-steel-line pt-9 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-brass">Taller familiar · Desde 1955</p>
            <h2 id="oficio" className="mt-3 font-display text-2xl uppercase text-bone">Tres generaciones de oficio</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-bone-dim">
              En la familia Calleros seguimos forjando y afilando cada pieza a mano.
              {" "}{p.patentado
                ? "La Cobra es la única pieza de esta colección que elaboramos en acero S705."
                : "La colección reúne nueve modelos en acero M35. Comparten la medida base y el doble filo. Lo que cambia de uno a otro es la forma de la hoja."}
            </p>
            <a href="/#herencia" className="mt-4 inline-block text-sm text-brass underline underline-offset-4">Nuestra historia</a>
          </div>
          <div className="text-sm text-bone">
            <h2 className="mb-3 font-display text-2xl uppercase">Preguntas sobre tu pedido</h2>
            {[
              ["¿Qué significan las líneas?", "Se suman a la pulgada de base. Por ejemplo, si eliges 2 líneas, la medida será una pulgada más 2 líneas. El precio por docena es el mismo para las cinco medidas."],
              ["¿Puedo confirmar la medida después?", "Sí. Deja seleccionada la opción de confirmar después de comprar. Te contactaremos por WhatsApp antes de fabricar tu pedido."],
              ["¿Los 3 a 5 días hábiles incluyen la entrega?", "Son los días de elaboración en el taller. El tiempo de traslado se suma después y depende del destino y del servicio de envío."],
              ["¿Cómo consulto el costo de envío?", "En el formulario de compra, ingresa tu código postal y selecciona tu colonia. Verás las tarifas disponibles y el total antes de pagar."],
            ].map(([pregunta, respuesta]) => (
              <details key={pregunta} className="border-b border-steel-line py-3">
                <summary className="cursor-pointer leading-relaxed hover:text-brass">{pregunta}</summary>
                <p className="mt-2 leading-relaxed text-bone-dim">{respuesta}</p>
              </details>
            ))}
            <a className="mt-4 inline-block text-brass underline underline-offset-4" href="/contacto">Consultar al taller</a>
          </div>
        </section>
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
