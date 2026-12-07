import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/data/products";
import { categoryPath, productPath } from "@/lib/i18n";
import SectionHeading, { SECTION } from "@/components/SectionHeading";

// Las 4 líneas de servicio, tal como aparecen en el roll-up oficial (títulos en inglés en ambos idiomas).
const services = [
  {
    title: "Signs & Storefronts",
    icon: "/iconos/signs.webp",
    link: { category: "signs" },
    subtitle: { en: "Signs and Large Format", es: "Letreros y Gran Formato" },
    color: "magenta",
    items: {
      en: ["Banners", "Window Vinyl", "Perforated Film", "Menus", "Stickers"],
      es: ["Banners", "Window Vinyl", "Microperforado", "Menús", "Stickers"],
    },
  },
  {
    title: "Uniforms & Embroidery",
    icon: "/iconos/uniforms.webp",
    link: { category: "embroidery" },
    subtitle: { en: "Uniforms and Embroidery", es: "Uniformes y Bordados" },
    color: "cyan",
    items: {
      en: ["Polos", "Work Shirts", "Hats", "School Uniforms", "DTF"],
      es: ["Polos", "Work Shirts", "Gorras", "Uniformes Escolares", "DTF"],
    },
  },
  {
    title: "Vehicle Graphics",
    icon: "/iconos/vehicle.webp",
    link: { product: "signs-microperforado" },
    subtitle: { en: "Car and Truck Lettering", es: "Rotulación de Vehículos" },
    color: "magenta",
    items: {
      en: ["Lettering", "Door Decals", "Car Magnets", "Window Perforation"],
      es: ["Lettering", "Door Decals", "Car Magnets", "Window Perforation"],
    },
  },
  {
    title: "Marketing & Promo",
    icon: "/iconos/marketing.webp",
    link: { category: "marketing" },
    subtitle: { en: "Promotional Products", es: "Artículos Promocionales" },
    color: "cyan",
    items: {
      en: ["Business Cards", "Flyers", "UV DTF Tumblers", "Mugs", "Drinkware"],
      es: ["Business Cards", "Flyers", "UV DTF Tumblers", "Tazas", "Drinkware"],
    },
  },
];

const intro = {
  en: "Everything your business needs to look professional, from your team's uniforms to your storefront sign, all in one place.",
  es: "Todo lo que tu negocio necesita para verse profesional, desde el uniforme de tu equipo hasta el letrero de tu local, en un solo lugar.",
};

const colorClasses = {
  magenta: { bg: "bg-print-magenta", ring: "ring-print-magenta/25" },
  cyan: { bg: "bg-print-cyan", ring: "ring-print-cyan/25" },
};

export default function ServicesSection({ lang = "en" }) {
  const hrefFor = ({ category, product }) =>
    category
      ? categoryPath(category, lang)
      : productPath(
          getProducts(lang).find((p) => p.id === product),
          lang,
        );

  return (
    <section id="servicios" className={SECTION}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Custom Branding & Signs"
          subtitle={intro[lang]}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {services.map((service) => {
            const c = colorClasses[service.color];
            return (
              <Link
                key={service.title}
                href={hrefFor(service.link)}
                className="group bg-white rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
              >
                <Image
                  src={service.icon}
                  alt={service.subtitle[lang]}
                  width={56}
                  height={56}
                  className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-sm"
                />
                <h3
                  className={`font-display font-bold uppercase text-base sm:text-xl leading-tight ${
                    service.color === "magenta"
                      ? "text-print-magenta-dark"
                      : "text-print-cyan-dark"
                  }`}
                >
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-print-dark leading-relaxed mt-2 flex-1">
                  {service.items[lang].join(" · ")}
                </p>
                <span
                  className={`mt-3 h-1 w-10 rounded-full ${c.bg} group-hover:w-16 transition-all`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
