"use client";

import { useState } from "react";
import { MEDIDA_PENDIENTE, type Producto } from "@/lib/productos";
import { precioPorDocena } from "@/lib/mayoreo";
import { precioMXN, formatoDocenas } from "@/lib/formato";
import { SelectorMedida } from "./SelectorMedida";
import { useCarrito } from "./CarritoProvider";

export function CompraFicha({ producto }: { producto: Producto }) {
  const [medida, setMedida] = useState<string>(MEDIDA_PENDIENTE);
  const { agregar, items } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const previas = items.reduce((n, i) => n + (i.producto.slug === "m35" ? i.cantidad : 0), 0);
  const precio = precioPorDocena(producto, previas + cantidad);
  function agregarDocenas() {
    agregar(producto, medida, cantidad);
    setCantidad(1);
  }
  return (
    <div className="mt-5">
      <SelectorMedida medida={medida} onChange={setMedida} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center border border-steel-line text-sm">
          <button
            aria-label="Una docena menos"
            className="h-11 w-11"
            disabled={cantidad === 1}
            onClick={() => setCantidad(cantidad - 1)}
          >
            −
          </button>
          {formatoDocenas(cantidad)}
          <button
            aria-label="Una docena más"
            className="h-11 w-11"
            disabled={cantidad === 99}
            onClick={() => setCantidad(cantidad + 1)}
          >
            +
          </button>
        </div>
        <span aria-live="polite">{precioMXN(precio * cantidad)}</span>
      </div>
      {precio < producto.precio && (
        <p className="mt-2 text-sm text-brass">Mayoreo aplicado · {precioMXN(precio)} por docena</p>
      )}
      <button
        onClick={agregarDocenas}
        className="mt-4 w-full rounded-sm bg-brass py-4 text-xs font-semibold uppercase tracking-[0.18em] text-steel-base hover:bg-brass-bright"
      >
        Agregar al carrito
      </button>
    </div>
  );
}
