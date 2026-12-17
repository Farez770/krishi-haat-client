/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";

export type Batch = {
  id: string;
  title: string;
  cropName: string;
  district: string;
  harvestDate: string;
  pricePerKg: number;
  availableKg: number;
  farmName: string;
  image: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BatchCard({ batch, index }: { batch: Batch; index: number }) {
  const soldOut = batch.availableKg === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -6 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm"
    >
      <img src={batch.image} alt={batch.title} className="h-52 w-full object-cover md:h-60" />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
          {soldOut ? "Sold Out" : batch.cropName}
        </span>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-gray-900 md:text-xl">
          {batch.title}
        </h3>

        <div className="mt-3 space-y-1 text-sm text-gray-600 md:text-base">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-green-700" /> {batch.district}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4 text-green-700" /> Harvest {formatDate(batch.harvestDate)}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-green-700 md:text-3xl">৳{batch.pricePerKg}</p>
            <p className="font-[family-name:var(--font-bangla)] text-xs text-gray-500 md:text-sm">
              প্রতি কেজি
            </p>
          </div>
          <p className="text-right text-sm font-medium text-gray-800 md:text-base">
            {batch.availableKg} kg
            <span className="block text-xs font-normal text-gray-500 md:text-sm">available</span>
          </p>
        </div>

        <p className="mt-3 text-xs text-gray-500 md:text-sm">Farm: {batch.farmName}</p>

        {soldOut ? (
          <span className="pointer-events-none mt-5 flex w-full items-center justify-center rounded-xl border border-gray-300 bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-500 opacity-60 md:py-3.5 md:text-base">
            Sold Out
          </span>
        ) : (
          <Link
            href={`/batches/${batch.id}`}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:py-3.5 md:text-base"
          >
            View Details <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
