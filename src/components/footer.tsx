"use client";

import { T } from "@/components/public-language";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/about", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Assistant" },
];

const categories = [
  "Fruits",
  "Vegetables",
  "Rice & Grain",
  "Honey & Dairy",
  "Fish",
  "Spice",
];

function getCurrentYear() {
  return new Date().getFullYear();
}

function subscribe() {
  return () => {};
}

function getServerYear() {
  return 2026;
}

export default function Footer() {
  const year = useSyncExternalStore(subscribe, getCurrentYear, getServerYear);

  return (
    <footer className="border-t border-green-950 bg-green-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold text-white md:text-xl"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-white text-green-900">
              <Leaf className="size-5" />
            </span>
            KrishiHaat
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-7 text-green-100 md:text-base">
            <T>{"Pre-order this season's harvest straight from verified farmer groups and get fresh produce delivered after harvest."}</T>
          </p>
          <div className="mt-4 flex items-center gap-2">
            <a
              aria-label="X"
              href="https://x.com"
              className="rounded-full border border-green-700 bg-green-800 p-2 text-white transition hover:bg-green-700"
            >
              <FaXTwitter className="size-4" />
            </a>
            <a
              aria-label="Facebook"
              href="https://facebook.com"
              className="rounded-full border border-green-700 bg-green-800 p-2 text-white transition hover:bg-green-700"
            >
              <FaFacebookF className="size-4" />
            </a>
            <a
              aria-label="Instagram"
              href="https://instagram.com"
              className="rounded-full border border-green-700 bg-green-800 p-2 text-white transition hover:bg-green-700"
            >
              <FaInstagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white md:text-base">
            <T>{"Quick Links"}</T>
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-green-100 md:text-base">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  <T>{link.label}</T>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white md:text-base">
            <T>{"Crop Categories"}</T>
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-green-100 md:text-base">
            {categories.map((category) => (
              <li key={category}><T>{category}</T></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white md:text-base">
            <T>{"Contact"}</T>
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-green-100 md:text-base">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-green-300" /> hello@krishihaat.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-green-300" /> +880 1700 000000
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 size-4 text-green-300" /> <T>{"Dhaka, Bangladesh"}</T>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-green-800 py-5 text-center text-xs text-green-200 md:text-sm">
        © {year} <T>{"KrishiHaat. All rights reserved."}</T>
      </div>
    </footer>
  );
}
