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
            <CompraFicha producto={p} />
            <p className="mt-4 text-xs leading-relaxed text-bone-dim">{p.tiempoProduccion}</p>
            <a href="/#catalogo" className="mt-5 inline-block text-sm text-brass hover:underline">← Ver todos los modelos</a>
          </div>
        </article>
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
