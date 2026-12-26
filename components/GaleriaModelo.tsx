"use client";

import { useRef, useState } from "react";
import { Foto } from "./Foto";

export function GaleriaModelo({
  nombre,
  imagen,
  slug,
}: {
  nombre: string;
  imagen: string;
  slug: string;
}) {
  const inicio = useRef<number | null>(null);
  const [indice, setIndice] = useState(0);
  const fotos =
    slug === "cobra"
      ? [
          ["/fotos/cobra-yunque.jpg", "Sobre el yunque"],
          ["/fotos/cobra-proceso.jpg", "Banco de trabajo"],
          ["/fotos/cobra-perfil.jpg", "Perfil"],
          ["/fotos/cobra-firma.jpg", "Firma del taller"],
        ]
      : slug === "cola-de-rata"
        ? [
            [imagen, "Detalle"],
            ["/fotos/cola-de-rata.jpg", "Recreación del taller"],
          ]
        : [[imagen, "Detalle"]];
  return (
    <div
      className="min-w-0"
      onTouchStart={(e) => {
        inicio.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        if (inicio.current === null) return;
        const dx = e.changedTouches[0].clientX - inicio.current;
        if (Math.abs(dx) > 60) setIndice((indice + (dx < 0 ? 1 : -1) + fotos.length) % fotos.length);
        inicio.current = null;
      }}
    >
      <Foto
        src={fotos[indice][0]}
        alt={nombre + " · " + fotos[indice][1]}
        clase="aspect-square bg-black"
      />
      {fotos.length > 1 && (
        <>
          <p className="etiqueta my-3" aria-live="polite">
            {indice + 1} / {fotos.length} · {fotos[indice][1]}
          </p>
          <div className="flex gap-2">
            {fotos.map(([src, texto], i) => (
              <button
                key={src}
                aria-pressed={i === indice}
                className="w-1/5 max-w-24 border border-transparent p-1 aria-pressed:border-brass"
                onClick={() => setIndice(i)}
              >
                <img className="aspect-square w-full object-cover" src={src} alt={texto} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
