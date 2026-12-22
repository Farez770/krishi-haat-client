"use client";

import { T } from "@/components/public-language";
import { motion, useReducedMotion } from "framer-motion";
import { FaSeedling } from "react-icons/fa6";

/**
 * Compact page header for /batches.
 * It uses the same typography, green palette and soft gradient as the Home hero.
 */
export default function BatchesHeader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-green-100 bg-gradient-to-b from-green-50 via-white to-green-50">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 size-64 rounded-full bg-green-200/50 blur-3xl" />
        <div className="absolute -bottom-28 right-0 size-72 rounded-full bg-green-100 blur-3xl" />
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
          <FaSeedling className="size-4" aria-hidden /> <T>{"Fresh From the Farm"}</T>
        </span>

        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          <T>{"Explore"}</T> <span className="text-green-700"><T>{"Harvest Batches"}</T></span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
          <T>{"Discover fresh seasonal produce directly from verified farmers across Bangladesh."}</T>
        </p>
      </motion.div>
    </section>
  );
}
