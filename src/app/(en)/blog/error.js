"use client";
import Link from "next/link";

// Si un artículo no carga (por ejemplo, la API tardó o no respondió), se muestra este aviso
// dentro del sitio, con su menú y pie de página, en vez de una pantalla de error en blanco.
export default function BlogError({ reset }) {
  return (
    <div className="brand-dots">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display font-bold uppercase text-print-cyan text-4xl md:text-5xl">
          We couldn&apos;t load this page
        </h1>
        <span
          className="brand-swoosh w-48 max-w-full mx-auto mt-2"
          aria-hidden="true"
        />
        <p className="text-print-dark mt-4">Please try again in a moment.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <button
            type="button"
            onClick={() => reset()}
            className="px-7 py-4 rounded-xl bg-print-magenta text-white font-bold hover:bg-print-magenta-dark shadow-lg transition-all"
          >
            Try again
          </button>
          <Link
            href="/blog"
            className="px-7 py-4 rounded-xl bg-white text-print-cyan-dark font-bold border-2 border-print-cyan hover:bg-print-cyan hover:text-white transition-all"
          >
            All articles
          </Link>
        </div>
      </div>
    </div>
  );
}
