"use client";
import { useState } from "react";
import type { Producto } from "@/lib/productos";
import { precioPorDocena } from "@/lib/mayoreo";
import { precioMXN } from "@/lib/formato";

export function CalculadoraMayoreo({ modelo }: { modelo: Producto }) {
  const [valor, setValor] = useState("3");
  const n = Number(valor);
  const valido = Number.isInteger(n) && n > 0 && n <= 99;
  const precio = precioPorDocena(modelo, n);
  return (
    <section className="mt-7 border border-steel-line bg-steel-panel p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label htmlFor="docenas" className="font-display text-2xl">
          Docenas
        </label>
        <div className="flex items-center border border-steel-line bg-steel-base">
          <button
            className="h-11 w-11"
            aria-label="Una docena menos"
            disabled={n <= 1}
            onClick={() => setValor(String(Math.max(1, n - 1)))}
          >
            −
          </button>
          <input
            id="docenas"
            inputMode="numeric"
            value={valor}
            onChange={(e) => setValor(e.target.value.replace(/\D/g, "").slice(0, 2))}
            className="h-11 w-14 bg-transparent text-center"
          />
          <button
            className="h-11 w-11"
            aria-label="Una docena más"
            disabled={n >= 99}
            onClick={() => setValor(String(n + 1))}
          >
            +
          </button>
        </div>
      </div>
      <div className="mt-5 space-y-2" aria-live="polite">
        {valido ? (
          <>
            <p className="text-sm text-bone-dim">
              {n * 12} piezas · {precioMXN(precio)} por docena
            </p>
            <p className="text-2xl tabular-nums">{precioMXN(precio * n)} MXN</p>
            {precio < modelo.precio && (
              <p className="text-sm text-brass">
                Ahorras {precioMXN((modelo.precio - precio) * n)} con el 20% de descuento.
              </p>
            )}
            <p className="text-xs text-bone-dim">Envío aparte según destino y cobertura.</p>
            <a className="accion w-full" href={`/pagar/m35?docenas=${n}`}>
              Continuar con {n} {n === 1 ? "docena" : "docenas"} →
            </a>
          </>
        ) : (
          <p>Escribe de 1 a 99 docenas.</p>
        )}
      </div>
    </section>
  );
}
