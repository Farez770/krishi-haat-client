import Link from "next/link";
import { io } from "next/cache";
import { Suspense } from "react";
import { FiArrowRight } from "react-icons/fi";
import BatchGridSkeleton from "@/components/batches/batch-card-skeleton";
import HarvestBatchCard from "@/components/batches/batch-card";
import { publicApiFetch } from "@/lib/api";
import type { PublicHarvestBatch } from "@/types/batch";

async function LatestBatches() {
  await io();

  let batches: PublicHarvestBatch[];

  try {
    batches = await publicApiFetch<PublicHarvestBatch[]>("/batches/latest");
  } catch {
    return <p role="alert" className="mt-8 text-sm text-gray-600">Could not load the latest harvest batches.</p>;
  }

  if (batches.length === 0) {
    return <p className="mt-8 text-sm text-gray-600">No harvest batches are available right now.</p>;
  }

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {batches.map((batch, index) => (
        <HarvestBatchCard key={batch._id} batch={batch} index={index} />
      ))}
    </div>
  );
}

export default function OpenBatches() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Open Harvest Batches
          </h2>
          <p className="mt-2 text-gray-600 md:text-lg">
            Latest batches ready for pre-order.
          </p>
        </div>
        <Link
          href="/batches"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:text-base"
        >
          View all batches <FiArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <Suspense fallback={(
        <div className="mt-8" role="status" aria-label="Loading latest harvest batches">
          <BatchGridSkeleton count={6} />
        </div>
      )}>
        <LatestBatches />
      </Suspense>
    </section>
  );
}
