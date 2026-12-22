import { T, LocalizedImage } from "@/components/public-language";
import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiSun, FiUsers } from "react-icons/fi";
import { FaLeaf, FaSeedling } from "react-icons/fa6";
import HowItWorks from "@/components/home/how-it-works";

export const metadata: Metadata = {
  title: "About KrishiHaat | Farm-to-Home Harvest Pre-Order",
  description:
    "Learn how KrishiHaat connects verified Bangladeshi farmer groups directly with buyers through harvest pre-orders, fair pricing and fresh seasonal produce.",
};

const heroPoints = [
  "Verified farmer groups",
  "Pre-order before harvest",
  "Fair, transparent pricing",
];

const farmerBenefits = [
  "Reach city buyers before harvest instead of searching after picking.",
  "Set your batch quantity, price per kg and minimum order.",
  "See confirmed demand and plan harvest and packing with more confidence.",
  "Build a verified farm profile that buyers can recognise.",
];

const buyerBenefits = [
  "Buy directly from verified farmer groups and cooperatives.",
  "Pre-order the exact kg you need, with a clear minimum order.",
  "Know the harvest date, farm name and district before you pay.",
  "Receive fresh seasonal produce with transparent pricing and delivery charges.",
];

export default function AboutPage() {
  return (
    <>
      {/* About hero */}
      <section className="relative overflow-hidden border-b border-green-100 bg-gradient-to-b from-green-50 via-white to-green-50">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-green-200/50 blur-3xl" />
          <div className="absolute -bottom-32 right-0 size-96 rounded-full bg-green-100 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
              <FaLeaf className="size-4" aria-hidden /> <T>{"About KrishiHaat"}</T>
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              <T>{"Fresh harvests,"}</T>{" "}
              <span className="text-green-700"><T>{"straight from the farm"}</T></span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-700 md:max-w-2xl md:text-lg">
              <T>{"KrishiHaat is a farm-to-home harvest pre-order platform that connects verified farmer groups in Bangladesh directly with buyers. Choose an upcoming harvest, pre-order the kg you need, and receive fresh produce after it is picked."}</T>
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600 md:text-base">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <FiCheckCircle
                    className="size-4 shrink-0 text-green-700"
                    aria-hidden
                  />
                  <T>{point}</T>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-lg justify-self-center">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2.5rem] bg-green-100 blur-2xl"
            />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-green-200 bg-white shadow-2xl">
              <LocalizedImage
                src="/image2.png"
                alt="A Bangladeshi farmer holding a basket of fresh produce in a mango orchard"
                width={1536}
                height={1024}
                priority
                className="h-80 w-full object-cover sm:h-96 lg:h-[26rem]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent p-5 text-white">
                <p className="text-xs uppercase tracking-widest text-white md:text-sm">
                  <T>{"Farm to home"}</T>
                </p>
                <p className="text-lg font-semibold md:text-2xl">
                  <T>{"Grown with care, shared with fairness"}</T>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2.5rem] bg-green-100 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-green-100 bg-white shadow-xl">
              <LocalizedImage
                src="/hero-image.png"
                alt="A woven basket filled with mangoes, lychees, tomatoes and fresh vegetables"
                width={1456}
                height={1088}
                className="h-80 w-full object-cover sm:h-[26rem]"
              />
            </div>
            <p className="relative mt-3 text-center text-sm text-gray-700">
              <T>{"Fresh produce from Bangladeshi farms."}</T>
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
              <FaSeedling className="size-4" aria-hidden /> <T>{"Our Story"}</T>
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
              <T>{"A shorter path from farm to home"}</T>
            </h2>

            <div className="mt-5 space-y-4 text-base leading-8 text-gray-600 md:text-lg">
              <p>
                <T>{"In Bangladesh, fresh produce often changes hands several times before it reaches a city buyer. Each step can add cost and distance between the people who grow the food and the people who eat it."}</T>
              </p>
              <p>
                <T>{"KrishiHaat was built to shorten that path. Verified farmer groups and agro-entrepreneurs post an upcoming harvest with its expected date, quantity and price per kg. Buyers pre-order the amount they need before harvest."}</T>
              </p>
              <p>
                <T>{"This gives farmers a clearer idea of demand before they pick, and gives buyers a direct, traceable source for seasonal produce. Our focus is simple: fairer pricing for farmers, fresher produce for buyers, and a more transparent supply chain for both."}</T>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="border-y border-green-100 bg-green-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-green-700 md:text-base">
              <T>{"What guides us"}</T>
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
              <T>{"Our Mission & Vision"}</T>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm md:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
                <FaLeaf className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-gray-900 md:text-2xl">
                <T>{"Our Mission"}</T>
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                <T>{"To help Bangladeshi farmers sell an upcoming harvest directly to buyers, so they can plan with more confidence and earn a fair price for their work."}</T>
              </p>
            </div>

            <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm md:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
                <FiSun className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-gray-900 md:text-2xl">
                <T>{"Our Vision"}</T>
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                <T>{"A food system where fresh seasonal produce reaches every home with fewer middlemen, clear traceability, and fair value for the people who grow it."}</T>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse the Home page's four-step explainer */}
      <div id="how-it-works">
        <HowItWorks />
      </div>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-green-700 md:text-base">
            <T>{"Two sides, one harvest"}</T>
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
            <T>{"Benefits for Farmers & Buyers"}</T>
          </h2>
          <p className="mt-3 text-base leading-8 text-gray-600 md:text-lg">
            <T>{"KrishiHaat is designed to make the pre-order relationship useful for the people growing the harvest and the people bringing it home."}</T>
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm md:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
              <FaSeedling className="size-6" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-gray-900 md:text-2xl">
              <T>{"For Farmers & Operator Groups"}</T>
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-gray-600 md:text-base">
              {farmerBenefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <FiCheckCircle
                    className="mt-1 size-4 shrink-0 text-green-700"
                    aria-hidden
                  />
                  <span><T>{benefit}</T></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-green-700 p-6 text-white shadow-sm md:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/15 text-white">
              <FiUsers className="size-6" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold md:text-2xl">
              <T>{"For Buyers"}</T>
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-green-50 md:text-base">
              {buyerBenefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <FiCheckCircle
                    className="mt-1 size-4 shrink-0 text-green-200"
                    aria-hidden
                  />
                  <span><T>{benefit}</T></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-green-700 px-6 py-12 text-center text-white shadow-xl sm:px-10 lg:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-16 size-56 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 right-0 size-64 rounded-full bg-green-300/20 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              <T>{"Bring home this season's harvest"}</T>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-green-50 md:text-lg">
              <T>{"Browse open harvest batches, or join KrishiHaat as an operator and sell your harvest directly to buyers."}</T>
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/batches"
                className="inline-flex items-center justify-center gap-2 rounded border border-white bg-white px-6 py-3 text-sm font-semibold text-green-800 shadow-sm transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-green-700 md:text-base"
              >
                <FaLeaf className="size-4" aria-hidden /> <T>{"Browse Harvests"}</T>
                <FiArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded border border-white/40 bg-green-800/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-green-700 md:text-base"
              >
                <T>{"Sell Your Harvest"}</T>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
