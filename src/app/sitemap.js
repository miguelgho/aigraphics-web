import { getProducts } from "@/data/products";
import { ROUTES, absoluteUrl, productPath } from "@/lib/i18n";
import {
  BLOG_ADDED,
  PAGE_UPDATED,
  PRODUCTS_UPDATED,
  PRODUCT_UPDATED,
  latest,
} from "@/lib/lastModified";
import { getTrabajos } from "@/sanity/trabajos";

// Se genera solo: cada página en inglés y en español, enlazadas entre sí (hreflang),
// con la fecha real del último cambio (lastmod). Se actualiza cada hora.
export const revalidate = 3600;

const priorities = {
  home: 1.0,
  products: 0.9,
  portfolio: 0.8,
  workshop: 0.7,
  webDesign: 0.8,
  contact: 0.5,
  embroidery: 0.8,
};

export default async function sitemap() {
  const trabajos = await getTrabajos("es");
  const photoDates = (productId) =>
    trabajos
      .filter((t) => !productId || t.producto === productId)
      .map((t) => t.updatedAt);

  const entry = (paths, priority, lastModified) =>
    ["en", "es"].map((lang) => ({
      url: absoluteUrl(paths[lang]),
      lastModified,
      priority:
        lang === "en" ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: {
        languages: {
          "en-US": absoluteUrl(paths.en),
          "es-US": absoluteUrl(paths.es),
          "x-default": absoluteUrl(paths.en),
        },
      },
    }));

  return [
    ...Object.entries(priorities).flatMap(([page, priority]) =>
      entry(
        ROUTES[page],
        priority,
        page === "portfolio"
          ? latest(PAGE_UPDATED[page], ...photoDates())
          : latest(PAGE_UPDATED[page]),
      ),
    ),
    // Página del blog (solo en inglés); los artículos están en /blog/sitemap.xml.
    {
      url: absoluteUrl("/blog"),
      lastModified: latest(BLOG_ADDED),
      priority: 0.7,
    },
    ...getProducts("en").flatMap((product) =>
      entry(
        { en: productPath(product, "en"), es: productPath(product, "es") },
        0.8,
        latest(
          PRODUCT_UPDATED[product.id] ?? PRODUCTS_UPDATED,
          ...photoDates(product.id),
        ),
      ),
    ),
  ];
}
