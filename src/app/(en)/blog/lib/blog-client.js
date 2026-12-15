import "server-only";
import { BlogClient } from "babylovegrowth-next-js-blog";
import { REVALIDATE_SECONDS } from "../constants";

// La llave se lee SOLO en el servidor, de BABYLOVEGROWTH_BLOG_API_KEY (nunca NEXT_PUBLIC_).
export const hasBlogKey = Boolean(process.env.BABYLOVEGROWTH_BLOG_API_KEY);

export const blog = new BlogClient({
  apiKey: process.env.BABYLOVEGROWTH_BLOG_API_KEY,
  // Por defecto usa la API de producción; BABYLOVEGROWTH_BLOG_API_URL permite apuntar a otra.
  baseUrl: process.env.BABYLOVEGROWTH_BLOG_API_URL,
  revalidate: REVALIDATE_SECONDS,
});

// Para listas y sitemap: si falta la llave o la API falla, devuelve el valor de respaldo
// en vez de romper la página o la publicación del sitio.
export async function safely(request, fallback) {
  if (!hasBlogKey) return fallback;
  try {
    return await request();
  } catch (error) {
    console.error("Blog: no se pudieron cargar los artículos:", error);
    return fallback;
  }
}
