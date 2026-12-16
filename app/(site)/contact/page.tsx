import type { Metadata } from "next";
import { Car, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/SimpleForms";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { offices, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Griha Design & Construction | Chowkidingee, Dibrugarh",
  description:
    "Visit Griha Design & Construction at ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam 786001 or call/WhatsApp +91 94355 92093 for residential & commercial projects across Assam, Arunachal Pradesh and Nagaland.",
};

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Phone / WhatsApp", value: site.phone, href: site.phoneHref },
    { icon: MessageCircle, label: "WhatsApp chat", value: "Message +91 94355 92093", href: site.whatsappHref, external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Studio hours", value: site.hours },
    { icon: MapPin, label: "Address", value: `${site.hq.line1}, ${site.hq.line2} (${site.hq.altPinNote})` },
    { icon: Car, label: "Consultations & parking", value: `${site.parking} · Walk-in or phone/WhatsApp scheduled (no online booking portal)` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Visit our studio or call us directly."
        intro="We offer onsite consultations via walk-in or scheduled directly over phone/WhatsApp (no online booking portal). Free parking is available at our Chowkidingee studio."
        crumbs={[{ label: "Contact Us" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.phoneHref}>Call {site.phone}</ButtonLink>
          <ButtonLink href="/book-a-visit" variant="outline">
            Request a callback
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-bw py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <ul className="grid gap-3">
              {details.map((d) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft">
                      <d.icon className="h-5 w-5 text-accent-deep" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{d.label}</span>
                      <span className="block font-semibold break-words">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a
                        href={d.href}
                        target={d.external ? "_blank" : undefined}
                        rel={d.external ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 transition-colors hover:bg-sand"
                      >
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
                title="Map showing ASTC Bus Stand, Chowkidingee, Dibrugarh"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.hq.mapQuery)}&output=embed`}
                className="h-80 w-full grayscale-[0.5]"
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
          Studio &amp; regional coverage
        </h2>
        <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
