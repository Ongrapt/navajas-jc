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
        <a href="/#inicio" className="flex items-center gap-2" onClick={() => setMenu(false)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 40"
            className="solo-claro hidden w-11 text-brass sm:block"
            fill="currentColor"
          >
            <path d="M1 10h24V6h22v9h-6l-7 6v6l8 5v4H13v-4l8-5v-5C11 21 5 18 1 10Z" />
          </svg>
          <span>
            <span className="block font-display text-lg leading-tight tracking-tight sm:text-2xl">
              Javier Calleros
            </span>
            <span className="block text-[8px] uppercase tracking-[0.33em] text-brass sm:text-[10px]">
              Navajas · 1955
            </span>
          </span>
        </a>
        <nav
          id="menu"
          aria-label="Principal"
          onClick={() => setMenu(false)}
          className={`${menu ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col items-center gap-6 border-b border-steel-line bg-steel-base py-6 text-sm xl:static xl:flex xl:flex-row xl:border-none xl:bg-transparent xl:py-0`}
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
          className="ml-auto p-1 text-xs xl:hidden"
          aria-controls="menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Cerrar" : "Menú"}
        </button>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center text-brass xl:ml-auto"
          onClick={() => {
            const root = document.documentElement;
            const tema = root.dataset.tema === "claro" ? "oscuro" : "claro";
            root.dataset.tema = tema;
            try {
              localStorage.setItem("jc-tema", tema);
            } catch {}
          }}
        >
          <span className="solo-claro" title="Cambiar a tema oscuro">
            <span className="sr-only">Cambiar a tema oscuro</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z" />
            </svg>
          </span>
          <span className="solo-oscuro" title="Cambiar a tema claro">
            <span className="sr-only">Cambiar a tema claro</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
            </svg>
          </span>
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
