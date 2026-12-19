"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import BatchEmptyState from "@/components/batches/batch-empty-state";
import BatchFilters from "@/components/batches/batch-filters";
import BatchPagination from "@/components/batches/batch-pagination";
import HarvestBatchCard from "@/components/batches/batch-card";
import {
  buildBatchesHref,
  DEFAULT_BATCH_QUERY,
  hasActiveBatchFilters,
  parseBatchQuery,
} from "@/lib/batch-query";
import { queryMockBatches } from "@/lib/mock-batch-service";
import type { BatchQuery } from "@/types/batch";

const SEARCH_DEBOUNCE_MS = 350;

/**
 * Harvest Batches listing view.
 *
 * Search, category, district, sort and page live in the URL:
 * /batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc&page=1
 *
 * TEMPORARY: results come from queryMockBatches() until the real GET /batches
 * API is implemented on the Express server.
 */
export default function HarvestBatchesView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  // Read and sanitize the current URL query parameters.
  const query = useMemo(() => parseBatchQuery(searchParams), [searchParams]);

  // TEMPORARY mock-data processing (replace with the server API later).
  const result = useMemo(() => queryMockBatches(query), [query]);

  // Local text state so typing feels smooth before the debounced URL update.
  const [searchText, setSearchText] = useState(query.search);

  // Remember which URL search value the input was last synced with.
  const [syncedSearch, setSyncedSearch] = useState(query.search);

  // When the URL search changes (browser back/forward, Clear Filters), sync
  // the input during render instead of inside an effect.
  if (syncedSearch !== query.search) {
    setSyncedSearch(query.search);
    setSearchText(query.search);
  }

  // Push a new query state to the URL. Changing any filter resets page to 1.
  const pushQuery = useCallback(
    (changes: Partial<BatchQuery>) => {
      const nextQuery: BatchQuery = {
        ...query,
        ...changes,
        page: changes.page ?? 1,
      };

      const nextHref = buildBatchesHref(nextQuery, pathname);
      const currentHref = buildBatchesHref(query, pathname);

      if (nextHref === currentHref) return;

      // scroll: false keeps the page steady while filters change.
      router.push(nextHref, { scroll: false });
    },
    [pathname, query, router],
  );

  // Debounce search typing so the URL updates after a short pause.
  useEffect(() => {
    const trimmedSearch = searchText.trim();
    if (trimmedSearch === query.search) return;

    const timer = window.setTimeout(() => {
      pushQuery({ search: trimmedSearch });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [query.search, pushQuery, searchText]);

  // If the page number in the URL is out of range, replace it with the
  // clamped page (for example ?page=99 becomes the last real page).
  useEffect(() => {
    if (query.page === result.page) return;

    router.replace(
      buildBatchesHref({ ...query, page: result.page }, pathname),
      { scroll: false },
    );
  }, [pathname, query, result.page, router]);

  const handleClearFilters = useCallback(() => {
    setSearchText("");

    const defaultHref = buildBatchesHref(DEFAULT_BATCH_QUERY, pathname);
    if (buildBatchesHref(query, pathname) === defaultHref) return;

    router.push(defaultHref, { scroll: false });
  }, [pathname, query, router]);

  const handlePageChange = useCallback(
    (nextPage: number) => {
      if (
        nextPage < 1 ||
        nextPage > result.totalPages ||
        nextPage === result.page
      ) {
        return;
      }

      pushQuery({ page: nextPage });

      // Bring the new page of results back into view.
      window.requestAnimationFrame(() => {
        document.getElementById("harvest-batch-results")?.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    },
    [pushQuery, result.page, result.totalPages, shouldReduceMotion],
  );

  const startIndex =
    result.total === 0 ? 0 : (result.page - 1) * result.perPage + 1;
  const endIndex = Math.min(result.page * result.perPage, result.total);
  const canClearFilters =
    hasActiveBatchFilters(query) || searchText.length > 0;

  return (
    <div>
      <BatchFilters
        searchText={searchText}
        onSearchChange={setSearchText}
        category={query.category}
        onCategoryChange={(category) => pushQuery({ category })}
        district={query.district}
        onDistrictChange={(district) => pushQuery({ district })}
        sort={query.sort}
        onSortChange={(sort) => pushQuery({ sort })}
        onClearFilters={handleClearFilters}
        canClearFilters={canClearFilters}
        total={result.total}
        startIndex={startIndex}
        endIndex={endIndex}
      />

      <div id="harvest-batch-results" className="mt-8 scroll-mt-24">
        {result.batches.length === 0 ? (
          <BatchEmptyState onClearFilters={handleClearFilters} />
        ) : (
          <>
            <div
              // Re-mount the grid when the query changes so new cards animate in.
              key={`${query.search}|${query.category}|${query.district}|${query.sort}|${result.page}`}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {result.batches.map((batch, index) => (
                <HarvestBatchCard
                  key={batch._id}
                  batch={batch}
                  index={index}
                />
              ))}
            </div>

            <BatchPagination
              page={result.page}
              totalPages={result.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
