"use client";

import { ArrowRight, Calendar, Play } from "lucide-react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { DashboardMockup } from "@/components/illustrations/DashboardMockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-brand-400/15 blur-3xl" />
      <div className="absolute -bottom-20 left-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              Smart inventory for modern retailers
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Stop counting shelves.{" "}
              <span className="gradient-text">Start growing sales.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              <strong className="font-semibold text-ink">{SITE.name}</strong> connects to your
              point-of-sale, updates inventory on every sale, and generates intelligent purchase
              orders—so your team spends less time on clipboards and more time with customers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button href="/contact">
                <Calendar className="h-4 w-4" />
                Schedule a Meeting
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/#how-it-works" variant="outline">
                <Play className="h-4 w-4" />
                See How It Works
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted"
            >
              <div>
                <p className="text-2xl font-bold text-ink">40%</p>
                <p>less manual counting</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-ink">99.2%</p>
                <p>inventory accuracy</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-ink">2 min</p>
                <p>to connect your POS</p>
              </div>
            </motion.div>
          </div>

          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
