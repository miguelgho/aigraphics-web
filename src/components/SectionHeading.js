// Título estándar de sección: mismo tamaño, color, rayita y subtítulo en todo el sitio.
// SECTION es el espacio vertical que usan todas las secciones.
export const SECTION = "py-12 sm:py-16 px-4 sm:px-6";

export default function SectionHeading({
  title,
  subtitle,
  level = "h2",
  className = "mb-8 sm:mb-10",
}) {
  const Heading = level;
  return (
    <div className={`text-center ${className}`}>
      <Heading className="font-display font-bold uppercase text-print-cyan text-4xl md:text-5xl">
        {title}
      </Heading>
      <span
        className="brand-swoosh w-48 max-w-full mx-auto mt-2"
        aria-hidden="true"
      />
      {subtitle && (
        <p className="text-print-dark text-sm sm:text-base max-w-2xl mx-auto mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
