"use client";

import { useState } from "react";
import { SelectorMedida } from "./SelectorMedida";
import { MEDIDA_PENDIENTE, type Producto } from "@/lib/productos";
import { precioMXN } from "@/lib/formato";
import { useCarrito } from "./CarritoProvider";
import { MarcadorFilo } from "./MarcadorFilo";

export function ProductoCard({ producto }: { producto: Producto }) {
  const { agregar } = useCarrito();
  const [medida, setMedida] = useState<string>(MEDIDA_PENDIENTE);
  return (
    <article id={producto.slug} className="scroll-mt-24 group flex flex-col border border-steel-line/70 bg-steel-panel transition hover:border-brass/60">
      <div className="aspect-[4/3] w-full border-b border-steel-line/70">
        {producto.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <a href={`/productos/${producto.slug}`} className="block h-full" aria-label={`Ver ficha de ${producto.nombre}`}>
              <img src={producto.imagen} alt={producto.nombre} className="h-full w-full object-cover" />
            </a>
        ) : (
          <MarcadorFilo etiqueta={producto.nombre} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[10px] uppercase tracking-[0.3em] text-brass">{producto.linea}</span>
        <h3 className="mt-2 font-display text-xl uppercase tracking-wide text-bone">
            <a href={`/productos/${producto.slug}`} className="hover:text-brass">{producto.nombre}</a>
          </h3>
        <p className="mt-1 text-xs text-bone-dim">{producto.medida} · {producto.material}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-bone-dim/90">{producto.descripcion}{" "}
            <a href={`/productos/${producto.slug}`} className="inline-block text-xs text-brass underline underline-offset-4">Ver ficha →</a>
          </p>
        <p className="mt-3 text-[11px] italic leading-relaxed text-bone-dim/70">{producto.tiempoProduccion}</p>

        <div className="mt-4">
          <SelectorMedida medida={medida} onChange={setMedida} />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col">
            {producto.precioAnterior && (
              <span className="text-xs text-bone-dim line-through">De {precioMXN(producto.precioAnterior)}</span>
            )}
            <span className="font-display text-lg text-bone">{precioMXN(producto.precio)}</span>
            <span className="text-[10px] uppercase tracking-wide text-bone-dim">/ docena (12 piezas)</span>
          </div>
          <button
            onClick={() => agregar(producto, medida)}
            className="rounded-sm border border-brass px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brass transition hover:bg-brass hover:text-steel-base disabled:cursor-not-allowed disabled:border-steel-line disabled:text-bone-dim disabled:hover:bg-transparent"
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
