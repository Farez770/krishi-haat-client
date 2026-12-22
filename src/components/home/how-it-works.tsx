import { T } from "@/components/public-language";
import { Leaf, ShieldCheck, Truck, Wallet } from "lucide-react";

const steps = [
  { icon: Leaf, title: "Choose a Harvest", text: "Browse open batches from verified farms." },
  { icon: Wallet, title: "Pre-order in kg", text: "Pick the exact kg you need before harvest." },
  { icon: ShieldCheck, title: "Pay Securely", text: "Pay through Stripe Checkout." },
  { icon: Truck, title: "Get It Delivered", text: "Receive fresh produce after harvest." },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-green-100 bg-green-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-5xl">
          <T>{"How KrishiHaat Works"}</T>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-3xl border bg-card p-6 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-green-700 text-white">
                <step.icon className="size-6" />
              </span>
              <p className="mt-4 text-xs font-bold text-green-700 md:text-sm"><T values={{ step: index + 1 }}>{"Step {step}"}</T></p>
              <h3 className="mt-1 text-lg font-semibold md:text-xl"><T>{step.title}</T></h3>
              <p className="mt-2 text-sm text-muted-foreground md:text-base"><T>{step.text}</T></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
