import { HOME_PREVIEW_BATCHES } from "@/data/home-preview-batches";
import { MOCK_BATCHES } from "@/data/mock-batches";
import { BATCHES_PER_PAGE } from "@/lib/batch-query";
import type {
  BatchListResult,
  BatchQuery,
  BatchSortOption,
  HarvestBatch,
} from "@/types/batch";

// TEMPORARY (Phase F03.1): This file filters, searches, sorts and paginates the
// mock batches in the browser so the UI can be built before the backend API
// exists. It is intentionally separate from all UI components.
//
// Later, replace this logic with a server call such as:
// GET /batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc&page=1
// The server will then do the same work with MongoDB.

function getTime(value: string) {
  return new Date(value).getTime();
}

function sortBatches(
  batches: HarvestBatch[],
  sort: BatchSortOption,
): HarvestBatch[] {
  const sorted = [...batches];

  switch (sort) {
    case "price-asc":
      return sorted.sort(
        (a, b) => a.pricePerKg - b.pricePerKg || a._id.localeCompare(b._id),
      );
    case "price-desc":
      return sorted.sort(
        (a, b) => b.pricePerKg - a.pricePerKg || a._id.localeCompare(b._id),
      );
    case "harvest-asc":
      return sorted.sort(
        (a, b) =>
          getTime(a.harvestDate) - getTime(b.harvestDate) ||
          a._id.localeCompare(b._id),
      );
    case "latest":
    default:
      return sorted.sort(
        (a, b) =>
          getTime(b.createdAt) - getTime(a.createdAt) ||
          a._id.localeCompare(b._id),
      );
  }
}

export function queryMockBatches(
  query: BatchQuery,
  source: HarvestBatch[] = MOCK_BATCHES,
): BatchListResult {
  const searchTerm = query.search.trim().toLowerCase();

  // Public listing rules for this temporary mock layer:
  // only status "open" batches are shown; sold-out open batches stay visible.
  const filtered = source.filter((batch) => {
    if (batch.status !== "open") return false;
    if (query.category && batch.category !== query.category) return false;
    if (query.district && batch.district !== query.district) return false;

    if (searchTerm) {
      const haystack = `${batch.title} ${batch.cropName}`.toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }

    return true;
  });

  const sorted = sortBatches(filtered, query.sort);
  const total = sorted.length;
  const totalPages = Math.ceil(total / BATCHES_PER_PAGE);

  // Clamp out-of-range pages so ?page=99 shows the last real page.
  // When there are no results, the page stays at 1 and pagination is hidden.
  const page =
    total === 0
      ? 1
      : Math.min(Math.max(1, query.page), totalPages);

  const start = (page - 1) * BATCHES_PER_PAGE;
  const batches = sorted.slice(start, start + BATCHES_PER_PAGE);

  return {
    batches,
    total,
    page,
    totalPages,
    perPage: BATCHES_PER_PAGE,
  };
}

export function findMockBatchById(id: string) {
  const listingBatch = MOCK_BATCHES.find(
    (batch) => batch._id === id && batch.status === "open",
  );
  if (listingBatch) return listingBatch;

  // Home preview cards use short ids (b1..b6); resolve them too so their
  // View Details links reach the temporary scaffold instead of a 404.
  return HOME_PREVIEW_BATCHES.find(
    (batch) => batch._id === id && batch.status === "open",
  );
}
