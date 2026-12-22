import { PublicDocumentLanguage, T } from "@/components/public-language";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-green-50 px-4 py-10 sm:px-6">
      <PublicDocumentLanguage />
      <section className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm sm:grid-cols-2">
        <div className="relative min-h-44 sm:min-h-72">
          <Image src="/hero-image.png" alt="" fill sizes="(min-width: 640px) 448px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col items-start justify-center gap-4 p-6 sm:p-10">
          <p className="text-sm font-semibold text-green-800">404</p>
          <h1 className="text-3xl font-bold tracking-tight text-green-950"><T>{"Page not found"}</T></h1>
          <p className="text-sm leading-6 text-gray-600"><T>{"This page or harvest batch is unavailable."}</T></p>
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800">
            <FiArrowLeft aria-hidden /> <T>{"Back to Home"}</T>
          </Link>
        </div>
      </section>
    </main>
  );
}
