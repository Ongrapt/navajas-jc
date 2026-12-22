import type { Metadata } from "next";

export const sitio = "https://www.navajasjaviercalleros.com.mx";
const nombre = "Navajas Javier Calleros";
const imagen = {
  url: sitio + "/fotos/forja.jpg",
  width: 1920,
  height: 1080,
  alt: "Forja artesanal de Navajas Javier Calleros",
};

export function paginaPublica(ruta: string, titulo: string, description: string, foto?: string): Metadata {
  const portada = foto ? { url: sitio + foto, alt: titulo } : imagen;
  const url = sitio + ruta;
  const title = ruta === "/" ? titulo : `${titulo} | ${nombre}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "es_MX", siteName: nombre,
      url, title, description, images: [portada],
    },
    twitter: { card: "summary_large_image", title, description, images: [portada] },
  };
}

export function paginaDePago(titulo: string): Metadata {
  return { title: `${titulo} | ${nombre}`, robots: { index: false, follow: false } };
}

export const organizacion = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": sitio + "/#organizacion",
  name: nombre,
  url: sitio + "/",
  image: imagen.url,
  foundingDate: "1955",
  email: "navajascalleros@gmail.com",
};
