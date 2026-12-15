import Link from "next/link";
import { BLOG_BASE_PATH } from "../constants";
import { formatDate } from "../format";

// Tarjeta de artículo, con el mismo estilo que las tarjetas de productos.
export function ArticleCard({ article }) {
  return (
    <Link
      href={`${BLOG_BASE_PATH}/${article.slug}`}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
    >
      {article.hero_image_url ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
          {/* Las fotos vienen de un servidor externo: se usan tal cual. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.hero_image_url}
            alt={article.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : null}
      <div className="p-6 flex-1 flex flex-col">
        <time
          dateTime={article.published_at}
          className="text-xs font-bold uppercase tracking-wider text-gray-500"
        >
          {formatDate(article.published_at)}
        </time>
        <h2 className="text-xl font-bold text-gray-900 mt-2 mb-2 group-hover:text-print-magenta-dark transition-colors">
          {article.title}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {article.meta_description}
        </p>
        <span className="pt-4 border-t border-gray-100 mt-4 text-sm font-bold text-print-cyan-dark group-hover:text-print-magenta-dark transition-colors">
          Read article →
        </span>
      </div>
    </Link>
  );
}
