import BatchListSkeleton from "@/components/batches/batch-list-skeleton";
import BatchesHeader from "@/components/batches/batches-header";

// Next.js shows this automatically while the /batches route is loading.
export default function HarvestBatchesLoading() {
  return (
    <>
      <BatchesHeader />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <BatchListSkeleton />
      </section>
    </>
  );
}
