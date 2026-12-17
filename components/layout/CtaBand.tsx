import { Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

/** The closing call to action shared across pages. */
export function CtaBand({
  title = "Planning a residential or commercial project?",
  text = "Speak with our Dibrugarh practice about architectural planning, interior design, construction or finishing.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="no-print container-bw py-16 sm:py-24" aria-labelledby="cta-heading">
      <Reveal>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
          <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14 lg:px-16 lg:py-20">
            <div>
              <Eyebrow tone="light">Start your project</Eyebrow>
              <h2
                id="cta-heading"
                className="mt-4 text-[2rem] leading-[1.08] font-bold sm:text-4xl lg:text-[2.9rem]"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{text}</p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/contact" size="lg" className="justify-between sm:justify-start">
                  Contact Griha
                </ButtonLink>
                <ButtonLink href="/services" variant="light" size="lg" className="justify-between sm:justify-start">
                  View services
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xs sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">Direct Reach</p>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={site.phoneHref}
                    className="group flex items-center gap-3.5 text-white/90 transition-colors hover:text-white"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs text-white/55">Phone</span>
                      <span className="font-display text-base font-bold">{site.phone}</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={site.emailHref}
                    className="group flex items-center gap-3.5 text-white/90 transition-colors hover:text-white"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs text-white/55">Email</span>
                      <span className="block truncate font-medium">{site.email}</span>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-3.5 pt-1 text-white/80">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/8 text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-white/55">Office</span>
                    <span className="block leading-relaxed text-white/80">{site.hq.address}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
