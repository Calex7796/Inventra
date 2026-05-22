import type { Metadata } from "next";
import { Heart, Lightbulb, Store, Target } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Inventra's mission to help small and medium businesses optimize inventory through intelligent automation.",
};

const MISSION =
  "To help small and medium-sized businesses optimize their inventory through intelligent automation, reducing losses caused by overstocking, preventing product shortages, and simplifying supplier ordering processes.";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Inventra"
        title="Technology that works as hard as you do"
        description="We started Inventra because we saw neighborhood stores losing money to spreadsheets and guesswork—and we knew automation could change that."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <AnimateIn>
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-ink">Our mission</h2>
                <p className="mt-4 leading-relaxed text-muted">{MISSION}</p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-ink">Our vision</h2>
                <p className="mt-4 leading-relaxed text-muted">
                  A world where every grocery store, mini market, and independent retailer operates
                  with the same inventory intelligence as national chains—without the enterprise
                  price tag or IT team. We envision retail where stockouts and dead stock are
                  rare exceptions, not daily headaches.
                </p>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn className="mt-12">
            <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-brand-50/50 p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">The problem we&apos;re solving</h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                Inventory is the heartbeat of retail, yet millions of small businesses still rely
                on manual counts and paper order lists. That gap between what sold and what is on
                the shelf creates shrinkage, emergency runs to distributors, and frustrated
                customers staring at empty spots. Inventra closes that gap by connecting directly
                to the register and turning sales data into actionable purchasing—automatically.
              </p>
            </div>
          </AnimateIn>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            <AnimateIn>
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <Heart className="h-8 w-8 text-brand-600" />
                <h3 className="mt-4 text-lg font-bold text-ink">Our story</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Inventra began when our founders watched a family-owned market spend entire
                  Sunday evenings reconciling inventory. They built a prototype that synced with
                  the store&apos;s POS—and within weeks, ordering time dropped by half. Today we
                  partner with retailers who want modern tools without losing the personal touch
                  that makes their businesses special.
                </p>
              </article>
            </AnimateIn>

            <AnimateIn delay={0.08}>
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <Store className="h-8 w-8 text-brand-600" />
                <h3 className="mt-4 text-lg font-bold text-ink">Who we serve</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  We focus on grocery stores, mini markets, convenience shops, and small business
                  retailers who need reliable stock control but cannot afford complex ERP systems.
                  If you sell physical products and use a point-of-sale, Inventra is designed for
                  you.
                </p>
              </article>
            </AnimateIn>

            <AnimateIn delay={0.16}>
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <Target className="h-8 w-8 text-brand-600" />
                <h3 className="mt-4 text-lg font-bold text-ink">What we believe</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Automation should empower people, not replace them. Your team should serve
                  customers—not chase down SKUs in the back room. Technology should be simple to
                  adopt, honest in pricing, and measurable in results from day one.
                </p>
              </article>
            </AnimateIn>
          </div>

          <AnimateIn className="mt-16 text-center">
            <p className="text-muted">Want to see how we can help your store?</p>
            <div className="mt-6">
              <Button href="/contact">Get in Touch</Button>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
