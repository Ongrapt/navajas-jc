import type { Producto } from "./productos";

export const minimoM35 = 3;

// Se suman las medidas del modelo M35, sin contar otros modelos del mismo acero.
export function precioPorDocena(producto: Producto, docenasM35: number) {
  return producto.slug === "m35" && docenasM35 >= minimoM35
    ? Math.round(producto.precio * 80 / 100)
    : producto.precio;
}

export function cotizarProductos(items: { producto: Producto; cantidad: number }[]) {
  const docenas = items.reduce((n, i) => n + (i.producto.slug === "m35" ? i.cantidad : 0), 0);
  const precios = items.map(i => precioPorDocena(i.producto, docenas));
  const totalCentavos = items.reduce((n, i, k) => n + precios[k] * i.cantidad, 0);
  const normal = items.reduce((n, i) => n + i.producto.precio * i.cantidad, 0);
  return { precios, totalCentavos, ahorro: normal - totalCentavos };
}
