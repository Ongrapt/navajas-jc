import { Filo } from "./Filo";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-steel-line/60">
      <div className="lg:absolute lg:inset-0">
        <img
          src="/fotos/forja.jpg"
          alt="Piezas al rojo vivo en el taller de forja de Javier Calleros"
          width={1920}
          height={1080}
          loading="eager"
          className="h-auto w-full lg:h-full lg:object-cover lg:object-right-bottom"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.53)_0%,rgba(0,0,0,0.34)_30%,transparent_49%)] lg:block" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-5 py-8 lg:min-h-[min(70vh,56vw)] lg:py-16">
        <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-brass-bright sm:tracking-[0.35em]">
          Fundada en 1955 · Tradición familiar
        </p>
        <h1 className="max-w-3xl font-display text-5xl uppercase leading-[0.95] text-bone sm:text-6xl xl:text-7xl">
          El filo que<br />define la casta
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-bone lg:max-w-[41%]">
          Navajas artesanales forjadas pieza por pieza, con más de seis décadas de
          oficio. Precisión, temple y un acabado que se hereda.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href="#catalogo"
            className="rounded-sm bg-brass px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-steel-base transition hover:bg-brass-bright"
          >
            Ver catálogo
          </a>
          <a
            href="#herencia"
            className="text-xs uppercase tracking-[0.2em] text-bone transition hover:text-brass-bright"
          >
            Nuestra historia →
          </a>
        </div>
        <Filo className="mt-10 hidden max-w-md lg:block" />
      </div>
    </section>
  );
}
