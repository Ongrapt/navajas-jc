"use client";

import { useState } from "react";
import { SelectorMedida } from "./SelectorMedida";
import { MEDIDA_PENDIENTE, type Producto } from "@/lib/productos";
import { precioMXN } from "@/lib/formato";
import { useCarrito } from "./CarritoProvider";
import { MarcadorFilo } from "./MarcadorFilo";

export function NavajaDestacada({ producto }: { producto: Producto }) {
  const { agregar } = useCarrito();
  const [medida, setMedida] = useState<string>(MEDIDA_PENDIENTE);
  return (
    <article id={producto.slug} className="scroll-mt-24 overflow-hidden border border-brass/40 bg-steel-panel">
      <div className="grid md:grid-cols-2">
        <div className="aspect-square md:aspect-auto md:min-h-[420px]">
          {producto.imagen ? (
            // eslint-disable-next-line @next/next/no-img-element
            <a href={`/productos/${producto.slug}`} className="block h-full" aria-label={`Ver ficha de ${producto.nombre}`}>
              <img src={producto.imagen} alt={producto.nombre} className="h-full w-full object-cover" />
            </a>
          ) : (
            <MarcadorFilo etiqueta={producto.nombre} />
          )}
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-sm border border-brass px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-brass">
            ◆ Modelo Patentado
          </span>
          <h3 className="mt-5 font-display text-4xl uppercase tracking-wide text-bone sm:text-5xl">
            <a href={`/productos/${producto.slug}`} className="hover:text-brass">{producto.nombre}</a>
          </h3>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-brass">{producto.material}</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-bone-dim">{producto.descripcion}{" "}
            <a href={`/productos/${producto.slug}`} className="inline-block text-xs text-brass underline underline-offset-4">Ver ficha →</a>
          </p>
          <p className="mt-3 text-xs text-bone-dim">Medida: {producto.medida}</p>
          <p className="mt-2 text-xs italic text-bone-dim/80">{producto.tiempoProduccion}</p>

          <div className="mt-6 max-w-xs">
            <SelectorMedida medida={medida} onChange={setMedida} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <div className="flex flex-col">
              {producto.precioAnterior && (
                <span className="text-sm text-bone-dim line-through">De {precioMXN(producto.precioAnterior)}</span>
              )}
              <span className="font-display text-2xl text-bone">{precioMXN(producto.precio)}</span>
              <span className="text-[10px] uppercase tracking-wide text-bone-dim">/ docena (12 piezas)</span>
            </div>
            <button
              onClick={() => agregar(producto, medida)}
              className="rounded-sm bg-brass px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-steel-base transition hover:bg-brass-bright disabled:cursor-not-allowed disabled:bg-steel-line disabled:text-bone-dim"
            >
              Agregar al carrito
            </button>
          </div>
          <p className="mt-6 text-[11px] leading-relaxed text-bone-dim/70">
            Diseño exclusivo y patentado de la casa Javier Calleros.
          </p>
        </div>
      </div>
    </article>
  );
}
