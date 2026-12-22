"use client";

import Image from "next/image";
import type { ImageProps } from "next/image";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { bangla } from "@/lib/public-translations";

type Language = "en" | "bn";
type Values = Record<string, string | number>;

const storageKey = "krishihaat-language";
const languageEvent = "krishihaat-language-change";
let memoryLanguage: Language = "en";

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === "bn" ? "bn" : "en";
  } catch {
    return memoryLanguage;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener(languageEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(languageEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

function setLanguage(language: Language) {
  memoryLanguage = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Keep the selection for this tab when storage is unavailable.
  }
  window.dispatchEvent(new Event(languageEvent));
}

const english = (): Language => "en";

function translate(language: Language, text: string, values?: Values) {
  const message = language === "bn" && Object.hasOwn(bangla, text) ? bangla[text] ?? text : text;
  return values ? message.replace(/\{(\w+)\}/g, (token, key) => String(values[key] ?? token)) : message;
}

const languageStore = { subscribe, readLanguage, setLanguage };
const LanguageContext = createContext(languageStore);

export function PublicLanguageProvider({ children }: { children: ReactNode }) {
  return <LanguageContext.Provider value={languageStore}>{children}</LanguageContext.Provider>;
}

export function usePublicLanguage() {
  const store = useContext(LanguageContext);
  // Each consumer hydrates in English, including streamed batch cards.
  const language = useSyncExternalStore(store.subscribe, store.readLanguage, english);
  return {
    language,
    setLanguage: store.setLanguage,
    t: (text: string, values?: Values) => translate(language, text, values),
  };
}

export function PublicDocumentLanguage() {
  const { language } = usePublicLanguage();
  useEffect(() => {
    document.documentElement.lang = language;
    return () => { document.documentElement.lang = "en"; };
  }, [language]);
  return null;
}

export function T({ children, values }: { children: string; values?: Values }) {
  return usePublicLanguage().t(children, values);
}

export function LocalizedImage({ alt, ...props }: ImageProps) {
  const { t } = usePublicLanguage();
  return <Image {...props} alt={t(alt)} />;
}

export function HarvestDate({ value, short = false }: { value: string; short?: boolean }) {
  const { language } = usePublicLanguage();
  return new Intl.DateTimeFormat(language === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric", month: short ? "short" : "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(value));
}

export function LanguageToggle() {
  const { language, setLanguage, t } = usePublicLanguage();
  return (
    <div role="group" aria-label={t("Language")} className="inline-flex shrink-0 items-center rounded-full border border-green-200 bg-white p-0.5 text-xs font-semibold text-green-900">
      <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")} className="min-h-7 rounded-full px-2 hover:bg-green-50 aria-pressed:bg-green-100">EN</button>
      <button type="button" lang="bn" aria-pressed={language === "bn"} onClick={() => setLanguage("bn")} className="min-h-7 rounded-full px-2 font-[family-name:var(--font-bangla)] hover:bg-green-50 aria-pressed:bg-green-100">বাংলা</button>
    </div>
  );
}
