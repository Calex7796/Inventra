"use client";

import { motion } from "framer-motion";

const bars = [72, 45, 88, 62, 95, 54, 78, 68, 82, 58];

export function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-lg lg:max-w-none"
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-500/20 to-cyan-400/20 blur-2xl animate-pulse-ring" />
      <div className="glow-blue relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-3 text-xs font-medium text-slate-500">
            inventra.app/dashboard
          </span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-5">
          {[
            { label: "Items in stock", value: "2,847", trend: "+12%" },
            { label: "Low stock alerts", value: "23", trend: "Action needed" },
            { label: "Orders suggested", value: "8", trend: "Ready to send" },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
            >
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
                {card.label}
              </p>
              <p className="mt-1 text-xl font-bold text-ink sm:text-2xl">{card.value}</p>
              <p className="mt-0.5 text-xs font-medium text-brand-600">{card.trend}</p>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-slate-100 px-4 pb-5 sm:px-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">Weekly sales vs. stock</p>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
              Live sync
            </span>
          </div>
          <div className="flex h-32 items-end gap-1.5 sm:h-36">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400 opacity-90"
              />
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 bg-brand-50/50 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">
                Purchase order #PO-2841 generated
              </p>
              <p className="text-xs text-muted">14 items · Supplier: FreshMart Distributors</p>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 top-1/4 hidden rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:block lg:-left-8"
      >
        <p className="text-xs font-medium text-slate-500">POS connected</p>
        <p className="text-sm font-bold text-emerald-600">● Synced</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -right-2 bottom-1/4 hidden rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:block lg:-right-6"
      >
        <p className="text-xs font-medium text-slate-500">Time saved</p>
        <p className="text-sm font-bold text-brand-600">12 hrs/week</p>
      </motion.div>
    </motion.div>
  );
}
