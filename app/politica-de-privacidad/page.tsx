import { Atencion } from "@/components/Atencion";

export const metadata = { title: "Privacidad | Navajas Javier Calleros" };

export default function Privacidad() {
  return (
    <Atencion titulo="Cómo usamos tus datos">
      <p>En Navajas Javier Calleros usamos tu nombre, teléfono, correo y domicilio para gestionar el pedido, coordinar la entrega y atender tus consultas.</p>
      <p>Para cotizar el envío compartimos con Skydropx el código postal, la colonia, el municipio y el estado. Mercado Pago recibe los datos de contacto, la dirección y el detalle del pedido para procesar el pago. Los datos de la tarjeta se introducen en Mercado Pago.</p>
      <p>El carrito se guarda en tu navegador. Puedes borrar su contenido eliminando los datos del sitio en ese navegador.</p>
      <p>Para consultar, corregir o solicitar la eliminación de tus datos, o para oponerte a su uso, escribe a{" "}
        <a href="mailto:navajascalleros@gmail.com">navajascalleros@gmail.com</a>.
      </p>
    </Atencion>
  );
}
