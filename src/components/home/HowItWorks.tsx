"use client";

import { BarChart3, Package, ShoppingCart } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    icon: ShoppingCart,
    title: "Register sales",
    description:
      "Every transaction at your register flows into Inventra through your existing POS—no extra steps for cashiers.",
  },
  {
    step: "02",
    icon: Package,
    title: "Automatically update inventory",
    description:
      "Stock levels adjust in real time as items sell. Set minimum and ideal thresholds per product or category.",
  },
  {
    step: "03",
    icon: BarChart3,
    title: "Generate smart purchase orders",
    description:
      "When stock dips below your targets, Inventra drafts purchase suggestions you can review and send to suppliers in one click.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From sale to shelf restock—on autopilot"
          description="Three simple steps replace hours of manual counting and phone calls to distributors."
        />

        <div className="relative mt-16">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-brand-300 via-brand-500 to-cyan-400 lg:left-1/2 lg:block lg:-translate-x-1/2" />

          <div className="grid gap-12 lg:gap-16">
            {steps.map((item, index) => (
              <AnimateIn key={item.step} delay={index * 0.08}>
                <div
                  className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="lg:w-1/2">
                    <span className="text-sm font-bold text-brand-600">Step {item.step}</span>
                    <h3 className="mt-2 text-2xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <div className="lg:w-1/2 lg:flex lg:justify-center">
                    <div className="relative inline-flex">
                      <div className="absolute inset-0 rounded-2xl bg-brand-500/20 blur-xl" />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white shadow-lg">
                        <item.icon className="h-10 w-10 text-brand-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
