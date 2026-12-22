import { paginaPublica } from "@/lib/seo";
import { Atencion } from "@/components/Atencion";

export const metadata = paginaPublica(
  "/politica-de-devolucion",
  "Cambios y devoluciones",
  "Consulta cómo solicitar un cambio o devolución, qué datos del pedido incluir y cómo reportar un paquete dañado o incompleto."
);

export default function Devoluciones() {
  return (
    <Atencion titulo="Cambios y devoluciones">
      <p>Si recibiste un pedido incorrecto, incompleto o dañado, o quieres solicitar una devolución, escribe a{" "}
        <a href="mailto:navajascalleros@gmail.com">navajascalleros@gmail.com</a>.
      </p>
      <p>Indica el número de pedido, la fecha de entrega y qué ocurrió. Si hay daños, puedes adjuntar fotos del producto y del empaque sin mostrar datos personales.</p>
      <p>Para conocer los plazos, los gastos de envío y la dirección de devolución aplicables a tu pedido, <a href="/contacto">consulta al taller</a> antes de enviar el paquete.</p>
    </Atencion>
  );
}
