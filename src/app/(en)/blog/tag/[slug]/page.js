import Link from "next/link";
import { notFound } from "next/navigation";
import SectionHeading, { SECTION } from "@/components/SectionHeading";
import { ArticleCard } from "../../components/ArticleCard";
import { BLOG_BASE_PATH, SITE_NAME, SITE_URL } from "../../constants";
import { getArticlesByTag, hasBlogKey } from "../../lib/blog-client";

export const revalidate = 3600;

// Las páginas de etiqueta se generan en su primera visita, no al publicar el sitio, y quedan guardadas.
// Muestran todos los artículos de la etiqueta en una sola página (sin ?page=), para poder guardarse en caché.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `Articles tagged “${slug}” | ${SITE_NAME}`,
    alternates: { canonical: `${SITE_URL}${BLOG_BASE_PATH}/tag/${slug}` },
  };
}

export default async function TagPage({ params }) {
  const { slug } = await params;
  if (!hasBlogKey) notFound();
  // Si la API falla aquí se deja el error (no se guarda): así no queda un "no encontrado" guardado por una hora.
  const articles = await getArticlesByTag(slug);
  if (articles.length === 0) {
    notFound();
  }

  return (
    <div className="brand-dots">
      <section className={SECTION}>
        <div className="max-w-7xl mx-auto">
          <Link
            href={BLOG_BASE_PATH}
            className="text-print-cyan-dark font-bold text-sm hover:text-print-magenta-dark transition"
          >
            ← All articles
          </Link>
          <SectionHeading
            level="h1"
            title={`#${slug}`}
            subtitle={`${articles.length} ${articles.length === 1 ? "article" : "articles"}`}
            className="mt-4 mb-8 sm:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
