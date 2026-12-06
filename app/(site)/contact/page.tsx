import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/SimpleForms";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { offices, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Buildwell | Construction Company Offices in Pune and Across India",
  description: "Contact Buildwell's Pune head office or our offices in Mumbai, Bengaluru, Hyderabad and Ahmedabad.",
};

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Office hours", value: site.hours },
    { icon: MapPin, label: "Head office", value: `${site.hq.line1}, ${site.hq.line2}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the people who build."
        intro="Calls and emails reach our project team directly. For a new project, a free site visit is the fastest way to a real answer."
        crumbs={[{ label: "Contact" }]}
      >
        <ButtonLink href="/book-a-visit">Book a site visit</ButtonLink>
      </PageHero>

      <section className="container-bw py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {details.map((d) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft">
                      <d.icon className="h-5 w-5 text-accent-deep" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{d.label}</span>
                      <span className="block font-semibold break-all sm:break-normal">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a href={d.href} className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 transition-colors hover:bg-sand">
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="overflow-hidden rounded-[var(--radius-card)] bg-sand">
              <iframe
                title="Map showing the Baner area of Pune"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.hq.mapQuery)}&output=embed`}
                className="h-80 w-full grayscale-[0.6]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="container-bw pb-20 sm:pb-28" aria-labelledby="offices-heading">
        <h2 id="offices-heading" className="text-3xl font-bold sm:text-4xl">
          Our offices
        </h2>
        <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {offices.map((o) => (
            <RevealItem key={o.city} className="rounded-[var(--radius-card)] bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-accent-deep uppercase">{o.role}</p>
              <p className="mt-4 font-display text-2xl font-bold">{o.city}</p>
              <p className="text-muted">{o.area}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
