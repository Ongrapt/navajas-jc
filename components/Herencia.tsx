export function Herencia() {
  return (
    <section
      id="herencia"
      className="marco revelar grid items-center border-y border-steel-line py-12 md:grid-cols-2 md:gap-12"
    >
      <img
        src="/fotos/cobra-proceso.jpg"
        alt="La Cobra sobre el banco de trabajo"
        loading="lazy"
        className="max-h-96 w-full object-cover"
      />
      <div className="mt-7 md:mt-0">
        <p className="etiqueta">Taller familiar · Desde 1955</p>
        <h2 className="titulo my-5">
          Tres generaciones <em className="text-brass">de oficio</em>
        </h2>
        <p className="mb-6 max-w-md font-serif text-lg leading-relaxed text-bone-dim">
          Don Javier nos dejó un oficio que seguimos practicando en familia. En cada pieza, desde la forja hasta el afilado, están las manos de los Calleros.
        </p>
        <a href="/historia" className="text-brass underline underline-offset-4">
          Conoce nuestra historia →
        </a>
      </div>
    </section>
  );
}
