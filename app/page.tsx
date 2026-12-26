import { obtenerProductosVisibles } from "@/lib/productos";
import { organizacion, paginaPublica } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Catalogo } from "@/components/Catalogo";
import { Herencia } from "@/components/Herencia";
import { ComoComprar } from "@/components/ComoComprar";
import { VentaMayoreo } from "@/components/VentaMayoreo";
import { EnviosInternacionales } from "@/components/EnviosInternacionales";
import { Footer } from "@/components/Footer";
import { CarritoDrawer } from "@/components/CarritoDrawer";

export const metadata = paginaPublica(
  "/",
  "Navajas Javier Calleros — Navajas artesanales desde 1955",
  "Conoce la historia del taller familiar Javier Calleros, sus modelos de navajas forjadas a mano y cómo se calcula el costo de envío en México."
);

// La página se regenera cada minuto para que los precios de promoción
// (lib/productos.ts → FIN_PROMO) cambien solos al terminar la promo.
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacion).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <Catalogo productos={obtenerProductosVisibles()} />
        <Herencia />
        <ComoComprar />
        <VentaMayoreo />
        <EnviosInternacionales />
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
