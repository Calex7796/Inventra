"use client";

import {
  Clock,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  {
    icon: TrendingDown,
    title: "Prevent overstocking",
    description: "Buy what you need, not what you guess. Free up capital and shelf space.",
  },
  {
    icon: TrendingUp,
    title: "Prevent product shortages",
    description: "Alerts and auto-orders keep bestsellers on the shelf when customers want them.",
  },
  {
    icon: ShieldCheck,
    title: "Reduce human errors",
    description: "Eliminate illegible lists, wrong SKUs, and miscounted back-room stock.",
  },
  {
    icon: Clock,
    title: "Save time",
    description: "Reclaim hours every week your team used to spend walking aisles with clipboards.",
  },
  {
    icon: Users,
    title: "Optimize purchasing",
    description: "Data-driven order quantities strengthen supplier relationships and margins.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Run leaner operations with smarter stock"
          description="Inventra is built for owners who need enterprise-grade control without enterprise complexity."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <AnimateIn key={benefit.title} delay={index * 0.06}>
              <article className="group h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
              </article>
            </AnimateIn>
          ))}

          <AnimateIn delay={0.3} className="sm:col-span-2 lg:col-span-1">
            <article className="flex h-full flex-col justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white shadow-xl shadow-brand-600/25">
              <p className="text-sm font-medium uppercase tracking-wider text-brand-200">
                Built for you
              </p>
              <h3 className="mt-3 text-xl font-bold">
                Grocery stores, mini markets & small business
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-100">
                Whether you run a corner shop or a growing chain, Inventra scales with your
                catalog and suppliers.
              </p>
            </article>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
