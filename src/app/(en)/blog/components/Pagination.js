import Link from "next/link";
import { pageHref } from "../pagination";

const baseClass =
  "inline-flex items-center rounded-xl border-2 px-5 py-3 text-sm font-bold";

export function Pagination({ basePath, info }) {
  if (info.totalPages <= 1) {
    return null;
  }
  const active = `${baseClass} border-print-cyan bg-white text-print-cyan-dark hover:bg-print-cyan hover:text-white transition-all`;
  const disabled = `${baseClass} border-gray-200 text-gray-300 cursor-not-allowed`;
  return (
    <nav
      className="mt-10 flex items-center justify-between"
      aria-label="Pagination"
    >
      {info.hasPrev ? (
        <Link href={pageHref(basePath, info.page - 1)} className={active}>
          ← Previous
        </Link>
      ) : (
        <span className={disabled}>← Previous</span>
      )}
      <span className="text-sm text-gray-500">
        Page {info.page} of {info.totalPages}
      </span>
      {info.hasNext ? (
        <Link href={pageHref(basePath, info.page + 1)} className={active}>
          Next →
        </Link>
      ) : (
        <span className={disabled}>Next →</span>
      )}
    </nav>
  );
}
