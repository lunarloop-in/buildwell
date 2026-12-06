import type { Metadata } from "next";
import { BadgeIndianRupee, CalendarRange, Handshake, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { VendorForm } from "@/components/forms/SimpleForms";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { VENDOR_CATEGORIES } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Vendor and Subcontractor Registration",
  description: "Register as a subcontractor, supplier or consultant for Buildwell projects in Pune, Mumbai, Bengaluru, Hyderabad and Ahmedabad.",
};

const reasons = [
  { icon: BadgeIndianRupee, title: "Payments on time", text: "Certified bills paid within the agreed cycle, tracked in one system." },
  { icon: CalendarRange, title: "Steady pipeline", text: "Forty-plus live sites across five cities mean repeat work for good partners." },
  { icon: Handshake, title: "Fair contracts", text: "Clear scopes, written variations and a named contact on every site." },
  { icon: TrendingUp, title: "Grow with us", text: "Partners who perform move up to larger packages and new cities." },
];

const steps = ["Register online", "Document check", "Pre-qualification visit", "Approved vendor list"];

export default function VendorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Vendors & partners"
        title="Build with us."
        intro="We work with hundreds of subcontractors, suppliers and consultants. If you deliver quality on time, we want to hear from you."
        image="/images/site-carpentry.jpg"
        imageAlt="Carpenters working on formwork on site"
        crumbs={[{ label: "Vendors" }]}
      />

      <section className="container-bw py-16 sm:py-20" aria-label="Why partner with Buildwell">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <RevealItem key={r.title} className="rounded-[var(--radius-card)] bg-white p-7">
              <r.icon className="h-8 w-8 text-accent-deep" aria-hidden="true" />
              <h2 className="mt-6 text-lg font-bold">{r.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-bw pb-20 sm:pb-28" aria-labelledby="register-heading">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[var(--radius-card)] bg-ink p-7 text-white sm:p-8">
              <h2 id="register-heading" className="text-3xl font-bold">
                Register in five minutes
              </h2>
              <ol className="mt-8 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-bold text-ink">{i + 1}</span>
                    <span className="font-medium">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-7 sm:p-8">
              <h3 className="font-bold">Categories we register</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {VENDOR_CATEGORIES.map((c) => (
                  <li key={c} className="rounded-full bg-canvas px-3 py-1.5 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <VendorForm />
        </div>
      </section>
    </>
  );
}
