"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";

// Los retornos de Mercado Pago pueden incluir identificadores de la operación.
const soloRuta: BeforeSend = (evento) => {
  const url = new URL(evento.url, window.location.origin);
  if (url.pathname === "/prueba" || url.pathname === "/pagar/prueba") return null;
  return { ...evento, url: url.origin + url.pathname };
};

export function Medicion() {
  return <Analytics beforeSend={soloRuta} />;
}
