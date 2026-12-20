import type { Metadata } from "next";
import { FaRobot, FaSeedling } from "react-icons/fa6";
import { FiMessageCircle } from "react-icons/fi";

export const metadata: Metadata = {
  title: "AI Assistant | KrishiHaat",
  description:
    "Get helpful guidance about seasonal crops, harvests, and pre-ordering with the KrishiHaat AI Assistant.",
};

export default function AiAssistantPage() {
  return (
    <>
      {/* Page heading */}
      <section className="relative overflow-hidden border-b border-green-100 bg-gradient-to-b from-green-50 via-white to-green-50">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 size-72 rounded-full bg-green-200/50 blur-3xl" />
          <div className="absolute -bottom-28 right-0 size-80 rounded-full bg-green-100 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-10 lg:pt-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
            <FaRobot className="size-4" aria-hidden /> AI Assistant
          </span>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
            KrishiHaat <span className="text-green-700">AI Assistant</span>
          </h1>

          <p className="mt-2 max-w-2xl text-base leading-7 text-gray-500 md:mt-2 md:text-lg">
            Get helpful guidance about seasonal crops, harvests, and
            pre-ordering.
          </p>
        </div>
      </section>

      {/* Chat container preview */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="relative mx-auto max-w-4xl lg:max-w-5xl">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-4 -inset-y-3 rounded-[2.5rem] bg-gradient-to-br from-green-200/50 via-white to-green-100/60 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-green-100 bg-white shadow-xl shadow-green-900/10 ring-1 ring-green-50">
            <div className="relative overflow-hidden bg-gradient-to-r from-green-800 via-green-700 to-green-600 px-5 py-4 text-white sm:px-7 sm:py-5">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full bg-white/10 blur-2xl"
              />
              <div className="relative flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20">
                  <FaRobot className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold md:text-lg">
                    KrishiHaat Assistant
                  </h2>
                  <p className="text-sm text-green-50/80">
                    Seasonal crop &amp; pre-order guide
                  </p>
                </div>
                <span className="ml-auto hidden items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-green-50 ring-1 ring-white/15 sm:inline-flex">
                  <span className="size-2 rounded-full bg-lime-300" aria-hidden />
                  Preview
                </span>
              </div>
            </div>

            <div className="relative flex min-h-80 flex-col gap-5 bg-gradient-to-b from-green-50/70 via-white to-white p-5 sm:p-7 md:min-h-96">
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-green-700 text-white shadow-sm">
                  <FaSeedling className="size-5" aria-hidden />
                </span>
                <div className="max-w-2xl rounded-2xl rounded-tl-md border border-green-100 bg-white/90 px-4 py-3 text-sm leading-7 text-gray-700 shadow-sm backdrop-blur md:text-base">
                  Hello! I&apos;m your KrishiHaat AI Assistant. I can help you
                  learn about seasonal crops, discover harvests, and understand
                  the pre-order process.
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-green-100/80 pt-4">
                <p className="flex items-center gap-2 text-xs text-gray-400 md:text-sm">
                  <FiMessageCircle className="size-4 shrink-0" aria-hidden />
                  Chat input and AI responses are coming in the next phase.
                </p>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-green-100">
                  Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
