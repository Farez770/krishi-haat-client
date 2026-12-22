"use client";

import { T } from "@/components/public-language";
import { FiInbox, FiRotateCcw } from "react-icons/fi";

export default function BatchEmptyState({
  onClearFilters,
}: {
  onClearFilters: () => void;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-green-300 bg-white/70 px-6 py-14 text-center sm:py-16">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-50 text-green-700">
        <FiInbox className="size-8" aria-hidden />
      </span>

      <h2 className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
        <T>{"No harvest batches found"}</T>
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-700 md:text-base">
        <T>{"Try changing your search or filters to discover more harvests."}</T>
      </p>

      <button
        type="button"
        onClick={onClearFilters}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/40 focus-visible:ring-offset-2 md:text-base"
      >
        <FiRotateCcw className="size-4" aria-hidden /> <T>{"Clear Filters"}</T>
      </button>
    </div>
  );
}
