import { T } from "@/components/public-language";
import BatchGridSkeleton from "@/components/batches/batch-card-skeleton";

// Skeleton for the filters and the batch grid.
// Shared by /batches/loading.tsx and the Suspense fallback in /batches/page.tsx.
export default function BatchListSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <div className="rounded-3xl border border-green-100 bg-white p-4 shadow-sm sm:p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="md:col-span-2 xl:col-span-1">
            <div className="mb-2 h-5 w-16 animate-pulse rounded bg-green-100/80" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-green-100/70" />
          </div>
          <div>
            <div className="mb-2 h-5 w-28 animate-pulse rounded bg-green-100/80" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-green-100/70" />
          </div>
          <div>
            <div className="mb-2 h-5 w-20 animate-pulse rounded bg-green-100/80" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-green-100/70" />
          </div>
          <div>
            <div className="mb-2 h-5 w-16 animate-pulse rounded bg-green-100/80" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-green-100/70" />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-green-100 pt-4">
          <div className="h-5 w-48 animate-pulse rounded bg-green-100/70" />
          <div className="hidden h-10 w-32 animate-pulse rounded-xl bg-green-100/70 sm:block" />
        </div>
      </div>

      <div className="mt-8">
        <BatchGridSkeleton />
      </div>

      <span className="sr-only"><T>{"Loading harvest batches..."}</T></span>
    </div>
  );
}
