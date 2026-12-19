import Link from "next/link";
import { BUSINESS_HOURS } from "@/lib/site";
import BrandIcon from "@/components/BrandIcon";
import { getCategories, getProducts } from "@/data/products";
import { faqsPath, path, productPath } from "@/lib/i18n";

const copy = {
  en: {
    callLabel: "Call 305-970-5085",
    links: [
      ["Services", "/#servicios"],
      ["Products", "products"],
      ["Portfolio", "portfolio"],
      ["Workshop", "workshop"],
      ["Web Design", "webDesign"],
      ["FAQs", "faqs"],
      ["Blog", "/blog"],
      ["Contact", "contact"],
    ],
    visits: "Visits by appointment only",
    productsNav: "All products",
    more: "Ai Graphics",
    pages: [
      ["embroidery", "Embroidery in Homestead"],
      ["portfolio", "Portfolio"],
      ["workshop", "Our Workshop in Homestead"],
      ["webDesign", "Website Design"],
      ["contact", "Contact Us & Free Quotes"],
    ],
  },
  es: {
    callLabel: "Llamar al 305-970-5085",
    links: [
      ["Servicios", "/es#servicios"],
      ["Productos", "products"],
      ["Portafolio", "portfolio"],
      ["Taller", "workshop"],
      ["Diseño Web", "webDesign"],
      ["FAQs", "faqs"],
      ["Blog", "/blog"],
      ["Contacto", "contact"],
    ],
    visits: "Visitas con cita previa",
    productsNav: "Todos los productos",
    more: "Ai Graphics",
    pages: [
      ["embroidery", "Bordados en Homestead"],
      ["portfolio", "Portafolio"],
      ["workshop", "Nuestro Taller en Homestead"],
      ["webDesign", "Diseño de Páginas Web"],
      ["contact", "Contacto y Cotización Gratis"],
    ],
  },
};

export default function Footer({ lang = "en" }) {
  const t = copy[lang];
  const hrefFor = (target) =>
    target.startsWith("/")
      ? target
      : target === "faqs"
        ? faqsPath(lang)
        : path(target, lang);

  const products = getProducts(lang);
  const groups = getCategories(lang)
    .filter((c) => c.id !== "all")
    .map((c) => ({ ...c, items: products.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length > 0);
  const smallLink = "text-xs text-gray-400 hover:text-white";

  return (
    <footer className="font-sans text-white">
      {/* Franja de contacto, igual que el pie del roll-up */}
      <div className="bg-print-ink py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <a
            href="tel:+13059705085"
            className="flex items-center gap-4 group"
            aria-label={t.callLabel}
          >
            <span className="w-14 h-14 rounded-full bg-print-magenta flex items-center justify-center ring-4 ring-white/15">
              <BrandIcon name="phone" className="w-7 h-7" />
            </span>
            <span className="font-display font-bold italic text-4xl sm:text-5xl tracking-wide group-hover:text-print-magenta transition-colors">
              305-970-5085
            </span>
          </a>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-gray-300">
            {t.links.map(([label, target]) => (
              <Link
                key={label}
                href={hrefFor(target)}
                className="hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Enlaces a todas las páginas, por categoría (letra chica) */}
      <nav
        aria-label={t.productsNav}
        className="bg-print-ink border-t border-white/10 py-8 px-4"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6">
          {groups.map((group) => (
            <div key={group.id}>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                {group.name}
              </p>
              <ul className="space-y-1.5">
                {group.items.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={productPath(product, lang)}
                      className={smallLink}
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
              {t.more}
            </p>
            <ul className="space-y-1.5">
              {t.pages.map(([page, text]) => (
                <li key={page}>
                  <Link href={path(page, lang)} className={smallLink}>
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="bg-print-magenta py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-x-10 gap-y-1 font-display font-bold italic text-xl sm:text-2xl">
          <span>aigraphicsfl.com</span>
          <a
            href="mailto:Sales@aigraphicsfl.com"
            className="text-base sm:text-lg not-italic font-sans font-semibold hover:underline"
          >
            Sales@aigraphicsfl.com
          </a>
        </div>
      </div>

      <div className="bg-print-ink py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/aigraphicsfl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @aigraphicsfl"
              className="w-9 h-9 rounded-full bg-print-magenta flex items-center justify-center hover:scale-110 transition-transform"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@aigraphicsfl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok @aigraphicsfl"
              className="w-9 h-9 rounded-full bg-print-cyan flex items-center justify-center hover:scale-110 transition-transform"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.5 3a4.5 4.5 0 0 0 4 4v3a7.4 7.4 0 0 1-4-1.2V15a6 6 0 1 1-6-6h.5v3.1a3 3 0 1 0 2.5 2.9V3z" />
              </svg>
            </a>
            <span className="font-display font-semibold italic text-lg">
              @aigraphicsfl
            </span>
          </div>

          <p className="text-sm text-gray-300">
            <span className="font-bold text-white">Ai Graphics LLC</span> ·
            Homestead / Miami, FL · Create. Print. Shine.
            <span className="block text-xs text-gray-400 mt-1">
              <BrandIcon name="clock" className="w-3.5 h-3.5 mr-1" />
              {BUSINESS_HOURS[lang]} · {t.visits}
            </span>
          </p>

          <p className="text-gray-400 text-xs font-semibold">
            © {new Date().getFullYear()} AI GRAPHICS LLC. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
