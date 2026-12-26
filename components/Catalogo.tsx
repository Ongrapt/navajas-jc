"use client";

import { useState } from "react";
import type { Producto } from "@/lib/productos";
import { MEDIDA_PENDIENTE } from "@/lib/productos";
import { precioMXN } from "@/lib/formato";
import { useCarrito } from "./CarritoProvider";

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function Catalogo({ productos }: { productos: Producto[] }) {
  const [linea, setLinea] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const { agregar } = useCarrito();
  const lineas = ["Todos", ...Array.from(new Set(productos.map((p) => p.linea)))];
  const visibles = productos.filter(
    (p) =>
      (linea === "Todos" || p.linea === linea) &&
      normalizar(p.nombre).includes(normalizar(busqueda.trim())),
  );
  return (
    <section id="catalogo" className="marco py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="etiqueta">Taller familiar · México</p>
          <h2 className="titulo mt-3">
            La <em className="text-brass">colección</em>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-bone-dim">
          Precios en pesos mexicanos por docena de 12 piezas. Envío por separado.
        </p>
      </div>
      <div
        id="coleccion-m35"
        className="my-7 flex scroll-mt-24 flex-wrap items-center justify-between gap-5 border-y border-steel-line py-4"
      >
        <div className="flex flex-wrap gap-4 text-sm text-bone-dim">
          {lineas.map((l) => (
            <button
              key={l}
              aria-pressed={linea === l}
              className="underline-offset-8 hover:text-brass aria-pressed:text-brass aria-pressed:underline"
              onClick={() => setLinea(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <input
          className="w-full border border-steel-line bg-steel-panel px-4 py-2 sm:w-auto"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar modelo…"
          aria-label="Buscar modelo"
        />
      </div>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {!visibles.length && (
          <p>
            No hay coincidencias.{" "}
            <button
              className="text-brass underline"
              onClick={() => {
                setBusqueda("");
                setLinea("Todos");
              }}
            >
              Mostrar todos
            </button>
          </p>
        )}
        {visibles.map((p) => {
          const url = "/productos/" + p.slug;
          return (
            <article
              id={p.slug}
              key={p.slug}
              className={
                p.patentado ? "col-span-full grid items-center bg-steel-panel md:grid-cols-2" : "revelar"
              }
            >
              <a className="group block overflow-hidden" href={url}>
                <img
                  src={p.patentado ? "/fotos/cobra-yunque.jpg" : p.imagen}
                  alt={p.nombre}
                  loading="lazy"
                  className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.025] md:max-h-[510px]"
                />
              </a>
              <div className={p.patentado ? "p-6 lg:p-12" : "pt-5"}>
                <p className="etiqueta">
                  {p.linea} · {p.patentado ? "S705" : "M35"}
                </p>
                <div className="my-2 flex items-center justify-between gap-2">
                  <h3 className={p.patentado ? "titulo" : "font-display text-3xl tracking-tight"}>
                    <a href={url}>{p.nombre}</a>
                  </h3>
                  <button
                    aria-label={"Agregar una docena de " + p.nombre + " con medida pendiente"}
                    onClick={() => agregar(p, MEDIDA_PENDIENTE)}
                    className="h-11 w-11 shrink-0 rounded-full bg-brass text-2xl text-steel-base hover:bg-brass-bright"
                  >
                    +
                  </button>
                </div>
                {p.patentado && <p className="my-5 font-serif text-lg text-bone-dim">{p.descripcion}</p>}
                <p className="text-sm text-bone-dim">{precioMXN(p.precio)} / docena</p>
                <a
                  className="mt-3 inline-block text-sm text-brass underline underline-offset-4"
                  href={url}
                >
                  {p.patentado ? "Galería y ficha" : "Ver ficha y medidas"} →
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
