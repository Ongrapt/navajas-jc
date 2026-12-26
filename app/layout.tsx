import { sitio } from "@/lib/seo";
import { Medicion } from "@/components/Medicion";
import type { Metadata } from "next";
import "./globals.css";
import { CarritoProvider } from "@/components/CarritoProvider";

export const metadata: Metadata = {
  metadataBase: new URL(sitio),
  title: "Navajas Javier Calleros",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (() => {
            let tema;
            try { tema = localStorage.getItem("jc-tema"); } catch {}
            document.documentElement.dataset.tema =
              tema === "claro" || tema === "oscuro" ? tema :
              matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
          })();
        `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Bodoni+Moda:ital,wght@0,500;1,500&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <CarritoProvider>{children}</CarritoProvider>
        {process.env.NEXT_PUBLIC_VISTA_PREVIA !== "1" && <Medicion />}
      </body>
    </html>
  );
}
