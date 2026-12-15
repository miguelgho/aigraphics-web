import Link from "next/link";
import { notFound } from "next/navigation";
import { TagList } from "../components/TagList";
import { BLOG_BASE_PATH, SITE_NAME, SITE_URL } from "../constants";
import { formatDate } from "../format";
import { blog, hasBlogKey } from "../lib/blog-client";
import "../blog-content.css";

export const revalidate = 3600;

// No se preparan artículos al publicar el sitio (la API permite pocas llamadas):
// cada artículo se genera en su primera visita y queda guardado.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!hasBlogKey) return {};
  const article = await blog.getArticleBySlug(slug);
  if (!article || !article.published) {
    return {};
  }
  const canonical = `${SITE_URL}${BLOG_BASE_PATH}/${article.slug}`;
  return {
    title: article.title,
    description: article.meta_description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.meta_description,
      url: canonical,
      siteName: SITE_NAME,
      images: article.hero_image_url
        ? [{ url: article.hero_image_url }]
        : undefined,
      publishedTime: article.published_at,
      modifiedTime: article.updated_at,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  if (!hasBlogKey) notFound();
  const article = await blog.getArticleBySlug(slug);
  if (!article || !article.published) {
    notFound();
  }

  return (
    <div className="brand-dots">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Link
          href={BLOG_BASE_PATH}
          className="text-print-cyan-dark font-bold text-sm hover:text-print-magenta-dark transition"
        >
          ← All articles
        </Link>

        <article className="mt-6 bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-10">
          <time
            dateTime={article.published_at}
            className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-4"
          >
            {formatDate(article.published_at)}
          </time>

          {/* content_html ya trae el JSON-LD y el <h1> con el título: se muestra tal cual. */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: article.content_html }}
          />

          <footer className="mt-10 border-t border-gray-100 pt-6">
            <TagList
              keywords={[article.seedKeyword ?? "", ...article.keywords]}
            />
          </footer>
        </article>
      </div>
    </div>
  );
}
