// A skeleton that matches the shared harvest batch card layout.
// Used while data is loading and inside the /batches Suspense fallback.
export function BatchCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm"
    >
      <div className="h-52 w-full animate-pulse bg-green-100/80 md:h-60" />

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="h-6 w-24 animate-pulse rounded-full bg-green-100" />
        <div className="mt-4 h-6 w-full animate-pulse rounded-md bg-green-100/80" />
        <div className="mt-2 h-6 w-2/3 animate-pulse rounded-md bg-green-100/80" />

        <div className="mt-4 space-y-2">
          <div className="h-4 w-1/3 animate-pulse rounded bg-green-100/70" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-green-100/70" />
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div className="h-9 w-24 animate-pulse rounded-lg bg-green-100/80" />
          <div className="h-9 w-16 animate-pulse rounded-lg bg-green-100/70" />
        </div>

        <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-green-100/70" />

        <div className="mt-auto pt-5">
          <div className="h-12 w-full animate-pulse rounded-xl bg-green-100" />
        </div>
      </div>
    </div>
  );
}

export default function BatchGridSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <BatchCardSkeleton key={index} />
      ))}
    </div>
  );
}
