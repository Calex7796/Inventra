import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Inventra. Request a demo or ask about smart inventory automation.",
};

const contactItems = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone },
  { icon: MapPin, label: "Office", value: SITE.address },
  { icon: Clock, label: "Hours", value: "Mon–Fri, 9:00 AM – 6:00 PM PST" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your inventory"
        description="Request a demo, ask a question, or tell us about your store. We'll respond within one business day."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <AnimateIn>
                <h2 className="text-xl font-bold text-ink">Get in touch</h2>
                <p className="mt-3 text-muted">
                  Whether you run a single corner store or a growing market chain, we&apos;d love
                  to hear from you.
                </p>

                <ul className="mt-8 space-y-5">
                  {contactItems.map((item) => (
                    <li key={item.label} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-500">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block font-medium text-ink hover:text-brand-600"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 font-medium text-ink">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50/50 p-6">
                  <p className="text-sm font-semibold text-brand-800">Prefer a live walkthrough?</p>
                  <p className="mt-2 text-sm text-brand-700/90">
                    Mention &quot;demo&quot; in your message and we&apos;ll schedule a 30-minute
                    video call tailored to your POS and product catalog.
                  </p>
                </div>
              </AnimateIn>
            </div>

            <div className="lg:col-span-3">
              <AnimateIn delay={0.1}>
                <ContactForm />
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
