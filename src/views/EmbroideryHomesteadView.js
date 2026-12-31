import Image from "next/image";
import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import BrandIcon from "@/components/BrandIcon";
import SectionHeading, { SECTION } from "@/components/SectionHeading";
import { FaqList } from "@/components/FAQSection";
import { getProducts } from "@/data/products";
import { SITE_URL } from "@/lib/site";
import { absoluteUrl, pageMetadata, path, productPath } from "@/lib/i18n";

// Página local de bordados en Homestead: responde directo lo que busca la gente
// ("embroidery homestead", "bordados cerca de mí") y lleva a cada producto bordado.
const PHOTOS = [
  "/trabajos/logo-bordado-detalle.webp",
  "/trabajos/gorra-bordada.webp",
  "/trabajos/uniforme-escolar-escudo-bordado.webp",
  "/trabajos/polo-corporativo-bordado.webp",
  "/trabajos/gorras-trucker-bordadas.webp",
  "/trabajos/polo-gris-bordado.webp",
];

// Productos bordados que se enlazan desde esta página.
const ITEMS = [
  "embroidery-polos",
  "embroidery-caps",
  "embroidery-school",
  "misc-delantales",
];

const copy = {
  en: {
    metaTitle: "Custom Embroidery in Homestead, FL | Ai Graphics",
    metaDescription:
      "Custom embroidery in Homestead, FL for polos, work shirts, hats and school uniforms. 6-piece minimum, 3–5 business days and free quotes.",
    home: "Home",
    breadcrumb: "Breadcrumb",
    tagline: "Local embroidery shop",
    title: "Custom Embroidery in Homestead, FL",
    answer:
      "Ai Graphics embroiders company logos and names on polos, work shirts, hats and school uniforms from our workshop in Homestead. The minimum is 6 pieces per garment, in any mix of sizes and colors, standard production takes 3 to 5 business days, and you pick up by appointment or we ship to you.",
    cta: "Get a Free Quote",
    ctaMsg: "Hi Ai Graphics, I'd like a quote for embroidery.",
    orCall: "or call",
    bullets: [
      "6-piece minimum",
      "3–5 business days",
      "Rush in 24–48 h",
      "Pickup by appointment or shipping",
    ],
    coverAlt: "Embroidered company logo on a polo shirt",
    itemsTitle: "What we embroider",
    itemsSubtitle:
      "Open any product to see photos of real jobs made in our Homestead workshop.",
    itemText: {
      "embroidery-polos":
        "Logos on the chest, sleeve or back of polos and work shirts.",
      "embroidery-caps": "Trucker, snapback and fitted hats, and visors.",
      "embroidery-school":
        "School crests and badges, plus senior and graduation sets.",
      "misc-delantales": "Aprons and chef hats for restaurants and bakeries.",
    },
    seeProduct: "See photos →",
    factsTitle: "Embroidery in Homestead, at a glance",
    facts: [
      [
        "Minimum order",
        "6 pieces per garment, hats included. You can mix sizes and colors.",
      ],
      [
        "Turnaround",
        "3 to 5 business days. Rush orders in 24 to 48 hours for an express fee.",
      ],
      [
        "Your logo",
        "Send the file you have. If it needs work, we prepare and digitize it for embroidery and tell you the cost in your quote.",
      ],
      [
        "Pickup and delivery",
        "Pickup by appointment in Homestead, delivery across South Florida, or shipping anywhere in the US.",
      ],
    ],
    galleryTitle: "Embroidery work",
    photoAlt: (i) => `Embroidery job ${i}`,
    faqTitle: "Embroidery questions",
    faqs: [
      {
        q: "How much does custom embroidery cost?",
        a: "It depends on the size of the design, the number of stitches and how many pieces you order. Send us your logo and quantities and we'll send you a free quote.",
      },
      {
        q: "Is there a minimum order for embroidery?",
        a: "Yes. The minimum is 6 pieces per garment, and you can mix sizes and colors within those 6. Hats have the same minimum of 6.",
      },
      {
        q: "How long does an embroidery order take?",
        a: "Standard production is 3 to 5 business days. If you have a tight deadline, we offer rush orders in 24 to 48 hours for an express fee.",
      },
      {
        q: "Can you embroider my logo if I only have a picture of it?",
        a: "Yes. If you only have a photo or a low-quality file, we can prepare it and digitize it for embroidery. The cost depends on the design and we tell you when we quote.",
      },
      {
        q: "Can I walk in to your embroidery shop in Homestead?",
        a: "Our workshop is home-based, so visits and pickups are by appointment. Call, text or message us first and we'll schedule a time.",
      },
    ],
    closeTitle: "Ready to embroider your logo?",
    closeText:
      "Send us your logo, the garments you need and the quantities, and we'll reply with your quote.",
  },
  es: {
    metaTitle: "Bordados Personalizados en Homestead, FL | Ai Graphics",
    metaDescription:
      "Bordados personalizados en Homestead, FL para polos, camisas de trabajo, gorras y uniformes escolares. Mínimo 6 piezas, 3 a 5 días hábiles y cotización gratis.",
    home: "Inicio",
    breadcrumb: "Ruta",
    tagline: "Taller de bordados local",
    title: "Bordados Personalizados en Homestead, FL",
    answer:
      "Ai Graphics borda logos y nombres de empresa en polos, camisas de trabajo, gorras y uniformes escolares desde nuestro taller en Homestead. El mínimo es de 6 piezas por prenda, mezclando tallas y colores, la producción normal tarda de 3 a 5 días hábiles y recoges con cita o te lo enviamos.",
    cta: "Cotiza gratis",
    ctaMsg: "Hola Ai Graphics, quiero cotizar un bordado.",
    orCall: "o llama al",
    bullets: [
      "Mínimo 6 piezas",
      "3–5 días hábiles",
      "Rush en 24–48 h",
      "Recogida con cita o envío",
    ],
    coverAlt: "Logo de empresa bordado en un polo",
    itemsTitle: "Qué bordamos",
    itemsSubtitle:
      "Entra a cada producto para ver fotos de trabajos reales hechos en nuestro taller de Homestead.",
    itemText: {
      "embroidery-polos":
        "Logos en el pecho, la manga o la espalda de polos y camisas de trabajo.",
      "embroidery-caps": "Gorras trucker, snapback y cerradas, y viseras.",
      "embroidery-school":
        "Escudos e insignias escolares, y conjuntos de graduación.",
      "misc-delantales":
        "Delantales y gorros de chef para restaurantes y panaderías.",
    },
    seeProduct: "Ver fotos →",
    factsTitle: "Bordados en Homestead, en resumen",
    facts: [
      [
        "Pedido mínimo",
        "6 piezas por prenda, también en gorras. Puedes mezclar tallas y colores.",
      ],
      [
        "Tiempo de entrega",
        "De 3 a 5 días hábiles. Pedidos rush en 24 a 48 horas con un cargo exprés.",
      ],
      [
        "Tu logo",
        "Envíanos el archivo que tengas. Si hay que trabajarlo, lo preparamos y lo digitalizamos para bordado, y te decimos el costo en la cotización.",
      ],
      [
        "Recogida y entrega",
        "Recogida con cita en Homestead, entrega en el sur de Florida o envío a todo Estados Unidos.",
      ],
    ],
    galleryTitle: "Trabajos de bordado",
    photoAlt: (i) => `Trabajo de bordado ${i}`,
    faqTitle: "Preguntas sobre bordados",
    faqs: [
      {
        q: "¿Cuánto cuesta un bordado personalizado?",
        a: "Depende del tamaño del diseño, la cantidad de puntadas y cuántas piezas pidas. Envíanos tu logo y las cantidades y te mandamos una cotización gratis.",
      },
      {
        q: "¿Hay pedido mínimo para bordados?",
        a: "Sí. El mínimo es de 6 piezas por prenda, y puedes mezclar tallas y colores dentro de esas 6. Las gorras tienen el mismo mínimo de 6.",
      },
      {
        q: "¿Cuánto tarda un pedido de bordado?",
        a: "La producción normal es de 3 a 5 días hábiles. Si tienes poco tiempo, ofrecemos pedidos rush en 24 a 48 horas con un cargo exprés.",
      },
      {
        q: "¿Pueden bordar mi logo si solo tengo una foto?",
        a: "Sí. Si solo tienes una foto o un archivo de baja calidad, lo preparamos y lo digitalizamos para bordado. El costo depende del diseño y te lo decimos al cotizar.",
      },
      {
        q: "¿Puedo pasar por su taller de bordados en Homestead?",
        a: "Nuestro taller funciona en casa, así que las visitas y recogidas son con cita. Llámanos o escríbenos antes y coordinamos la hora.",
      },
    ],
    closeTitle: "¿Listo para bordar tu logo?",
    closeText:
      "Envíanos tu logo, las prendas que necesitas y las cantidades, y te respondemos con tu cotización.",
  },
};

