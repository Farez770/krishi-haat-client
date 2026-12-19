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

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 md:text-sm">
            <FaRobot className="size-4" aria-hidden /> AI Assistant
          </span>

          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            KrishiHaat <span className="text-green-700">AI Assistant</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
            Get helpful guidance about seasonal crops, harvests, and
            pre-ordering.
          </p>
        </div>
      </section>

      {/* Chat container preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-green-100 bg-green-50/70 px-5 py-4 sm:px-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-green-700 text-white">
              <FaRobot className="size-5" aria-hidden />
            </span>
            <div>
              <h2 className="text-base font-semibold text-gray-900 md:text-lg">
                KrishiHaat Assistant
              </h2>
              <p className="text-sm text-gray-500">
                Seasonal crop &amp; pre-order guide
              </p>
            </div>
          </div>

          <div className="flex min-h-72 flex-col gap-4 p-5 sm:p-6 md:min-h-80">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-green-100 text-green-800">
                <FaSeedling className="size-4" aria-hidden />
              </span>
              <div className="max-w-xl rounded-2xl rounded-tl-md border border-green-100 bg-green-50 px-4 py-3 text-sm leading-7 text-gray-700 md:text-base">
                Hello! I&apos;m your KrishiHaat AI Assistant. I can help you
                learn about seasonal crops, discover harvests, and understand
                the pre-order process.
              </div>
            </div>

            <p className="mt-auto flex items-center gap-2 text-xs text-gray-400 md:text-sm">
              <FiMessageCircle className="size-4 shrink-0" aria-hidden />
              Chat input and AI responses are coming in the next phase.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
