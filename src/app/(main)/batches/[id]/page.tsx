import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiClock } from "react-icons/fi";
import { findMockBatchById } from "@/lib/mock-batch-service";

// The shared Navbar calls usePathname(), and this dynamic [id] route reads
// params at request time. Allow blocking navigation like the dashboard routes.
export const instant = false;

export const metadata: Metadata = {
  title: "Batch Details | KrishiHaat",
  description:
    "Preview a harvest batch on KrishiHaat. Full batch details and pre-ordering are coming in the next phase.",
};

type BatchDetailsPageProps = {
  params: Promise<{ id: string }>;
};

// TEMPORARY SCAFFOLD (Phase F03.1)
// Only exists so the listing's View Details button never leads to a broken
// link. The full Batch Details page, pre-order form and payment flow will be
// implemented in a later phase.
export default async function BatchDetailsPage({
  params,
}: BatchDetailsPageProps) {
  const { id } = await params;
  const batch = findMockBatchById(id);

  if (!batch) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <article className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
          <FiClock className="size-4" aria-hidden /> Temporary details preview
        </span>

        <p className="mt-5 text-sm font-semibold text-green-700">
          {batch.cropName} · {batch.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
          {batch.title}
        </h1>

        <div className="mt-6 rounded-2xl border border-green-100 bg-green-50/60 p-4 text-sm leading-7 text-green-900">
          The full Batch Details page and pre-order flow will be implemented in
          the next phase. This temporary page confirms the listing&apos;s View
          Details link works correctly.
        </div>

        <Link
          href="/batches"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:text-base"
        >
          <FiArrowLeft className="size-4" aria-hidden /> Back to Harvest
          Batches
        </Link>
      </article>
    </section>
  );
}
