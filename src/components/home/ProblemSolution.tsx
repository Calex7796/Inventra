"use client";

import { AlertTriangle, CheckCircle2, ClipboardList, Zap } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProblemSolution() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The challenge"
          title="Manual inventory is costing you money"
          description="Walk the aisles, write lists, call suppliers, hope nothing slips through. Sound familiar? That workflow creates errors, waste, and empty shelves."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <AnimateIn>
            <div className="h-full rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/80 to-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink">The problem</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Most grocery stores and mini markets still manage stock by hand. Employees
                physically check products, note what is missing, and place orders with suppliers.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Human errors in counts and orders",
                  "Overstocking ties up cash and shelf space",
                  "Shortages mean lost sales and unhappy customers",
                  "Hours wasted on repetitive manual work",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="h-full rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50/80 to-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink">The Inventra solution</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Inventra connects to your POS and automatically deducts inventory on every sale.
                The platform analyzes stock against your minimum and ideal levels, then suggests
                purchase orders before you run out.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Real-time sync with your point-of-sale",
                  "Automatic stock level updates after each sale",
                  "Smart purchase suggestions based on your rules",
                  "One dashboard for inventory and ordering",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
