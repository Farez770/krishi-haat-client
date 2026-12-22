"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Menu, X } from "lucide-react";
import AuthBtn from "@/components/authbtn";
import { LanguageToggle, usePublicLanguage } from "@/components/public-language";

const links = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/ai-assistant", label: "AI Assistant" },
  { href: "/about", label: "About" },
];

const aiBadge = (
  <span aria-hidden="true" className="ml-1.5 inline-block rounded-full border border-green-200 bg-green-100 px-1.5 py-0.5 align-middle text-[10px] leading-none font-semibold text-green-900">
    AI
  </span>
);

export default function Navbar() {
  const pathname = usePathname();
  const { t } = usePublicLanguage();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Leaf className="size-5" />
          </span>
          KrishiHaat
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted-surface hover:text-foreground"
              }`}
            >
              {t(link.label)}
              {link.href === "/ai-assistant" && aiBadge}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageToggle />
          <AuthBtn />
        </div>

        <button
          type="button"
          aria-label={t("Toggle menu")}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-lg border border-border lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(link.href)
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted-surface"
                }`}
              >
                {t(link.label)}
                {link.href === "/ai-assistant" && aiBadge}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            <AuthBtn />
            <LanguageToggle />
          </div>
        </div>
      ) : null}
    </header>
  );
}
