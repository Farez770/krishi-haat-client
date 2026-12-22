/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Truck,
  Wallet,
} from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden border-b border-green-100 bg-gradient-to-b from-green-50 via-white to-green-50"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 size-80 rounded-full bg-green-200/50 blur-3xl" />
        <div className="absolute -bottom-32 right-0 size-96 rounded-full bg-green-100 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-18">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
            <Sprout className="size-4" /> Harvest pre-order, made simple
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Pre-order This Season&apos;s Harvest,{" "}
            <span className="text-green-700">Straight From the Farmer</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-700 md:max-w-2xl md:text-lg ">
            Skip the middlemen. Choose a verified farm batch, pre-order the kg
            you need, and get fresh, traceable produce delivered after harvest
            at a fair price.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/batches"
              className="inline-flex items-center justify-center gap-2 min-h-11 rounded-xl border border-black/10 bg-green-800 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900 md:text-base"
            >
              <Leaf className="size-4" /> Browse Harvests{" "}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center min-h-11 rounded-xl border border-green-700 bg-white px-5 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50 md:text-base"
            >
              Sell Your Harvest
            </Link>
          </div>

          <div className="mt-8 grid max-w-lg gap-3 border-t border-green-100 pt-6 text-sm text-gray-700 sm:grid-cols-3">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-green-700" /> Verified farms
            </span>
            <span className="flex items-center gap-2">
              <Wallet className="size-4 text-green-700" /> Fair farm price
            </span>
            <span className="flex items-center gap-2">
              <Truck className="size-4 text-green-700" /> Fresh delivery
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative mx-auto w-full max-w-lg justify-self-center lg:mt-0"
        >
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.5rem] bg-green-100 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-green-200 bg-white shadow-2xl">
            <Image
              src="/hero-image.png"
              alt="Fresh harvest field"
              width={600}
              height={400}
              className="h-72 w-full object-cover sm:h-96 lg:h-[26rem]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent p-5 text-white">
              <p className="text-xs uppercase tracking-widest text-white md:text-sm">
                This season
              </p>
              <p className="text-lg font-semibold md:text-2xl">
                Fresh from Barind mango groves
              </p>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute left-2 top-4 sm:-left-4 sm:top-8 flex items-center gap-2 rounded-2xl border border-green-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 shadow-lg md:text-sm"
          >
            <CalendarDays className="size-4 text-green-700" /> Harvest 10 June
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-5 right-2 flex items-center gap-2 rounded-2xl border border-green-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 shadow-lg md:text-sm"
          >
            <MapPin className="size-4 text-green-700" /> Rajshahi · 840 kg open
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
