// Blog de Babylovegrowth (paquete babylovegrowth-next-js-blog), adaptado al estilo del sitio.
import { SITE_URL as DEFAULT_SITE_URL } from "@/lib/site";

export const BLOG_BASE_PATH = "/blog";

export const PAGE_SIZE = 12;

export const SITE_NAME = "Ai Graphics";

// Cada cuánto se vuelven a pedir los artículos (1 hora). La API permite pocas llamadas, así que siempre con caché.
export const REVALIDATE_SECONDS =
  process.env.NODE_ENV === "development" ? 10 : 3600;

// Dirección pública, sin barra al final (para canonical y sitemap).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");
