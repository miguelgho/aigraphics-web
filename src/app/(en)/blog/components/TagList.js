import Link from "next/link";
import { slugify } from "babylovegrowth-next-js-blog";
import { BLOG_BASE_PATH } from "../constants";

export function TagList({ keywords }) {
  const unique = Array.from(
    new Map(
      keywords
        .map((keyword) => keyword.trim())
        .filter(Boolean)
        .map((keyword) => [slugify(keyword), keyword]),
    ).entries(),
  ).filter(([slug]) => slug.length > 0);

  if (unique.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {unique.map(([slug, label]) => (
        <Link
          key={slug}
          href={`${BLOG_BASE_PATH}/tag/${slug}`}
          className="px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-print-dark hover:border-print-magenta hover:text-print-magenta-dark transition-colors"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
