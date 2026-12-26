import { CalculadoraMayoreo } from "@/components/CalculadoraMayoreo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CarritoDrawer } from "@/components/CarritoDrawer";
import { buscarProducto } from "@/lib/productos";
import { precioPorDocena, minimoM35 } from "@/lib/mayoreo";
import { precioMXN } from "@/lib/formato";
import { paginaPublica } from "@/lib/seo";
import { notFound } from "next/navigation";

export const revalidate = 60;
export const metadata = paginaPublica(
  "/mayoreo",
  "Mayoreo del modelo M35",
  "Consulta los precios por docena del modelo M35. El descuento del 20% se aplica desde 3 docenas. El envío se cotiza por separado.",
  "/fotos/navaja-m35.jpg",
);

export default function Mayoreo() {
  const modelo = buscarProducto("m35");
  if (!modelo || modelo.oculto) notFound();
  const telefono = process.env.NEXT_PUBLIC_WHATSAPP_MAYOREO;
  return (
    <>
      <Header />
      <main className="marco grid items-start gap-10 py-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brass">
            Modelo M35 · Docenas de 12 piezas
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase text-bone">Precios de mayoreo</h1>
          <p className="mt-5 leading-relaxed text-bone-dim">
            A partir de 3 docenas, cada una cuesta{" "}
            <strong className="text-brass">{precioMXN(precioPorDocena(modelo, minimoM35))} MXN</strong>.
            El 20% de descuento se aplica automáticamente a todas las docenas del modelo M35 en el mismo
            pedido.
          </p>
          <CalculadoraMayoreo modelo={modelo} />
        </div>
        <div>
          <img src={modelo.imagen} alt="Modelo M35" className="mx-auto max-h-64 w-full object-contain" />
          <table className="my-6 w-full text-right text-sm tabular-nums text-bone">
            <caption className="mb-3 text-left text-xs text-bone-dim">
              Importes en MXN antes del envío
            </caption>
            <thead className="bg-steel-panel text-brass">
              <tr>
                <th className="py-3 pl-2 text-left">Docenas</th>
                <th>Por docena</th>
                <th className="pr-2">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 5, 10].map((n) => {
                const precio = precioPorDocena(modelo, n);
                return (
                  <tr key={n} className="border-b border-steel-line">
                    <th scope="row" className="py-3 pl-2 text-left">
                      {n}
                    </th>
                    <td>{precioMXN(precio)}</td>
                    <td className="pr-2">{precioMXN(precio * n)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="text-sm leading-relaxed text-bone-dim">
            Puedes combinar medidas del modelo M35 en el carrito. Otros modelos, aunque también sean de
            acero M35, tienen su precio regular y no cuentan para el mínimo. El envío se cobra aparte
            según el destino y la cobertura.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
            <a href="/productos/m35" className="text-brass underline">
              Ver modelo M35
            </a>
            <a
              href={telefono ? `https://wa.me/${telefono}` : "/contacto"}
              className="text-brass underline"
            >
              {telefono ? "Consultar por WhatsApp" : "Contactar al taller"}
            </a>
          </div>
        </div>
      </main>
      <Footer />
      <CarritoDrawer />
    </>
  );
}
