"use client";

import { useState } from "react";
import { MEDIDA_PENDIENTE, type Producto } from "@/lib/productos";
import { SelectorMedida } from "./SelectorMedida";
import { useCarrito } from "./CarritoProvider";

export function CompraFicha({ producto }: { producto: Producto }) {
  const [medida, setMedida] = useState<string>(MEDIDA_PENDIENTE);
  const { agregar } = useCarrito();
  return (
    <div className="mt-5">
      <SelectorMedida medida={medida} onChange={setMedida} />
      <button onClick={() => agregar(producto, medida)}
        className="mt-4 w-full rounded-sm bg-brass py-4 text-xs font-semibold uppercase tracking-[0.18em] text-steel-base hover:bg-brass-bright">
        Agregar al carrito
      </button>
    </div>
  );
}
