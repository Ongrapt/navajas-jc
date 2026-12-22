import { notFound } from "next/navigation";
import { Atencion } from "@/components/Atencion";

export const metadata = { robots: { index: false } };

const temas = {
  cuenta: ["Pedidos sin cuenta", "La tienda actual permite comprar sin registrarte. Para consultar un pedido de la tienda anterior, indica al taller la fecha y el número de operación. No compartas tu contraseña."],
  promociones: ["Cupones y descuentos", "La tienda actual no tiene un campo para cupones. Si conservas un código de la tienda anterior, consulta su vigencia con el taller antes de pagar."],
  accesorios: ["Artículos y accesorios", "La sección anterior de accesorios, incluida la botana de aluminio y piel, ya no figura en el catálogo. Puedes consultar la disponibilidad con el taller."],
  acero: ["Acero Cr-Co 5", "El catálogo actual no identifica modelos con este acero. Consulta al taller si necesitas confirmar el material de una pieza."],
  presentaciones: ["Presentaciones anteriores", "La tienda actual ofrece docenas de 12 piezas. Las presentaciones de seis piezas y la variante Pata Dorada no aparecen en el catálogo actual."],
};

export function generateStaticParams() {
  return Object.keys(temas).map(tema => ({ tema }));
}

export default function Ayuda({ params }: { params: { tema: string } }) {
  if (!Object.hasOwn(temas, params.tema)) notFound();
  const [titulo, texto] = temas[params.tema as keyof typeof temas];
  return (
    <Atencion titulo={titulo}>
      <p>{texto}</p>
      <p><a href="/contacto">Consultar al taller</a></p>
      <p><a href="/#catalogo">Ver el catálogo actual</a></p>
    </Atencion>
  );
}
