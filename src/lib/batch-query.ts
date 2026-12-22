import { isCropCategory } from "@/lib/crop-categories";
import { isDistrict } from "@/lib/districts";
import type { BatchQuery, BatchSortOption } from "@/types/batch";

// The public listing shows 9 batches per page (assignment requirement).
export const BATCHES_PER_PAGE = 9;

export const DEFAULT_BATCH_SORT: BatchSortOption = "latest";

// Options shown in the "Sort by" dropdown.
export const BATCH_SORT_OPTIONS: { value: BatchSortOption; label: string }[] = [
  { value: "latest", label: "Default / Latest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "harvest-asc", label: "Harvest Date: Soonest" },
];

export const DEFAULT_BATCH_QUERY: BatchQuery = {
  search: "",
  category: "",
  district: "",
  sort: DEFAULT_BATCH_SORT,
  page: 1,
};

// Minimal shape shared by URLSearchParams and ReadonlyURLSearchParams.
type QueryReader = {
  get(name: string): string | null;
};

const VALID_SORTS = new Set<string>(
  BATCH_SORT_OPTIONS.map((option) => option.value),
);

/**
 * Read URL query parameters safely.
 * Unknown categories, districts, sort values and invalid pages fall back to
 * defaults instead of breaking the page.
 */
export function parseBatchQuery(params: QueryReader): BatchQuery {
  const search = (params.get("search") ?? "").trim().slice(0, 100);

  const rawCategory = (params.get("category") ?? "").trim();
  const category = isCropCategory(rawCategory) ? rawCategory : "";

  const rawDistrict = (params.get("district") ?? "").trim();
  const district = isDistrict(rawDistrict) ? rawDistrict : "";

  const rawSort = (params.get("sort") ?? "").trim();
  const sort = VALID_SORTS.has(rawSort)
    ? (rawSort as BatchSortOption)
    : DEFAULT_BATCH_SORT;

  const rawPage = Number(params.get("page"));
  const page = rawPage >= 1 && Number.isSafeInteger(rawPage) &&
    Number.isSafeInteger((rawPage - 1) * BATCHES_PER_PAGE) ? rawPage : 1;

  return { search, category, district, sort, page };
}

/**
 * Build the /batches URL from the current query state.
 * Default values are omitted so the URL stays clean.
 */
export function buildBatchesHref(
  query: BatchQuery,
  pathname = "/batches",
): string {
  const params = new URLSearchParams();

  const search = query.search.trim();
  if (search) params.set("search", search);
  if (query.category) params.set("category", query.category);
  if (query.district) params.set("district", query.district);
  if (query.sort !== DEFAULT_BATCH_SORT) params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));

  const queryString = params.toString();
  return queryString ? `${pathname}?${queryString}` : pathname;
}

/**
 * True when anything differs from the default list view.
 * Used to enable/disable the Clear Filters button.
 */
export function hasActiveBatchFilters(query: BatchQuery): boolean {
  return Boolean(
    query.search ||
      query.category ||
      query.district ||
      query.sort !== DEFAULT_BATCH_SORT ||
      query.page > 1,
  );
}
