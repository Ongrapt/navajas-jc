import type { MetadataRoute } from "next";
import { obtenerProductosVisibles } from "@/lib/productos";
import { sitio } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/contacto", "/politica-de-devolucion", "/politica-de-privacidad",
    ...obtenerProductosVisibles().map(p => `/productos/${p.slug}`),
  ].map(ruta => ({ url: sitio + ruta }));
}
