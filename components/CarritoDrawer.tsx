"use client";

import { cotizarProductos } from "@/lib/mayoreo";
import { useRef, useEffect } from "react";
import Link from "next/link";
import { useCarrito } from "./CarritoProvider";
import { precioMXN, formatoDocenas } from "@/lib/formato";

export function CarritoDrawer() {
  const { items, abierto, setAbierto, cambiarCantidad, quitar } = useCarrito();
  const { precios, totalCentavos, ahorro } = cotizarProductos(items);

  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (abierto) panel.current?.showModal();
    else panel.current?.close();
  }, [abierto]);

  return (
    <dialog
      ref={panel}
      aria-label="Tu carrito"
      onClose={() => setAbierto(false)}
      onClick={(e) => {
        if (e.clientX < e.currentTarget.getBoundingClientRect().left) setAbierto(false);
      }}
      className="m-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-lg flex-col border-l border-steel-line bg-steel-base text-bone backdrop:bg-black/70 open:flex"
    >
      <div className="flex items-center justify-between border-b border-steel-line px-5 py-4">
        <h2 className="font-display text-3xl">Tu carrito</h2>
        <button
          onClick={() => setAbierto(false)}
          className="text-bone-dim hover:text-bone"
          aria-label="Cerrar"
        >
          ✕
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-bone-dim">
            Tu carrito está vacío.
            <br />
            Elige una pieza del catálogo.
          </p>
        ) : (
          <ul className="space-y-4">
            {items.map((i, k) => (
              <li
                key={`${i.producto.slug}-${i.medida}`}
                className="flex gap-3 border-b border-steel-line/60 pb-4"
              >
                {i.producto.imagen && (
                  <img
                    src={i.producto.imagen}
                    alt=""
                    className="h-14 w-14 object-cover sm:h-20 sm:w-20"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <a className="font-display text-2xl" href={`/productos/${i.producto.slug}`}>
                    {i.producto.nombre}
                  </a>
                  <p className="mt-1 text-xs text-bone-dim">{i.medida}</p>
                  <p className="mt-1 text-xs text-bone-dim">{precioMXN(precios[k])} por docena</p>
                  <div className="my-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center border border-steel-line text-sm">
                      <button
                        aria-label="Una docena menos"
                        disabled={i.cantidad === 1}
                        onClick={() => cambiarCantidad(i.producto.slug, i.medida, i.cantidad - 1)}
                        className="h-10 w-10 disabled:opacity-40"
                      >
                        −
                      </button>
                      <span>{formatoDocenas(i.cantidad)}</span>
                      <button
                        aria-label="Una docena más"
                        onClick={() => cambiarCantidad(i.producto.slug, i.medida, i.cantidad + 1)}
                        className="h-10 w-10"
                      >
                        +
                      </button>
                    </div>
                    <span>{precioMXN(precios[k] * i.cantidad)}</span>
                  </div>
                  <button
                    onClick={() => quitar(i.producto.slug, i.medida)}
                    className="text-xs text-bone-dim underline"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 && (
        <div className="border-t border-steel-line px-5 py-5">
          {ahorro > 0 && (
            <p className="mb-2 text-sm text-brass">
              Mayoreo M35 · 20% aplicado · Ahorras {precioMXN(ahorro)}
            </p>
          )}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-bone-dim">Subtotal</span>
            <span className="font-display text-xl text-bone">{precioMXN(totalCentavos)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setAbierto(false)}
            className="block w-full rounded-sm bg-brass py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-steel-base transition hover:bg-brass-bright"
          >
            Continuar compra
          </Link>
          <p className="mt-3 text-center text-[10px] text-bone-dim">
            El envío se calcula aparte según tu código postal y colonia.
          </p>
        </div>
      )}
    </dialog>
  );
}
