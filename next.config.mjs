// Rutas de Tiendanube que tienen un destino equivalente en la tienda actual.
const anteriores = {
  "/account/login": "/ayuda/cuenta",
  "/account/register": "/ayuda/cuenta",
  "/cupones-y-descuentos": "/ayuda/promociones",
  "/articulos": "/ayuda/accesorios",
  "/productos/botana-de-aluminio-y-piel": "/ayuda/accesorios",
  "/navajas1": "/ayuda/acero",
  "/productos/6-navajas-m35-destripadora": "/ayuda/presentaciones",
  "/productos/6-navajas-m35-especial-jalon1": "/ayuda/presentaciones",
  "/productos/12-navajas-especial-jalon-pata-dorada1": "/ayuda/presentaciones",
  "/productos": "/#catalogo",
  "/destacados": "/#catalogo",
  "/12-navajas-m35": "/#coleccion-m35",
  "/como-comprar": "/#como-comprar",
  "/quienes-somos": "/#herencia",
  "/carrito": "/checkout",
  "/navaja-cobra": "/productos/cobra",
  "/productos/navaja-cobra1": "/productos/cobra",
  "/productos/12-navajas-m35-destripadora": "/productos/destripadora",
  "/productos/navaja-javier-calleros-taconuda": "/productos/taconuda",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return Object.entries(anteriores).map(([source, destination]) => ({
      source, destination, permanent: !destination.startsWith("/ayuda/"),
    }));
  },
};
export default nextConfig;
