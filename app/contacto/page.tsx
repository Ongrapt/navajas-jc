import { paginaPublica } from "@/lib/seo";
import { Atencion } from "@/components/Atencion";

export const metadata = paginaPublica(
  "/contacto",
  "Contacto",
  "Contacta al taller de Navajas Javier Calleros por correo o WhatsApp para consultar el estado de tu pedido, envío o devolución."
);

export default function Contacto() {
  const numero = process.env.NEXT_PUBLIC_WHATSAPP;
  return (
    <Atencion titulo="Contacto">
      <p>Para consultar el estado de un pedido, un envío o una devolución, escribe a{" "}
        <a href="mailto:navajascalleros@gmail.com">navajascalleros@gmail.com</a>.
      </p>
      {numero && <p><a href={`https://wa.me/${numero}`}>Contactar por WhatsApp</a></p>}
      <p>Si ya hiciste un pedido, incluye la fecha y el número de operación. Nunca envíes contraseñas, códigos de verificación ni datos de tu tarjeta.</p>
    </Atencion>
  );
}
