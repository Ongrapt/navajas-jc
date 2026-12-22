import { Atencion } from "@/components/Atencion";

export const metadata = { title: "Devoluciones | Navajas Javier Calleros" };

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
