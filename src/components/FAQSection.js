import SectionHeading, { SECTION } from "@/components/SectionHeading";

const faqs = {
  en: [
    {
      q: "Do you have a uniform store in Homestead?",
      a: "Ai Graphics is a custom uniform shop based in Homestead, FL. We make work and school uniforms to order, with your logo embroidered or printed, instead of selling off the rack. Our workshop is home-based, so pickups and visits are by appointment, and we also deliver across South Florida.",
    },
    {
      q: "Can you add custom embroidery to company uniforms like polos and hats?",
      a: "Yes. We do precise computerized embroidery on company uniforms, polos, all kinds of hats and work hoodies. We add your company logo or name with a professional, long-lasting finish. If your artwork isn't ready, we can help with the design, vectorizing and embroidery digitizing.",
    },
    {
      q: "Do you offer DTF printing or heat transfers for full-color logos on uniforms?",
      a: "Yes. We print with the latest DTF (Direct-to-Film) technology, so we can apply full-color logos and designs with gradients and fine details. DTF prints hold up to washing, stretch with the fabric, keep their bright colors and work on almost any fabric (cotton, polyester or blends).",
    },
    {
      q: "Can you help with design or vectorizing if I only have a low-quality image of my logo?",
      a: "Absolutely. If all you have is a blurry photo or a pixelated file of your logo, our graphic designers can recreate it as a high-resolution vector ready for production. That keeps your logo 100% sharp on embroidery, shirts, hats and signs. The cost depends on how complex the design is and the size of your order; we'll tell you when we quote.",
    },
    {
      q: "Can you put together matching uniform packages for my team (polos, hoodies, hats and t-shirts)?",
      a: "It's one of our specialties. We customize complete matching sets (polos, hoodies, hats and t-shirts) with the same brand look, using embroidery or DTF printing, whichever you prefer.",
    },
    {
      q: "Is there a minimum order for work uniforms, or can I order a single piece?",
      a: "For uniforms and apparel we're fully flexible: we can do single pieces or samples all the way up to full orders for your whole team. Some products like stickers or stationery have specific minimums; contact us and we'll gladly advise you on your project.",
    },
    {
      q: "What is the turnaround time, and can I request a rush order?",
      a: "Standard production is 3 to 5 business days. If your business or event has a tight deadline, we offer Rush Orders with an express fee to get your order done in record time. Just tell us the date you need it when you request a quote.",
    },
    {
      q: "Do you offer local pickup and shipping, and what areas do you serve?",
      a: "Yes. You can pick up your order at our Homestead workshop by appointment (the workshop is home-based, so please call, text or WhatsApp us before coming). We also deliver across Homestead, Kendall, Cutler Bay, Miami and all of South Florida, and we ship nationwide across the United States. You can choose the option that works best for you when you order.",
    },
    {
      q: "Do you print business cards and flyers that match my business brand and uniforms?",
      a: "Yes. We print business cards, flyers and marketing materials making sure the colors, fonts and logos match your uniforms and signs exactly, for a consistent, professional brand image.",
    },
    {
      q: "How long do outdoor signs, stickers and perforated window film last?",
      a: "All our signs (PVC and coroplast), storefront graphics and stickers use commercial-grade vinyl with a protective UV laminate, made to withstand the strong sun, rain and Florida weather without fading or peeling.",
    },
  ],
  es: [
    {
      q: "¿Tienen tienda de uniformes en Homestead?",
      a: "Ai Graphics es un taller de uniformes personalizados en Homestead, FL. Hacemos uniformes de trabajo y escolares por pedido, con tu logo bordado o estampado, en lugar de vender prendas ya hechas. El taller funciona en casa, así que las recogidas y visitas son con cita, y también entregamos en el sur de Florida.",
    },
    {
      q: "¿Pueden agregar bordado personalizado a uniformes de empresa, como polos y gorras?",
      a: "Sí, realizamos bordado computarizado de alta precisión para uniformes corporativos, polos, todo tipo de gorras y enguatadas de trabajo. Agregamos el logotipo o nombre de tu empresa con acabado profesional y duradero. Si no tienes tu arte listo, te ayudamos con el diseño, vectorización y digitalización del bordado.",
    },
    {
      q: "¿Ofrecen impresión DTF o estampado térmico para uniformes con logotipos a todo color?",
      a: "Sí, contamos con impresión DTF (Direct-to-Film) de última generación. Permite estampar logotipos y diseños full color con degradados y detalles complejos. Los estampados DTF son resistentes a los lavados, elásticos, de colores vivos y funcionan perfectamente sobre casi cualquier tipo de tela (algodón, poliéster o mezclas).",
    },
    {
      q: "¿Pueden ayudarme con el diseño o vectorización si solo tengo una imagen de baja calidad de mi logotipo?",
      a: "Totalmente. Si solo tienes una foto borrosa o un archivo pixelado de tu logo, nuestros especialistas en diseño gráfico pueden recrearlo y convertirlo en un vector de alta resolución listo para producción. Esto asegura que tu logotipo se vea 100% nítido tanto en bordados como en camisetas, gorras y letreros. El costo de este servicio depende de la complejidad del diseño y del tamaño del pedido; te lo indicamos al cotizar.",
    },
    {
      q: "¿Pueden crear paquetes combinados de uniformes para mi equipo (polos, hoodies, gorras y camisetas)?",
      a: "Es una de nuestras especialidades. Confeccionamos y personalizamos conjuntos completos a juego (polos, sudaderas con capucha, gorras y camisetas) con la misma identidad visual de tu marca, combinando bordado o impresión DTF según tu preferencia.",
    },
    {
      q: "¿Tienen cantidad mínima de pedido para uniformes de trabajo o puedo ordenar una sola pieza?",
      a: "En uniformes y prendas textiles ofrecemos total flexibilidad y podemos trabajar desde piezas individuales o muestras hasta pedidos completos para todo tu equipo. Para ciertos productos como stickers o papelería aplican mínimos específicos; contáctanos y con gusto te asesoramos según tu proyecto.",
    },
    {
      q: "¿Cuál es el tiempo de producción y puedo solicitar una orden urgente (Rush Order)?",
      a: "El tiempo estándar de producción es de 3 a 5 días hábiles. Si tu empresa o evento tiene una fecha límite inmediata, ofrecemos servicio de Orden Prioritaria (Rush Order) con tarifa express para entregar tu pedido en tiempo récord. Solo indícanos tu fecha de entrega requerida al cotizar.",
    },
    {
      q: "¿Ofrecen recogida local y envíos, y qué áreas cubren?",
      a: "Sí. Puedes recoger tu pedido en nuestro taller de Homestead con cita previa (el taller funciona en casa, así que avísanos antes por llamada, texto o WhatsApp). También entregamos cubriendo Homestead, Kendall, Cutler Bay, Miami y todo el sur de Florida, además de envíos a nivel nacional en todo Estados Unidos. Puedes coordinar la opción que te resulte más cómoda al hacer tu pedido.",
    },
    {
      q: "¿Imprimen tarjetas de presentación y flyers a juego con la marca y uniformes de mi negocio?",
      a: "Sí, imprimimos tarjetas de presentación (business cards), flyers y material publicitario asegurando que los colores, tipografías y logotipos coincidan exactamente con la identidad de tus uniformes y letreros para una imagen corporativa profesional y uniforme.",
    },
    {
      q: "¿Qué tan duraderos son los letreros, stickers y el microperforado para exteriores?",
      a: "Todos nuestros trabajos de señalética (PVC y Coroplast), rotulación de vitrinas y stickers utilizan vinilos de grado comercial con sobrelaminado protector UV, diseñados para resistir el sol intenso, el agua y el clima de Florida sin decolorarse ni despegarse.",
    },
  ],
};

const copy = {
  en: {
    title: "Frequently Asked Questions",
    subtitle:
      "Everything you need to know about embroidery, DTF printing, uniforms, vectorizing and delivery in Homestead and Miami.",
  },
  es: {
    title: "Preguntas Frecuentes",
    subtitle:
      "Todo lo que necesitas saber sobre bordados, impresión DTF, uniformes, vectorización y entregas en Homestead y Miami.",
  },
};

// Lista de preguntas que se abren al tocarlas (la usan el inicio y las páginas de producto).
export function FaqList({ faqs }) {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq) => (
        <details
          key={faq.q}
          className="group bg-white rounded-3xl border border-gray-100 shadow-sm open:shadow-md transition-shadow"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-bold text-print-ink text-base sm:text-lg leading-snug">
            {faq.q}
            <span
              className="shrink-0 text-print-magenta text-3xl leading-none transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-print-dark text-sm leading-relaxed">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export default function FAQSection({ lang = "en" }) {
  const t = copy[lang];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs[lang].map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <section id="faqs" className={SECTION}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SectionHeading title={t.title} subtitle={t.subtitle} />
      <FaqList faqs={faqs[lang]} />
    </section>
  );
}
