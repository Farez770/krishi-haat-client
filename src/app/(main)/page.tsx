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
import { buttonVariants } from "@/components/ui/button";

type Batch = {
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

const batches: Batch[] = [
  {
    id: "b1",
    title: "Rajshahi Himsagar Mango, Early Harvest",
    cropName: "Himsagar Mango",
    district: "Rajshahi",
    harvestDate: "2026-06-10",
    pricePerKg: 120,
    availableKg: 840,
    farmName: "Barind Mango Growers",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b2",
    title: "Chapainawabganj Sweet Lychee Batch",
    cropName: "Lychee",
    district: "Chapainawabganj",
    harvestDate: "2026-06-18",
    pricePerKg: 180,
    availableKg: 320,
    farmName: "Nawabganj Orchard Group",
    image:
      "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b3",
    title: "Chinigura Aromatic Rice, New Season",
    cropName: "Chinigura Rice",
    district: "Natore",
    harvestDate: "2026-07-02",
    pricePerKg: 85,
    availableKg: 1500,
    farmName: "Padma Rice Collective",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b4",
    title: "Sundarbans Wildflower Honey",
    cropName: "Sundarbans Honey",
    district: "Khulna",
    harvestDate: "2026-06-28",
    pricePerKg: 650,
    availableKg: 160,
    farmName: "Mangrove Honey Keepers",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b5",
    title: "Bogura Fresh Tomato Harvest",
    cropName: "Tomato",
    district: "Bogura",
    harvestDate: "2026-05-30",
    pricePerKg: 45,
    availableKg: 2200,
    farmName: "Bogura Field Farmers",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b6",
    title: "Natore Langra Mango, Limited Batch",
    cropName: "Langra Mango",
    district: "Natore",
    harvestDate: "2026-06-14",
    pricePerKg: 135,
    availableKg: 95,
    farmName: "Langra Grove Cooperative",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
  },
];

const steps = [
  { icon: Leaf, title: "Choose a Harvest", text: "Browse open batches from verified farms." },
  { icon: Wallet, title: "Pre-order in kg", text: "Pick the exact kg you need before harvest." },
  { icon: ShieldCheck, title: "Pay Securely", text: "Pay through SSLCommerz sandbox checkout." },
  { icon: Truck, title: "Get It Delivered", text: "Receive fresh produce after harvest." },
];

const seasonCrops = [
  { name: "Himsagar Mango", season: "May – July" },
  { name: "Lychee", season: "June – July" },
  { name: "Chinigura Rice", season: "July – August" },
  { name: "Sundarbans Honey", season: "April – June" },
];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Home() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/10 via-background to-accent/20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sprout className="size-4" /> Farm-to-home, before harvest
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Pre-order This Season&apos;s Harvest, Straight From the Farmer
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
              Skip the middlemen. Choose a verified farm batch, pre-order the kg you need, and get
              fresh, traceable produce delivered after harvest at a fair price.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/batches" className={buttonVariants({ size: "lg" })}>
                Browse Harvests <ArrowRight className="size-4" />
              </Link>
              <Link href="/register" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Sell Your Harvest
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="overflow-hidden rounded-4xl border bg-card shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                alt="Fresh harvest field"
                className="h-80 w-full object-cover"
              />
              <div className="grid grid-cols-3 gap-px bg-border text-center">
                <div className="bg-card p-4">
                  <p className="text-xl font-bold text-primary">8+</p>
                  <p className="text-xs text-muted-foreground">Crops</p>
                </div>
                <div className="bg-card p-4">
                  <p className="text-xl font-bold text-primary">10+</p>
                  <p className="text-xs text-muted-foreground">Batches</p>
                </div>
                <div className="bg-card p-4">
                  <p className="text-xl font-bold text-primary">64</p>
                  <p className="text-xs text-muted-foreground">Districts</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Open Harvest Batches</h2>
            <p className="mt-2 text-muted-foreground">Latest batches ready for pre-order.</p>
          </div>
          <Link href="/batches" className={buttonVariants({ variant: "link" })}>
            View all batches <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {batches.map((batch, index) => (
            <motion.article
              key={batch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className="flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm"
            >
              <img src={batch.image} alt={batch.title} className="h-48 w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {batch.cropName}
                </span>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{batch.title}</h3>
                <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" /> {batch.district}
                  </p>
                  <p className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-primary" /> Harvest {formatDate(batch.harvestDate)}
                  </p>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">৳{batch.pricePerKg}</p>
                    <p className="text-xs text-muted-foreground">per kg</p>
                  </div>
                  <p className="text-right text-sm font-medium">
                    {batch.availableKg} kg
                    <span className="block text-xs font-normal text-muted-foreground">available</span>
                  </p>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Farm: {batch.farmName}</p>
                <Link
                  href={`/batches/${batch.id}`}
                  className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-5 w-full`}
                >
                  View Details
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            How KrishiHaat Works
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border bg-card p-6 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <step.icon className="size-6" />
                </span>
                <p className="mt-4 text-xs font-bold text-primary">Step {index + 1}</p>
                <h3 className="mt-1 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Crops in Season</h2>
            <p className="mt-2 text-muted-foreground">Plan your pre-order around the harvest calendar.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {seasonCrops.map((crop) => (
                <div key={crop.name} className="flex items-center gap-3 rounded-2xl border bg-card p-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <Sprout className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{crop.name}</p>
                    <p className="text-sm text-muted-foreground">{crop.season}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-4xl bg-primary p-8 text-primary-foreground">
            <h2 className="text-3xl font-bold tracking-tight">Why Buy From Farmers?</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6">
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0" />
                Verified operator groups and traceable source farms.
              </li>
              <li className="flex gap-3">
                <Wallet className="mt-0.5 size-5 shrink-0" />
                Fair price for farmers, fair price for buyers.
              </li>
              <li className="flex gap-3">
                <Truck className="mt-0.5 size-5 shrink-0" />
                Delivered after harvest with clear order tracking.
              </li>
            </ul>
            <Link
              href="/about"
              className={`${buttonVariants({ variant: "secondary", size: "lg" })} mt-8`}
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
