"use client";

import { T, usePublicLanguage } from "@/components/public-language";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type BatchPaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

type PageItem = number | "ellipsis";

// Build a compact list such as: 1 … 4 5 6 … 12
function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);

  if (currentPage <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }

  if (currentPage >= totalPages - 2) {
    pages.add(totalPages - 1);
    pages.add(totalPages - 2);
    pages.add(totalPages - 3);
  }

  const sortedPages = Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];
  sortedPages.forEach((page, index) => {
    if (index > 0 && page - sortedPages[index - 1] > 1) {
      items.push("ellipsis");
    }
    items.push(page);
  });

  return items;
}

const arrowButtonClass =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-green-200 bg-white px-3 text-sm font-semibold text-green-900 transition hover:border-green-300 hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/40 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-green-200 disabled:hover:bg-white";

/**
 * Reusable pagination controls.
 * It only renders buttons and calls onPageChange; the parent decides how to
 * update the URL (?page=2).
 */
export default function BatchPagination({
  page,
  totalPages,
  onPageChange,
}: BatchPaginationProps) {
  const { t } = usePublicLanguage();
  if (totalPages <= 1) return null;

  const pageItems = getPageItems(page, totalPages);

  return (
    <nav
      aria-label={t("Harvest batch pagination")}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label={t("Go to previous page")}
        className={arrowButtonClass}
      >
        <FiChevronLeft className="size-4" aria-hidden />
        <T>{"Previous"}</T>
      </button>

      {pageItems.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden
            className="grid h-10 w-8 place-items-center text-sm font-semibold text-gray-500"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-label={t("Go to page {page}", { page: item })}
            aria-current={item === page ? "page" : undefined}
            className={`grid h-10 min-w-10 place-items-center rounded-xl border px-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/40 ${
              item === page
                ? "border-green-700 bg-green-700 text-white shadow-sm"
                : "border-green-200 bg-white text-green-900 hover:border-green-300 hover:bg-green-50"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label={t("Go to next page")}
        className={arrowButtonClass}
      >
        <T>{"Next"}</T>
        <FiChevronRight className="size-4" aria-hidden />
      </button>
    </nav>
  );
}
