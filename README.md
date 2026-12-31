# Ai Graphics Web 🎨

Official website codebase for **Ai Graphics LLC** ([aigraphicsfl.com](https://aigraphicsfl.com)) — _Create. Print. Shine._

Providing end-to-end custom apparel, commercial embroidery, large-format signage, and promotional branding solutions for businesses and individuals across Homestead, Miami, and South Florida.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router paradigm)
- **UI Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 & PostCSS
- **Typography:** [Sora](https://fonts.google.com/specimen/Sora) (Google Fonts)
- **SEO & Analytics:** Schema.org JSON-LD (`LocalBusiness`), OpenGraph metadata, dynamic Sitemap, Robots.txt, and Google Analytics 4 (GA4)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🚀 Key Features

- **Interactive Landing Page:** Hero slider (`HeroSlider`), dynamic product catalog, customer testimonials (`ReviewsWidget`), and collapsible FAQs (`FAQSection`).
- **Categorized Product Catalog:** Client-side filtering across core service categories:
  - **DTF Printing:** Custom t-shirts, high-durability workwear, and school uniforms.
  - **Computerized Embroidery:** Corporate polos, school uniforms, and structured caps.
  - **Signage & Large Format:** Retractable banners, Coroplast/PVC yard signs, perforated window vinyl, and vehicle graphics.
  - **Marketing & Promotional Goods:** Die-cut vinyl stickers, business cards, sublimated drinkware, and event merchandise.
- **Dedicated Routes:**
  - `/portfolio`: Showcase gallery of completed customer projects and print work.
  - `/contact`: Inquiries, service requests, and direct communication channels.
- **Instant Lead Capture:** Floating call-to-action button (`WhatsAppButton`) routing directly to `+1 (305) 970-5085`.
- **Performance & Asset Optimization:** Lightweight architecture leveraging next-gen `.webp` images to ensure fast load times.
- **Localized SEO:** Structured for South Florida regional search dominance (Homestead, Florida City, Cutler Bay, Kendall, Miami) alongside nationwide shipping capabilities.
- **AI Readiness:** Integrated `/public/llms.txt` file for structured indexing and discovery by AI agents and LLMs.

---

## 📂 Project Structure

```text
aigraphics-web/
├── public/
│   ├── trabajos/ taller/ diseno-web/  # Optimized photos (.webp)
│   ├── og-image.jpg / og-image-es.jpg # Social share images (EN / ES)
│   ├── robots.txt
│   └── llms.txt             # Structured business data for LLMs
├── src/
│   ├── app/
│   │   ├── (en)/            # English site (main): /, /products, /portfolio,
│   │   │                    #   /workshop, /web-design, /contact
│   │   ├── (es)/es/         # Spanish site: /es, /es/productos, /es/portafolio,
│   │   │                    #   /es/taller, /es/diseno-web, /es/contacto
│   │   ├── studio/          # Sanity Studio: photo upload panel at /studio
│   │   ├── sitemap.js       # Sitemap with both languages (hreflang)
│   │   ├── global-not-found.js # Bilingual 404 page
│   │   └── globals.css      # Tailwind theme: brand colors and helpers
│   ├── views/               # Each page's content in English and Spanish
│   ├── components/          # Navbar (EN | ES switch), Footer, Hero, catalog...
│   ├── data/
│   │   ├── products.js      # Products in English and Spanish (names, slugs, texts)
│   │   └── workCategories.js# Portfolio categories (site + /studio)
│   ├── sanity/              # Sanity client, env and "trabajo" schema
│   └── lib/
│       ├── i18n.js          # Page addresses per language, hreflang metadata
│       └── site.js          # Site URL and business hours
├── sanity.config.js         # Studio configuration (Spanish UI)
└── README.md
```

**Idiomas:** el inglés es la versión principal (sin prefijo) y el español vive en `/es`.
Los textos de cada página están en `src/views/` en un objeto `copy = { en: {...}, es: {...} }`.
Las direcciones viejas en español (`/productos`, `/taller`, `/diseno-web`) redirigen a `/es/...`.

---

## 📸 Fotos de trabajos (Sanity)

Las fotos del portafolio y de las galerías de productos se suben desde el panel **`/studio`**
(por ejemplo `https://aigraphicsfl.com/studio`), sin tocar código.

**Subir un trabajo:** entra a `/studio` → *Trabajo realizado* → **+** → escribe el título, elige la
categoría, arrastra o toma las fotos → **Publicar**. Aparece en la página en 24 horas como máximo.
Marca *Destacado* para que salga primero, y elige un producto para que también se vea en su galería.
Si llenas *Título en inglés*, la versión en inglés lo usa; si no, muestra el título en español.

**Configuración inicial (una sola vez):**

1. Proyecto de Sanity: **`elpqmrtt`** (dataset `production`), ya configurado en `src/sanity/env.js`.
2. En [sanity.io/manage](https://www.sanity.io/manage) → *API* → *CORS origins*, agrega
   `https://aigraphicsfl.com`, `https://www.aigraphicsfl.com` y `http://localhost:3000`
   con **Allow credentials** activado.
3. No hace falta configurar variables en Vercel: el Project ID ya está en el código
   (se puede cambiar con `NEXT_PUBLIC_SANITY_PROJECT_ID` si algún día se usa otro proyecto).
Los trabajos subidos en `/studio` aparecen primero en el portafolio, seguidos de las fotos fijas
del sitio (`public/trabajos/`). Si Sanity no responde, el sitio sigue mostrando solo las fotos fijas.

---

## ⭐ Reseñas de Google

La sección de reseñas lee las reseñas oficiales del perfil de Google (Places API) y se actualiza una vez al día.

1. En [Google Cloud Console](https://console.cloud.google.com/) crea un proyecto, activa **Places API (New)** y crea una **API key** restringida a esa API.
2. Agrega `GOOGLE_PLACES_API_KEY` en Vercel (y en `.env.local`).
3. El Place ID de Ai Graphics (`ChIJU64i6zKHlqIRnT-yyaZkAL0`) ya viene en el código; `GOOGLE_PLACE_ID` solo hace falta para cambiarlo.

Sin la llave, la sección muestra los botones para ver y dejar reseñas en Google Maps. Google muestra como máximo 5 reseñas por la API.

---

## 🚀 Getting Started & Local Development
Prerequisites
Node.js (v18.17.0 or higher recommended)

npm, yarn, or pnpm

Installation
Clone the repository:
git clone [https://github.com/miguelgho/aigraphics-web.git](https://github.com/miguelgho/aigraphics-web.git)
cd aigraphics-web

Install dependencies:

Bash
npm install

tart the local development server:

Bash
npm run dev

Open http://localhost:3000 in your browser to view the application.

Build for production:

Bash
npm run build
npm run start

---


📍 Business & Contact Information
Company: Ai Graphics LLC

Website: aigraphicsfl.com

Phone: (305) 970-5085

Email: sales@aigraphicsfl.com

Location: Homestead / Miami, FL
