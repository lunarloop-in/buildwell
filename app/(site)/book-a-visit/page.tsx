import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Car, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BookingFromParams, BookingTabs } from "@/components/forms/BookingForms";
import { Eyebrow } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Onsite Consultation & Estimate Enquiry",
  description:
    "Visit Griha Design & Construction at Chowkidingee, Dibrugarh (free parking available), call/WhatsApp +91 94355 92093, or leave your project brief for a callback.",
};

const steps = [
  { title: "Walk in or call / WhatsApp", text: "No automated booking portal—reach us directly at +91 94355 92093 or visit ASTC Bus Stand, Chowkidingee." },
  { title: "Site, soil & layout brief", text: "Discuss plot dimensions, soil testing, municipal permission drawings and budget." },
  { title: "3D views & cost estimate", text: "Review 3D exterior elevations, virtual walkthrough options and an itemised estimate." },
];

export default function BookAVisitPage() {
  return (
    <section className="container-bw pt-24 pb-14 sm:pt-32 sm:pb-28">
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div>
          <div className="animate-rise mb-8 sm:mb-10">
            <Eyebrow>Walk-in or phone / WhatsApp</Eyebrow>
            <h1 className="mt-4 text-[2.1rem] leading-[1.04] font-extrabold sm:mt-6 sm:text-6xl">
              Visit us or request a callback.
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted sm:mt-5 sm:text-lg">
              We offer onsite consultations via walk-in at Chowkidingee (free parking available) or scheduled directly
              over phone and WhatsApp—no online booking portal needed. Share your brief below if you would like us to
              call you back.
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
              <h2 className="text-2xl font-bold">How consultations work</h2>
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
            <h2 className="text-xl font-bold">Direct contact &amp; studio hours</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold hover:text-accent-deep pointer-coarse:min-h-11">
                  <Phone className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-semibold hover:text-accent-deep pointer-coarse:min-h-11"
                >
                  <MessageCircle className="h-4 w-4 text-accent-deep" aria-hidden="true" /> WhatsApp +91 94355 92093
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-semibold hover:text-accent-deep pointer-coarse:min-h-11">
                  <Mail className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" /> {site.hours}
              </li>
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                <span>
                  {site.hq.line1}, {site.hq.line2}
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                <span>{site.parking}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
