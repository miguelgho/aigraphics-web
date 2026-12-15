import SectionHeading, { SECTION } from "@/components/SectionHeading";
import { ArticleCard } from "./components/ArticleCard";
import { Pagination } from "./components/Pagination";
import { BLOG_BASE_PATH, SITE_NAME, SITE_URL } from "./constants";
import { blog, safely } from "./lib/blog-client";
import { paginate, parsePage } from "./pagination";

export const revalidate = 3600;

const title = `Blog: Uniform, Embroidery & Sign Tips | ${SITE_NAME}`;
const description =
  "Guides and ideas on custom uniforms, embroidery, DTF printing, signs and marketing for small businesses in Homestead and Miami.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${BLOG_BASE_PATH}` },
  openGraph: {
    type: "website",
    title,
    description,
    url: `${SITE_URL}${BLOG_BASE_PATH}`,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/og-ai-graphics-en.jpg",
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default async function BlogIndexPage({ searchParams }) {
  const { page } = await searchParams;
  const articles = await safely(() => blog.getAllArticles(), []);
  const { items, info } = paginate(articles, parsePage(page));

  return (
    <div className="brand-dots">
      <section className={SECTION}>
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            level="h1"
            title="Blog"
            subtitle="Guides and ideas on uniforms, embroidery, DTF printing and signs for your business."
          />

          {items.length === 0 ? (
            <p className="text-center text-print-dark">
              No articles have been published yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}

          <Pagination basePath={BLOG_BASE_PATH} info={info} />
        </div>
      </section>
    </div>
  );
}
