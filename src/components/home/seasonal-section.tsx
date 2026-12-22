import { T } from "@/components/public-language";
import Link from "next/link";
import { ShieldCheck, Sprout, Truck, Wallet } from "lucide-react";

const seasonCrops = [
  { name: "Himsagar Mango", season: "May – July" },
  { name: "Lychee", season: "June – July" },
  { name: "Chinigura Rice", season: "July – August" },
  { name: "Sundarbans Honey", season: "April – June" },
];

export default function SeasonalSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
            <T>{"Crops in Season"}</T>
          </h2>
          <p className="mt-2 text-gray-600 md:text-lg">
            <T>{"Plan your pre-order around the harvest calendar."}</T>
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {seasonCrops.map((crop) => (
              <div
                key={crop.name}
                className="flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-4"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-green-100 text-green-800">
                  <Sprout className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900 md:text-lg">
                    <T>{crop.name}</T>
                  </p>
                  <p className="text-sm text-gray-500 md:text-base">
                    <T>{crop.season}</T>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-4xl bg-green-700 p-8 text-white md:p-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            <T>{"Why Buy From Farmers?"}</T>
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-6 md:text-base">
            <li className="flex gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0" />
              <T>{"Verified operator groups and traceable source farms."}</T>
            </li>
            <li className="flex gap-3">
              <Wallet className="mt-0.5 size-5 shrink-0" />
              <T>{"Fair price for farmers, fair price for buyers."}</T>
            </li>
            <li className="flex gap-3">
              <Truck className="mt-0.5 size-5 shrink-0" />
              <T>{"Delivered after harvest with clear order tracking."}</T>
            </li>
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center justify-center rounded-xl border border-white/30 bg-white px-6 py-2 text-sm font-semibold text-green-800 shadow-sm transition hover:bg-green-50 md:py-3 md:text-base"
          >
            <T>{"Learn More"}</T>
          </Link>
        </div>
      </div>
    </section>
  );
}
