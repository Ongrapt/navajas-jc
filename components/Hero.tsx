"use client";

import { useEffect, useRef, useState } from "react";
import { Foto } from "./Foto";

const escenas = [
  {
    id: "inicio",
    foto: "forja.jpg",
    titulo: "El taller de don Javier",
    pie: "Recreación del taller · Hornos actuales",
    texto:
      "Navajas Javier Calleros es un taller familiar mexicano fundado en 1955. Tres generaciones de la familia han mantenido el mismo oficio de forjar y afilar cada navaja a mano, pieza por pieza.",
    enlaces: [
      ["/#catalogo", "Ver catálogo"],
      ["/historia", "Nuestra historia"],
    ],
  },
  {
    id: "era",
    foto: "una-nueva-era.jpg",
    titulo: "Una nueva era",
    pie: "El acero en detalle · Tres perspectivas",
    texto:
      "De frente, de lado y en detalle. Tres vistas del acero revelan los cambios de perfil, las curvas y las huellas del acabado a mano.",
    enlaces: [["/productos/cobra", "Descubrir Cobra"]],
  },
  {
    id: "yunque",
    foto: "cola-de-rata.jpg",
    titulo: "Cola de Rata",
    pie: "Cola de Rata · Recreación del taller",
    texto:
      "Cuatro piezas sobre el yunque, con la fragua al fondo. La luz recorre los bordes y deja ver el cambio de ángulo que distingue a este modelo.",
    enlaces: [["/productos/cola-de-rata", "Ver Cola de Rata"]],
  },
  {
    id: "siluetas",
    foto: "perfiles.png",
    titulo: "Dos siluetas",
    pie: "Bayoneta y Media Luna · Vista lateral",
    texto:
      "Las líneas de luz siguen el perfil de cada pieza y muestran el contraste entre la recta y el arco.",
    enlaces: [
      ["/productos/bayoneta", "Bayoneta"],
      ["/productos/media-luna", "Media Luna"],
    ],
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const escena = escenas[i];
  useEffect(() => {
    function leerAncla() {
      const indice = escenas.findIndex((e) => "#" + e.id === location.hash);
      if (indice >= 0) {
        setI(indice);
        window.scrollTo(0, 0);
      }
    }
    leerAncla();
    window.addEventListener("hashchange", leerAncla);
    return () => window.removeEventListener("hashchange", leerAncla);
  }, []);
  function mover(delta: number) {
    const n = (i + delta + escenas.length) % escenas.length;
    setI(n);
    history.replaceState(history.state, "", "#" + escenas[n].id);
  }
  return (
    <section
      id="inicio"
      aria-label="Galería del taller"
      className="fragua relative mx-auto max-w-[1920px]"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") mover(-1);
        if (e.key === "ArrowRight") mover(1);
      }}
    >
      <div className="relato solo-claro">
        <p className="etiqueta">Taller familiar · México · 1955</p>
        <h1 key={i} className="entrada" aria-live="polite">
          {i === 0 ? (
            <>
              Acero <br />
              forjado <br />
              <em>a mano.</em>
            </>
          ) : (
            escena.titulo
          )}
        </h1>
        <p className="max-w-sm leading-relaxed text-bone-dim">{escena.texto}</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          {escena.enlaces.map(([url, label], n) => (
            <a
              key={url}
              href={url}
              className={n ? "text-sm font-semibold underline underline-offset-4" : "accion"}
            >
              {label}
              {!n && <span className="ml-4 text-lg">↗</span>}
            </a>
          ))}
        </div>
      </div>
      <div
        id="era"
        className="vista relative scroll-mt-32 bg-black"
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.clientX;
          const dy = e.changedTouches[0].clientY - start.current.clientY;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <div
          className={
            i === 0
              ? "solo-oscuro entrada pointer-events-none relative z-10 bg-steel-base py-6 text-center sm:absolute sm:inset-x-0 sm:top-[6%] sm:bg-transparent sm:py-0"
              : "solo-oscuro sr-only"
          }
        >
          <p className="etiqueta">Tres generaciones · Desde 1955</p>
          <h1 className="mt-2 font-display text-[9vw] leading-tight tracking-tighter sm:text-[min(6.3vw,121px)]">
            Memoria <em className="text-brass">de la forja</em>
          </h1>
        </div>
        <Foto src={"/fotos/" + escena.foto} alt={escena.pie} clase="aspect-video" />
      </div>
      <div className="pie-foto marco flex flex-wrap items-center justify-between gap-3 py-4">
        <p className="text-xs text-bone-dim">{escena.pie}</p>
        <div className="solo-oscuro flex gap-4">
          {escena.enlaces.map(([url, label]) => (
            <a key={url} href={url} className="text-sm text-brass hover:underline">
              {label} →
            </a>
          ))}
        </div>
      </div>
      <div className="controles border-y border-steel-line bg-gradient-to-r from-[#241d17] to-steel-base">
        <div className="controles marco grid grid-cols-[1fr_auto] items-center gap-5 py-7 lg:grid-cols-[1fr_1.7fr_auto] lg:gap-12">
          <div className="solo-oscuro">
            <p className="etiqueta">Javier Calleros · 0{i + 1} / 04</p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl" aria-live="polite">
              {escena.titulo}
            </h2>
          </div>
          <p
            key={i}
            className="solo-oscuro entrada col-span-full row-start-2 whitespace-pre-line font-serif text-lg leading-relaxed text-bone-dim lg:col-span-1 lg:row-start-1 lg:col-start-2"
          >
            {escena.texto}
          </p>
          <div className="flechas flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                aria-label={d < 0 ? "Anterior" : "Siguiente"}
                onClick={() => mover(d)}
                className="h-10 w-10 rounded-full border border-brass/60 text-lg hover:bg-brass hover:text-steel-base"
              >
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
