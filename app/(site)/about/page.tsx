import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { nicActivities, practicePrinciples } from "@/content/company";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Griha Design & Construction in Dibrugarh, Assam: established 23 March 2025, design-led practice and registered Udyam enterprise (UDYAM-AS-10-0056195).",
};

const registrationRows = [
  { label: "Enterprise Name", value: site.registration.enterpriseName },
  { label: "Udyam Registration Number", value: site.registration.udyamNumber },
  {
    label: "Enterprise Type",
    value: `${site.registration.enterpriseCategory} (Classification Year: ${site.registration.classificationYear}; Classification Date: ${site.registration.classificationDate})`,
  },
  { label: "Major Activity", value: site.registration.majorActivity },
  { label: "Date of Incorporation / Commencement", value: site.registration.commencementDate },
  { label: "Date of Udyam Registration", value: site.registration.udyamRegistrationDate },
  { label: "Social Category", value: site.registration.socialCategory },
  { label: "Official Address", value: site.hq.address },
  { label: "Phone / Mobile", value: site.phone, href: site.phoneHref },
  { label: "Email", value: site.email, href: site.emailHref },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Design-led planning,
            <br />
            executed under one roof.
          </>
        }
        intro="A Dibrugarh-based, design-led architecture, interior design and construction practice."
        image="/images/team-hardhats.jpg"
        imageAlt="Architectural planning and construction review"
      />

      {/* OVERVIEW */}
      <section className="container-bw py-14 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Company Overview</Eyebrow>
            <p className="mt-5 font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">
              Established {site.established} in Dibrugarh, Assam.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              {site.legalName} is a Dibrugarh-based design and construction enterprise established on {site.established}.
              Located at {site.hq.address}, the practice brings architectural and engineering consultancy, interior design,
              building construction and associated finishing activities together under one registered enterprise.
            </p>
            <p>
              Our design-led approach prioritizes functional space planning, structural clarity and practical detailing
              before site execution begins—helping residential and commercial clients bridge design intent and finished
              construction smoothly.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* OFFICIAL REGISTRATION CREDENTIALS */}
      <section className="container-bw py-14 sm:py-24" aria-labelledby="registration-heading">
        <SectionHeading
          eyebrow="Registered Credentials"
          title={<span id="registration-heading">Official Enterprise &amp; Udyam Details</span>}
          intro="Verified registration particulars from our official Udyam Registration Certificate."
        />

        <div className="mt-10 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
          <dl className="divide-y divide-line">
            {registrationRows.map((row) => (
              <div key={row.label} className="grid gap-2 px-6 py-4 sm:grid-cols-[18rem_1fr] sm:items-center sm:px-8 sm:py-5">
                <dt className="text-sm font-semibold text-muted">{row.label}</dt>
                <dd className="font-medium text-ink">
                  {row.href ? (
                    <a href={row.href} className="tap font-semibold text-accent-deep underline underline-offset-4 hover:text-accent">
                      {row.value}
                    </a>
                  ) : row.label === "Udyam Registration Number" ? (
                    <span className="font-display font-bold tracking-wide text-accent-deep">
                      {row.value}
                    </span>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* COLLAPSIBLE NIC ACTIVITIES ACCORDION */}
        <details className="group mt-6 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-bold text-ink transition-colors hover:bg-canvas [&::-webkit-details-marker]:hidden sm:px-8">
            <div>
              <span>Registered NIC Activities (12 Certificate Entries)</span>
              <span className="mt-0.5 block font-sans text-xs font-normal text-muted">
                Click to view all 12 National Industrial Classification entries listed on the Udyam certificate
              </span>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep transition-transform duration-300 group-open:rotate-180 group-open:bg-accent group-open:text-white">
              <ChevronDown className="h-5 w-5" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-line px-5 py-6 sm:px-8">
            <p className="mb-5 rounded-2xl bg-canvas p-4 text-xs leading-relaxed text-muted">
              <strong className="text-ink">Classification note:</strong> The enterprise&apos;s overall major activity
              is classified as &ldquo;Services&rdquo;. Individual NIC rows retain their certificate-printed Activity
              labels—some construction and finishing rows are marked &ldquo;Manufacturing&rdquo; on the certificate.
            </p>

            {/* Mobile stacked cards (prevents clipped words & hidden columns on 375px screens) */}
            <ul className="space-y-3 md:hidden">
              {nicActivities.map((row) => (
                <li key={row.nic5} className="rounded-2xl border border-line bg-canvas/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums text-xs font-semibold text-accent-deep">
                      NIC {row.nic2} · {row.nic4} · {row.nic5}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                      {row.activity}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-ink">{row.description}</p>
                </li>
              ))}
            </ul>

            {/* Tablet & desktop full table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/20 text-xs tracking-[0.08em] text-muted uppercase">
                    <th className="py-3 pr-4 font-semibold whitespace-nowrap">NIC 2</th>
                    <th className="py-3 pr-4 font-semibold whitespace-nowrap">NIC 4</th>
                    <th className="py-3 pr-4 font-semibold whitespace-nowrap">NIC 5</th>
                    <th className="py-3 pr-4 font-semibold">Registered Activity</th>
                    <th className="py-3 font-semibold whitespace-nowrap">Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {nicActivities.map((row) => (
                    <tr key={row.nic5}>
                      <td className="py-3 pr-4 tabular-nums text-xs whitespace-nowrap text-muted">{row.nic2}</td>
                      <td className="py-3 pr-4 tabular-nums text-xs whitespace-nowrap text-muted">{row.nic4}</td>
                      <td className="py-3 pr-4 tabular-nums text-xs font-semibold whitespace-nowrap text-accent-deep">{row.nic5}</td>
                      <td className="py-3 pr-4 font-medium text-ink">{row.description}</td>
                      <td className="py-3 text-xs font-medium whitespace-nowrap text-ink-soft">{row.activity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </section>

      {/* PRACTICE PRINCIPLES + IMAGES */}
      <section className="bg-white py-14 sm:py-24" aria-labelledby="principles-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title={<span id="principles-heading">Four principles guiding our practice.</span>}
            />
            <RevealGroup className="mt-10 divide-y divide-line border-y border-line">
              {practicePrinciples.map((v, i) => (
                <RevealItem key={v.title} className="flex gap-5 py-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                    <Icon name={v.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-accent-deep uppercase">0{i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold text-ink">{v.title}</h3>
                    <p className="mt-1.5 text-muted">{v.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="mt-8">
              <ButtonLink href="/services" variant="dark">
                Explore our 7 service areas
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <WipeIn className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/team-review.jpg" alt="Architectural plan review" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </WipeIn>
            <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/site-workers.jpg" alt="Construction work on site" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
            <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/team-blueprint.jpg" alt="Drawing coordination" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
          </div>
        </div>
      </section>

      <section className="container-bw pt-14 sm:pt-24" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Common questions</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
