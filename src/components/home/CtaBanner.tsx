"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center sm:px-12"
        >
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to automate your inventory?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Book a personalized demo and see how Inventra fits your store, your POS, and your
              suppliers—in under 30 minutes.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contact" className="bg-white text-ink hover:bg-slate-100">
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">
                Talk to Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
