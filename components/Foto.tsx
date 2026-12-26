"use client";

import { useRef } from "react";

export function Foto({ src, alt, clase = "" }: { src: string; alt: string; clase?: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label={"Ampliar " + alt}
        className="relative block w-full cursor-zoom-in"
        onClick={() => modal.current?.showModal()}
      >
        <img key={src} src={src} alt={alt} className={`entrada w-full object-contain ${clase}`} />
        <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-black/70 text-xl text-white">
          ⛶
        </span>
      </button>
      <dialog
        ref={modal}
        aria-label={alt}
        className="m-auto max-h-[95dvh] max-w-[96vw] bg-steel-base backdrop:bg-black/90"
      >
        <img src={src} alt={alt} className="max-h-[85dvh] object-contain" />
        <button
          type="button"
          className="absolute right-1 top-1 h-11 w-11 rounded-full bg-black/80 text-white"
          aria-label="Cerrar imagen"
          onClick={() => modal.current?.close()}
        >
          ✕
        </button>
      </dialog>
    </>
  );
}
