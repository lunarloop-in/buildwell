import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BookingFromParams, BookingTabs } from "@/components/forms/BookingForms";
import { Eyebrow } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a Free Site Visit or Request a Quote",
  description:
    "Book a free site visit with a Buildwell project engineer, or request a quote for your commercial, industrial or residential project.",
};

const steps = [
  { title: "We call you", text: "A project engineer confirms the visit within one working day." },
  { title: "We walk the site", text: "Access, soil, approvals and constraints, noted with you on site." },
  { title: "You get a summary", text: "A written note with next steps, and a costed proposal if you want one." },
];

export default function BookAVisitPage() {
  return (
    <section className="container-bw pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div>
          <div className="animate-rise mb-10">
            <Eyebrow>Free, no obligation</Eyebrow>
            <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold sm:text-6xl">Let&apos;s look at your site together.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Two short steps. Tell us about the project, then pick a date. An engineer, not a salesperson, will walk the
              site with you.
            </p>
          </div>
          <Suspense fallback={<BookingTabs />}>
            <BookingFromParams />
          </Suspense>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink p-7 text-white sm:p-8">
            <Image src="/images/site-crane-sunset.jpg" alt="" fill loading="eager" sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover opacity-25" />
            <div className="relative">
              <h2 className="text-2xl font-bold">What happens next</h2>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent font-display font-bold text-ink">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-white/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-7 sm:p-8">
            <h2 className="text-xl font-bold">Prefer to talk?</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold hover:text-accent-deep pointer-coarse:min-h-11">
                  <Phone className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-semibold hover:text-accent-deep pointer-coarse:min-h-11">
                  <Mail className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Clock className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.hours}
              </li>
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                <span>
                  {site.hq.line1}, {site.hq.line2}
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
