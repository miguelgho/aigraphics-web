// Fecha del último cambio de contenido de cada página, para el <lastmod> del sitemap.
// Cuando cambies el contenido de una página, actualiza su fecha aquí (AAAA-MM-DD).
// Las fotos subidas en /studio se suman solas: el sitemap usa la fecha más reciente.
export const PAGE_UPDATED = {
  home: "2026-12-31",
  products: "2026-12-07",
  portfolio: "2026-11-10",
  workshop: "2026-12-31",
  webDesign: "2026-11-12",
  contact: "2026-12-15",
  embroidery: "2026-12-19",
};

// Páginas de producto: fecha general del catálogo, salvo los que tengan la suya.
export const PRODUCTS_UPDATED = "2026-12-07";
// Día en que se agregó el blog (la lista de artículos está en /blog/sitemap.xml).
export const BLOG_ADDED = "2026-12-15";

export const PRODUCT_UPDATED = {
  "performance-shirts": "2026-12-31",
};

// La fecha más reciente entre la fija y las de las fotos subidas.
export function latest(...dates) {
  const times = dates
    .filter(Boolean)
    .map((d) => new Date(d).getTime())
    .filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}