export const embroideryMetadata = (lang) =>
  pageMetadata("embroidery", lang, {
    title: copy[lang].metaTitle,
    description: copy[lang].metaDescription,
    image: PHOTOS[0],
  });

export default function EmbroideryHomesteadView({ lang }) {
  const t = copy[lang];
  const products = getProducts(lang);
  const items = ITEMS.map((id) => products.find((p) => p.id === id)).filter(
    Boolean,
  );
  const url = absoluteUrl(path("embroidery", lang));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.title,
      serviceType:
        lang === "en" ? "Custom embroidery" : "Bordado personalizado",
      description: t.metaDescription,
      url,
      image: `${SITE_URL}${PHOTOS[0]}`,
      areaServed: [
        "Homestead",
        "Florida City",
        "Cutler Bay",
        "Kendall",
        "Miami",
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "Ai Graphics LLC",
        telephone: "+1-305-970-5085",
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        [t.home, absoluteUrl(path("home", lang))],
        [t.title, url],
      ].map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    },
  ];

  return (
    <div className="brand-dots">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Encabezado con la respuesta directa */}
      <section
        data-cta-area="embroidery_page"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pb-16"
      >
        <nav className="text-sm text-gray-500 mb-8" aria-label={t.breadcrumb}>
          <Link
            href={path("home", lang)}
            className="hover:text-print-magenta-dark"
          >
            {t.home}
          </Link>
          {" / "}
          {t.title}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="brand-ribbon text-base bg-print-cyan">
              {t.tagline}
            </span>
            <h1 className="font-display font-bold uppercase text-print-ink text-4xl md:text-6xl leading-[1.05] mt-5">
              {t.title}
            </h1>
            <span
              className="brand-swoosh w-56 max-w-full mt-3"
              aria-hidden="true"
            />
            <p className="text-print-dark text-lg leading-relaxed mt-5">
              {t.answer}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-8">
              <QuoteButton
                lang={lang}
                label={t.cta}
                message={t.ctaMsg}
                size="lg"
              />
              <p className="text-print-dark text-sm">
                {t.orCall}{" "}
                <a
                  href="tel:+13059705085"
                  className="font-bold text-print-ink underline underline-offset-4 decoration-print-magenta hover:text-print-magenta-dark"
                >
                  (305) 970-5085
                </a>
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-print-dark">
              {t.bullets.map((b) => (
                <li key={b} className="inline-flex items-center gap-1.5">
                  <BrandIcon
                    name="check"
                    className="w-3.5 h-3.5 text-print-magenta"
                  />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-3">
            <span className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-print-ink/40" />
            <span className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-print-ink/40" />
            <span className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-print-ink/40" />
            <span className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-print-ink/40" />
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
              <Image
                src={PHOTOS[0]}
                alt={t.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Qué bordamos: enlaces a cada producto */}
      <section className={`bg-white ${SECTION}`}>
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t.itemsTitle} subtitle={t.itemsSubtitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <Link
                key={product.id}
                href={productPath(product, lang)}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={product.coverImage}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-900 text-lg leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mt-2 flex-1">
                    {t.itemText[product.id]}
                  </p>
                  <span className="text-sm font-bold text-print-cyan-dark group-hover:text-print-magenta-dark transition-colors mt-3">
                    {t.seeProduct}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Datos clave */}
      <section className={SECTION}>
        <div className="max-w-5xl mx-auto">
          <SectionHeading title={t.factsTitle} />
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.facts.map(([term, text]) => (
              <div
                key={term}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
              >
                <dt className="font-display font-bold uppercase text-xl text-print-magenta-dark">
                  {term}
                </dt>
                <dd className="text-print-dark text-sm leading-relaxed mt-2">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Fotos de trabajos */}
      <section className={`bg-white ${SECTION}`}>
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t.galleryTitle} />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PHOTOS.map((src, i) => (
              <div
                key={src}
                className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-sm"
              >
                <Image
                  src={src}
                  alt={t.photoAlt(i + 1)}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className={SECTION}>
        <SectionHeading title={t.faqTitle} />
        <FaqList faqs={t.faqs} />
      </section>

      {/* Cierre */}
      <section
        data-cta-area="embroidery_page_cta"
        className={`bg-white ${SECTION}`}
      >
        <SectionHeading title={t.closeTitle} subtitle={t.closeText} />
        <div className="flex flex-col items-center gap-3">
          <QuoteButton lang={lang} label={t.cta} message={t.ctaMsg} size="xl" />
        </div>
      </section>
    </div>
  );
}
