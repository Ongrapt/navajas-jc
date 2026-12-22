import { paginaPublica } from "@/lib/seo";
import { Atencion } from "@/components/Atencion";

export const metadata = paginaPublica(
  "/politica-de-privacidad",
  "Privacidad",
  "Conoce cómo Navajas Javier Calleros utiliza tus datos para gestionar pedidos, pagos y envíos, y cómo solicitar su corrección o eliminación."
);

export default function Privacidad() {
  return (
    <Atencion titulo="Cómo usamos tus datos">
      <p>En Navajas Javier Calleros usamos tu nombre, teléfono, correo y domicilio para gestionar el pedido, coordinar la entrega y atender tus consultas.</p>
      <p>Para cotizar el envío compartimos con Skydropx el código postal, la colonia, el municipio y el estado. Mercado Pago recibe los datos de contacto, la dirección y el detalle del pedido para procesar el pago. Los datos de la tarjeta se introducen en Mercado Pago.</p>
      <p>El carrito se guarda en tu navegador. Puedes borrar su contenido eliminando los datos del sitio en ese navegador.</p>
      <p>Usamos Vercel Web Analytics para medir visitas y páginas consultadas. Quitamos los parámetros de la dirección antes de enviarla a esta herramienta. Para comprobar tu pago, guardamos una referencia firmada del pedido y su importe en una cookie durante 24 horas.</p>
      <p>Para consultar, corregir o solicitar la eliminación de tus datos, o para oponerte a su uso, escribe a{" "}
        <a href="mailto:navajascalleros@gmail.com">navajascalleros@gmail.com</a>.
      </p>
    </Atencion>
  );
}
