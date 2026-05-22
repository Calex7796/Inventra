"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface FormData {
  name: string;
  email: string;
  businessName: string;
  message: string;
}

const initial: FormData = {
  name: "",
  email: "",
  businessName: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.businessName.trim()) next.businessName = "Please enter your business name.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
    setForm(initial);
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-ink">Thank you for reaching out!</h3>
            <p className="mt-2 max-w-sm text-muted">
              We&apos;ve received your request. A member of our team will contact you within one
              business day.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${
                  errors.name ? "border-red-300" : "border-slate-200 focus:border-brand-400"
                }`}
                placeholder="Jane Martinez"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${
                  errors.email ? "border-red-300" : "border-slate-200 focus:border-brand-400"
                }`}
                placeholder="jane@yourstore.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-ink">
                Business Name
              </label>
              <input
                id="businessName"
                type="text"
                value={form.businessName}
                onChange={(e) => update("businessName", e.target.value)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${
                  errors.businessName
                    ? "border-red-300"
                    : "border-slate-200 focus:border-brand-400"
                }`}
                placeholder="Sunrise Mini Market"
              />
              {errors.businessName && (
                <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className={`mt-1.5 w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${
                  errors.message ? "border-red-300" : "border-slate-200 focus:border-brand-400"
                }`}
                placeholder="Tell us about your store, POS system, and what you'd like to improve..."
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600">{errors.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" variant="primary">
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Sending...
                </span>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Request Information
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
