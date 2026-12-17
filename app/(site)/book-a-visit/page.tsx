import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";
import { BookingFromParams, BookingTabs } from "@/components/forms/BookingForms";
import { Eyebrow } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Consultation Enquiry",
  description:
    "Request a consultation or project estimate from Griha Design & Construction at Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam - 786003. Phone: 9435592093.",
};

const steps = [
  { title: "Share your project brief", text: "Reach out via the form, call 9435592093, or email grihadesign786@gmail.com." },
  { title: "Discuss scope & requirements", text: "Review architectural consultancy, interior design, construction, alteration or finishing needs." },
  { title: "Plan next steps", text: "Align on site assessment, planning workflow and project execution." },
];

export default function BookAVisitPage() {
  return (
    <section className="container-bw pt-24 pb-14 sm:pt-32 sm:pb-24">
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div>
          <div className="animate-rise mb-8 sm:mb-10">
            <Eyebrow>Consultation &amp; Estimate</Eyebrow>
            <h1 className="mt-4 text-[2.1rem] leading-[1.04] font-extrabold text-ink sm:mt-6 sm:text-6xl">
              Request a consultation.
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted sm:mt-5 sm:text-lg">
              Share your project scope and contact details below, or reach {site.legalName} directly at{" "}
              <a href={site.phoneHref} className="font-semibold text-accent-deep hover:underline">
                {site.phone}
              </a>
              .
            </p>
          </div>
          <Suspense fallback={<BookingTabs />}>
            <BookingFromParams />
          </Suspense>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink p-7 text-white sm:p-8">
            <Image src="/images/site-crane-sunset.jpg" alt="" fill loading="eager" sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover opacity-20" />
            <div className="relative">
              <h2 className="text-2xl font-bold">How consultations work</h2>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent font-display font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-white/75">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-white p-7 sm:p-8">
            <h2 className="text-xl font-bold text-ink">Official Contact Details</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold text-ink hover:text-accent-deep pointer-coarse:min-h-11">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-3 font-semibold break-all text-ink hover:text-accent-deep pointer-coarse:min-h-11">
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.hq.address}</span>
              </li>
              <li className="flex items-start gap-3 text-muted">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>Udyam Reg: {site.udyam}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
