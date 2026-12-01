import Link from "next/link";
import { getCategories, getProducts } from "@/data/products";
import { path, productPath } from "@/lib/i18n";

// Enlaces de texto (visibles en la página) a todas las páginas del sitio, con texto descriptivo.
// Ayudan a Google a descubrir e indexar cada producto, no solo los del menú.
const copy = {
  en: {
    title: "All our services in Homestead & Miami",
    subtitle:
      "Every product we make, with photos of real jobs. Pick one to see details and request your quote.",
    localTitle: "Popular local services",
    local: {
      "signs-microperforado": "Perforated window film for cars & storefronts",
      "signs-window-vinyl": "Storefront window graphics & vinyl lettering",
      "signs-rigid-pvc": "Yard signs (Coroplast) & rigid PVC signs",
      "embroidery-polos": "Embroidery in Homestead: company polos & uniforms",
    },
    more: "More from Ai Graphics",
    pages: [
      ["portfolio", "Portfolio: photos of our uniforms, embroidery & signs"],
      ["workshop", "Our workshop in Homestead"],
      ["webDesign", "Website design for small businesses"],
      ["contact", "Contact us for a free quote"],
    ],
  },
  es: {
    title: "Todos nuestros servicios en Homestead y Miami",
    subtitle:
      "Todo lo que hacemos, con fotos de trabajos reales. Elige uno para ver los detalles y pedir tu cotización.",
    localTitle: "Servicios más buscados en la zona",
    local: {
      "signs-microperforado": "Microperforado para ventanas de carros y vitrinas",
      "signs-window-vinyl": "Vinil y rotulación para vitrinas de negocios",
      "signs-rigid-pvc": "Yard signs en coroplast y letreros de PVC",
      "embroidery-polos": "Bordado en Homestead: polos y uniformes de empresa",
    },
    more: "Más de Ai Graphics",
    pages: [
      [
        "portfolio",
        "Portafolio: fotos de nuestros uniformes, bordados y letreros",
      ],
      ["workshop", "Nuestro taller en Homestead"],
      ["webDesign", "Diseño de páginas web para negocios"],
      ["contact", "Contáctanos para una cotización gratis"],
    ],
  },
};

const linkClass =
  "text-sm text-print-dark underline decoration-print-cyan/40 underline-offset-4 hover:text-print-magenta-dark hover:decoration-print-magenta";

export default function ServiceLinks({ lang = "en", showLocal = false }) {
  const t = copy[lang];
  const products = getProducts(lang);
  const groups = getCategories(lang)
    .filter((c) => c.id !== "all")
    .map((c) => ({
      ...c,
      items: products.filter((p) => p.category === c.id),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold uppercase text-print-cyan text-3xl md:text-4xl text-center">
          {t.title}
        </h2>
        <span
          className="brand-swoosh w-48 max-w-full mx-auto mt-2 mb-4"
          aria-hidden="true"
        />
        <p className="text-center text-print-dark text-sm max-w-2xl mx-auto mb-8">
          {t.subtitle}
        </p>

        {showLocal && (
          <div className="mb-10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 text-center mb-4">
              {t.localTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.entries(t.local).map(([id, text]) => {
                const product = products.find((p) => p.id === id);
                if (!product) return null;
                return (
                  <li key={id}>
                    <Link
                      href={productPath(product, lang)}
                      className="flex h-full items-center justify-between gap-3 rounded-2xl bg-white border border-gray-100 shadow-sm px-4 py-3 text-sm font-bold text-print-ink hover:shadow-md hover:text-print-magenta-dark transition-all"
                    >
                      {text}
                      <span className="text-print-magenta" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="font-bold text-print-ink mb-2">{group.name}</h3>
              <ul className="space-y-1.5">
                {group.items.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={productPath(product, lang)}
                      className={linkClass}
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-bold text-print-ink mb-2">{t.more}</h3>
            <ul className="space-y-1.5">
              {t.pages.map(([page, text]) => (
                <li key={page}>
                  <Link href={path(page, lang)} className={linkClass}>
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
