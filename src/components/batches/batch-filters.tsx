"use client";

import { T, usePublicLanguage } from "@/components/public-language";
import { useId } from "react";
import {
  FiChevronDown,
  FiMapPin,
  FiRotateCcw,
  FiSearch,
  FiSliders,
  FiTag,
  FiX,
} from "react-icons/fi";
import { BATCH_SORT_OPTIONS } from "@/lib/batch-query";
import { CROP_CATEGORIES } from "@/lib/crop-categories";
import { DISTRICTS } from "@/lib/districts";
import type { BatchQuery } from "@/types/batch";

type BatchFiltersProps = {
  searchText: string;
  onSearchChange: (value: string) => void;
  category: BatchQuery["category"];
  onCategoryChange: (value: BatchQuery["category"]) => void;
  district: string;
  onDistrictChange: (value: string) => void;
  sort: BatchQuery["sort"];
  onSortChange: (value: BatchQuery["sort"]) => void;
  onClearFilters: () => void;
  canClearFilters: boolean;
  total: number | null;
  startIndex: number;
  endIndex: number;
};

const fieldClass =
  "h-11 w-full rounded-xl border border-input bg-white text-sm text-gray-900 outline-none transition placeholder:text-gray-600 focus:border-green-700 focus:ring-2 focus:ring-ring";
const selectClass = `${fieldClass} appearance-none pl-10 pr-9`;
const labelClass = "mb-1.5 block text-sm font-semibold text-green-950";

export default function BatchFilters({
  searchText,
  onSearchChange,
  category,
  onCategoryChange,
  district,
  onDistrictChange,
  sort,
  onSortChange,
  onClearFilters,
  canClearFilters,
  total,
  startIndex,
  endIndex,
}: BatchFiltersProps) {
  const idPrefix = useId();
  const { t } = usePublicLanguage();

  return (
    <div className="rounded-3xl border border-green-100 bg-white p-4 shadow-sm sm:p-5 md:p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Search by batch title or crop name */}
        <div className="md:col-span-2 xl:col-span-1">
          <label htmlFor={`${idPrefix}-search`} className={labelClass}>
            <T>{"Search"}</T>
          </label>
          <div className="relative">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-green-700"
              aria-hidden
            />
            <input
              id={`${idPrefix}-search`}
              type="text"
              value={searchText}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t("Search by crop or harvest title...")}
              autoComplete="off"
              maxLength={100}
              className={`${fieldClass} pl-10 pr-10`}
            />
            {searchText ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={t("Clear search text")}
                className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-gray-500 transition hover:bg-green-50 hover:text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/40"
              >
                <FiX className="size-4" aria-hidden />
              </button>
            ) : null}
          </div>
        </div>

        {/* Crop category */}
        <div>
          <label htmlFor={`${idPrefix}-category`} className={labelClass}>
            <T>{"Crop Category"}</T>
          </label>
          <div className="relative">
            <FiTag
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-green-700"
              aria-hidden
            />
            <select
              id={`${idPrefix}-category`}
              value={category}
              onChange={(event) =>
                onCategoryChange(event.target.value as BatchQuery["category"])
              }
              className={selectClass}
            >
              <option value=""><T>{"All Categories"}</T></option>
              {CROP_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {t(item)}
                </option>
              ))}
            </select>
            <FiChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
              aria-hidden
            />
          </div>
        </div>

        {/* District (all 64 districts) */}
        <div>
          <label htmlFor={`${idPrefix}-district`} className={labelClass}>
            <T>{"District"}</T>
          </label>
          <div className="relative">
            <FiMapPin
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-green-700"
              aria-hidden
            />
            <select
              id={`${idPrefix}-district`}
              value={district}
              onChange={(event) => onDistrictChange(event.target.value)}
              className={selectClass}
            >
              <option value=""><T>{"All Districts"}</T></option>
              {DISTRICTS.map((item) => (
                <option key={item} value={item}>
                  {t(item)}
                </option>
              ))}
            </select>
            <FiChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
              aria-hidden
            />
          </div>
        </div>

        {/* Sort */}
        <div>
          <label htmlFor={`${idPrefix}-sort`} className={labelClass}>
            <T>{"Sort By"}</T>
          </label>
          <div className="relative">
            <FiSliders
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-green-700"
              aria-hidden
            />
            <select
              id={`${idPrefix}-sort`}
              value={sort}
              onChange={(event) =>
                onSortChange(event.target.value as BatchQuery["sort"])
              }
              className={selectClass}
            >
              {BATCH_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.label)}
                </option>
              ))}
            </select>
            <FiChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
              aria-hidden
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-green-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          className="text-sm text-gray-600 md:text-base"
          aria-live="polite"
          aria-atomic="true"
        >
          {total === null
            ? " "
            : total === 0
            ? t("0 harvest batches found")
            : t("Showing {start}–{end} of {total} harvest batches", { start: startIndex, end: endIndex, total })}
        </p>

        <button
          type="button"
          onClick={onClearFilters}
          disabled={!canClearFilters}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-green-200 bg-white px-4 text-sm font-semibold text-green-800 transition hover:border-green-300 hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/40 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <FiRotateCcw className="size-4" aria-hidden /> <T>{"Clear Filters"}</T>
        </button>
      </div>
    </div>
  );
}
