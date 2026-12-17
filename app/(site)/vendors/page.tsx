import type { Metadata } from "next";
import { BadgeIndianRupee, CalendarRange, Handshake, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { VendorForm } from "@/components/forms/SimpleForms";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { VENDOR_CATEGORIES } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Vendors & Partners",
  description:
    "Register as a trade partner, material supplier or technical consultant with Griha Design & Construction in Dibrugarh, Assam.",
};

const reasons = [
  { icon: BadgeIndianRupee, title: "Clear documentation", text: "Structured work scopes and transparent milestone tracking." },
  { icon: CalendarRange, title: "Local coordination", text: "Projects coordinated directly from our Chowkidingee, Dibrugarh office." },
  { icon: Handshake, title: "Design-led execution", text: "Clear architectural and interior drawings before site work begins." },
  { icon: TrendingUp, title: "Reliable partnerships", text: "Building dependable working relationships with skilled trades and suppliers." },
];

const steps = ["Submit registration", "Profile review", "Scope discussion", "Partner onboarding"];

export default function VendorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Vendors & Partners"
        title="Collaborate with Griha."
        intro="We welcome enquiries from skilled trades, material suppliers and technical consultants interested in collaborating on architectural, interior and construction scopes."
        image="/images/site-carpentry.jpg"
        imageAlt="Woodwork and carpentry execution"
      />

      <section className="container-bw py-16 sm:py-20" aria-label="Partnering with Griha Design and Construction">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <RevealItem key={r.title} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
              <r.icon className="h-8 w-8 text-accent" aria-hidden="true" />
              <h2 className="mt-6 text-lg font-bold text-ink">{r.title}</h2>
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
                Partner registration
              </h2>
              <ol className="mt-8 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-bold text-white">{i + 1}</span>
                    <span className="font-medium">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-7 sm:p-8">
              <h3 className="font-bold text-ink">Trade &amp; supply categories</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {VENDOR_CATEGORIES.map((c) => (
                  <li key={c} className="rounded-full bg-canvas px-3 py-1.5 text-sm text-ink-soft">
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
