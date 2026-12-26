"use client";

import { useState } from "react";
import { useCarrito } from "./CarritoProvider";

export function Header() {
  const { totalItems, setAbierto } = useCarrito();
  const [menu, setMenu] = useState(false);
  return (
    <header
      className="sticky top-0 z-40 border-b border-steel-line bg-steel-base/95 backdrop-blur"
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(false);
      }}
    >
      <div className="marco flex items-center justify-between gap-2 py-4">
        <a href="/#inicio" className="text-center" onClick={() => setMenu(false)}>
          <span className="block font-display text-lg leading-tight tracking-tight sm:text-2xl">
            Javier Calleros
          </span>
          <span className="block text-[8px] uppercase tracking-[0.33em] text-brass sm:text-[10px]">
            Navajas · 1955
          </span>
        </a>
        <nav
          id="menu"
          aria-label="Principal"
          onClick={() => setMenu(false)}
          className={`${menu ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col items-center gap-6 border-b border-steel-line bg-steel-base py-6 text-sm lg:static lg:flex lg:flex-row lg:border-none lg:bg-transparent lg:py-0`}
        >
          {[
            ["/historia", "Nuestra historia"],
            ["/#era", "Una nueva era"],
            ["/#catalogo", "Catálogo"],
            ["/#como-comprar", "Cómo comprar"],
            ["/mayoreo", "Mayoreo"],
            ["/contacto", "Contacto"],
          ].map(([url, label]) => (
            <a className="hover:text-brass" key={url} href={url}>
              {label}
            </a>
          ))}
          {process.env.NEXT_PUBLIC_WHATSAPP && (
            <a
              className="text-brass"
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ↗
            </a>
          )}
        </nav>
        <button
          className="ml-auto p-1 text-xs lg:hidden"
          aria-controls="menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Cerrar" : "Menú"}
        </button>
        <button
          onClick={() => {
            setMenu(false);
            setAbierto(true);
          }}
          className="border border-brass/60 px-2 py-3 text-xs text-brass hover:bg-steel-panel sm:px-5 sm:text-sm"
        >
          Carrito <span className="ml-1 border-l border-brass/40 pl-2">{totalItems}</span>
        </button>
      </div>
    </header>
  );
}
