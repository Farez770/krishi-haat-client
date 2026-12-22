/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiMapPin } from "react-icons/fi";
import type { PublicHarvestBatch } from "@/types/batch";

function formatHarvestDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

type HarvestBatchCardProps = {
  batch: PublicHarvestBatch;
  index?: number;
};

/**
 * Shared harvest batch card used on the Home page and the Harvest Batches
 * listing. It keeps the original home card look with equal heights, aligned
 * buttons and a clear Sold Out state.
 */
export default function HarvestBatchCard({
  batch,
  index = 0,
}: HarvestBatchCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const soldOut = batch.availableKg <= 0;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: Math.min(index, 5) * 0.05, duration: 0.4 }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative">
        <img
          src={batch.image}
          alt={batch.title}
          loading="lazy"
          className="h-52 w-full object-cover md:h-60"
        />
        {soldOut ? (
          <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Sold Out
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
          {batch.cropName}
        </span>

        <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-gray-900 md:text-xl">
          {batch.title}
        </h3>

        <div className="mt-3 space-y-1 text-sm text-gray-600 md:text-base">
          <p className="flex items-center gap-2">
            <FiMapPin className="size-4 shrink-0 text-green-700" aria-hidden />
            {batch.district}
          </p>
          <p className="flex items-center gap-2">
            <FiCalendar
              className="size-4 shrink-0 text-green-700"
              aria-hidden
            />
            Harvest {formatHarvestDate(batch.harvestDate)}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-bold text-green-700 md:text-3xl">
              ৳{batch.pricePerKg}
            </p>
            <p className="font-[family-name:var(--font-bangla)] text-xs text-gray-500 md:text-sm">
              প্রতি কেজি
            </p>
          </div>
          <p className="text-right text-sm font-medium text-gray-800 md:text-base">
            {batch.availableKg} kg
            <span className="block text-xs font-normal text-gray-500 md:text-sm">
              available
            </span>
          </p>
        </div>

        <p className="mt-3 text-xs text-gray-500 md:text-sm">
          Farm: {batch.farmName}
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/batches/${batch._id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:py-3.5 md:text-base"
          >
            View Details <FiArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
