import type { Metadata } from "next";
import { Suspense } from "react";
import BatchListSkeleton from "@/components/batches/batch-list-skeleton";
import BatchesHeader from "@/components/batches/batches-header";
import HarvestBatchesView from "@/components/batches/harvest-batches-view";

export const metadata: Metadata = {
  title: "Harvest Batches | KrishiHaat",
  description:
    "Explore open harvest batches from verified farmers and farmer groups across Bangladesh. Pre-order fresh seasonal produce directly from the source.",
};

export default function HarvestBatchesPage() {
  return (
    <>
      <BatchesHeader />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/*
          HarvestBatchesView reads URL search params with useSearchParams().
          The Suspense boundary shows matching skeleton cards while the
          search-param dependent view is prepared.
        */}
        <Suspense fallback={<BatchListSkeleton />}>
          <HarvestBatchesView />
        </Suspense>
      </section>
    </>
  );
}
