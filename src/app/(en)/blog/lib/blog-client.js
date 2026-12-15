import "server-only";
import { cache } from "react";
import { BlogClient, slugify } from "babylovegrowth-next-js-blog";
import { REVALIDATE_SECONDS } from "../constants";

// La llave se lee SOLO en el servidor, de BABYLOVEGROWTH_BLOG_API_KEY (nunca NEXT_PUBLIC_).
export const hasBlogKey = Boolean(process.env.BABYLOVEGROWTH_BLOG_API_KEY);

// La API permite pocas llamadas (2 por segundo, 30 por minuto). Si responde 429, se espera
// un momento y se reintenta, en vez de mostrar un error al visitante.
const RETRY_WAITS_MS = [1200, 2500, 4000];
async function fetchWithRetry(url, init) {
  let response = await fetch(url, init);
  for (const wait of RETRY_WAITS_MS) {
    if (response.status !== 429) break;
    // Espera un poco distinta en cada visita, para que no reintenten todas a la vez.
    const jitter = Math.floor(Math.random() * 800);
    await new Promise((resolve) => setTimeout(resolve, wait + jitter));
    // Con "signal" React no reutiliza la respuesta 429 anterior y la llamada se hace de nuevo.
    response = await fetch(url, {
      ...init,
      signal: new AbortController().signal,
    });
  }
  return response;
}

export const blog = new BlogClient({
  apiKey: process.env.BABYLOVEGROWTH_BLOG_API_KEY,
  // Por defecto usa la API de producción; BABYLOVEGROWTH_BLOG_API_URL permite apuntar a otra.
  baseUrl: process.env.BABYLOVEGROWTH_BLOG_API_URL,
  revalidate: REVALIDATE_SECONDS,
  fetch: fetchWithRetry,
});

// Un artículo por su dirección. El título de la pestaña (metadata) y la página lo piden a la vez:
// con cache() se hace una sola llamada a la API por visita, no dos.
export const getArticle = cache((slug) => blog.getArticleBySlug(slug));

// Palabras clave de un artículo (la API puede mandar la lista vacía o sin datos).
export function keywordsOf(article) {
  const keywords = Array.isArray(article?.keywords) ? article.keywords : [];
  return [article?.seedKeyword, ...keywords].filter(
    (value) => typeof value === "string" && value.trim(),
  );
}

// Artículos publicados que tienen esa etiqueta.
export async function getArticlesByTag(tagSlug) {
  const normalized = slugify(tagSlug);
  const articles = await blog.getAllArticles();
  return articles.filter((article) =>
    keywordsOf(article).some((keyword) => slugify(keyword) === normalized),
  );
}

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
