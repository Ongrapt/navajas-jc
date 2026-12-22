import { Filo } from "./Filo";

export function Herencia() {
  return (
    <section id="herencia" className="border-y border-steel-line/60 bg-steel-panel/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-brass">Desde 1955</p>
          <h2 className="mt-3 font-display text-3xl uppercase leading-tight text-bone sm:text-4xl">
            Tres generaciones<br />de oficio
          </h2>
          <Filo className="mt-6 max-w-[200px]" />
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-bone-dim">
          <p>
            En 1955 comenzó la historia de nuestro taller familiar. Tres generaciones
            de la familia Calleros han compartido el oficio de trabajar el acero a mano.
            El apellido de la casa también da nombre a una de nuestras piezas, la Especial Calleros.
          </p>
          <p>
            Forjamos y afilamos a mano cada pieza. Usamos acero M35 en nueve modelos
            y acero S705 en la Cobra, nuestro diseño patentado. Todos son de doble filo.
          </p>
          <a className="inline-block text-sm text-brass underline underline-offset-4" href="/productos/especial-calleros">
            Conoce la Especial Calleros
          </a>
        </div>
      </div>
    </section>
  );
}
