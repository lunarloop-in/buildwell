import type { Metadata } from "next";
import { BadgeCheck, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/SimpleForms";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Griha Design & Construction at Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam - 786003. Phone: 9435592093, Email: grihadesign786@gmail.com.",
};

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Phone / Mobile", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: site.emailHref },
    { icon: MapPin, label: "Official Address", value: site.hq.address },
    { icon: BadgeCheck, label: "Udyam Registration Number", value: site.udyam },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact our Dibrugarh studio."
        intro="Reach us by phone or email, visit our Chowkidingee office, or send an enquiry below."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={site.phoneHref} className="w-full justify-between sm:w-auto">
            Call {site.phone}
          </ButtonLink>
          <ButtonLink href={site.emailHref} variant="outline" className="w-full justify-between sm:w-auto">
            Send an email
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-bw pt-5 pb-12 sm:pt-6 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <ul className="grid gap-3">
              {details.map((d) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
                      <d.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{d.label}</span>
                      <span className="block font-semibold break-words text-ink">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5 transition-colors hover:border-accent/50 hover:bg-accent-soft/40"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="rounded-3xl border border-line bg-white p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-ink">Social Channels</h2>
                  <p className="mt-1 text-sm text-muted">
                    Official social profile links for Instagram, Facebook and LinkedIn will be updated here once confirmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative h-72 overflow-hidden rounded-[var(--radius-card)] border border-line bg-sand">
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-xs font-medium text-muted">
                Map: {site.hq.address}
              </div>
              <iframe
                title="Map showing Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam - 786003"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.hq.mapQuery)}&output=embed`}
                className="relative z-10 h-full w-full grayscale-[0.35]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
