import { BLOG_BASE_PATH, SITE_URL } from "../constants";
import { blog, safely } from "../lib/blog-client";

export const revalidate = 3600;

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Sitemap del blog: la página del blog y cada artículo publicado, con direcciones completas.
export async function GET() {
  const entries = await safely(() => blog.getSitemapEntries(), []);

  const urls = [
    `  <url>\n    <loc>${escapeXml(`${SITE_URL}${BLOG_BASE_PATH}`)}</loc>\n  </url>`,
    ...entries.map((entry) => {
      const loc = escapeXml(`${SITE_URL}${BLOG_BASE_PATH}/${entry.slug}`);
      const date = new Date(entry.updated_at);
      const lastmod = Number.isNaN(date.getTime())
        ? ""
        : `\n    <lastmod>${date.toISOString()}</lastmod>`;
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
    }),
  ].join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
