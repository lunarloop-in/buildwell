import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { commitments, disciplines, values } from "@/content/company";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Griha Design & Construction | Dibrugarh, Assam",
  description:
    "Griha Design & Construction is a full-service architecture, interior design and construction firm in Chowkidingee, Dibrugarh serving Assam, Arunachal Pradesh and Nagaland.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Concept to construction,
            <br />
            under one roof.
          </>
        }
        intro="Based at ASTC Bus Stand, Chowkidingee in Dibrugarh, Assam, Griha Design & Construction handles residential and commercial projects across Assam, Arunachal Pradesh and Nagaland."
        image="/images/team-hardhats.jpg"
        imageAlt="Architectural and site execution review"
        crumbs={[{ label: "About Us" }]}
      />

      {/* OVERVIEW */}
      <section className="container-bw py-14 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent-deep uppercase">Our practice</p>
            <p className="mt-6 font-display text-3xl leading-tight font-bold sm:text-4xl">
              Seamless residential and commercial delivery from first layout to finished interior.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Homeowners and commercial clients often struggle when architectural design, 3D visualization, soil testing,
              municipal approvals and construction execution are split across separate vendors. Gaps in drawings or site
              communication quickly turn into delays and cost overruns.
            </p>
            <p>
              Griha Design &amp; Construction brings all four disciplines together in one accessible Dibrugarh studio.
              We prepare architectural layouts, structural drawings and municipal permission drawings; run pre-construction
              cost estimation and soil testing; preview 3D exterior elevations and virtual walkthroughs; and execute
              interiors and construction end-to-end.
            </p>
            <p className="text-ink">
              Rated 4.6 stars on Google across 11 reviews, with clients highlighting reliable execution across the region.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* FOUR CORE DISCIPLINES */}
      <section className="container-bw py-14 sm:py-28" aria-labelledby="disciplines-heading">
        <SectionHeading
          eyebrow="Four disciplines"
          title={<span id="disciplines-heading">Everything your project needs from start to finish.</span>}
        />
        <div className="relative mt-14 grid gap-4 sm:grid-cols-2">
          {disciplines.map((d, i) => (
            <Reveal
              key={d.title}
              delay={(i % 2) * 0.08}
              className="group relative rounded-[var(--radius-card)] bg-white p-8 transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              <div>
                <p className="font-display text-5xl font-extrabold text-line transition-colors duration-300 group-hover:text-accent">
                  {d.number}
                </p>
                <h3 className="mt-6 text-2xl font-bold">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted transition-colors group-hover:text-white/70">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white py-14 sm:py-28" aria-labelledby="values-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="How we work"
              title={<span id="values-heading">Four principles guiding every project.</span>}
            />
            <RevealGroup className="mt-10 divide-y divide-line border-y border-line">
              {values.map((v, i) => (
                <RevealItem key={v.title} className="flex gap-6 py-6">
                  <span className="font-display text-sm font-bold text-accent-deep">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{v.title}</h3>
                    <p className="mt-1.5 text-muted">{v.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <WipeIn className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/team-review.jpg" alt="Project team reviewing drawings together" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </WipeIn>
            <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/site-workers.jpg" alt="Site execution team at work" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
            <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/team-blueprint.jpg" alt="Reviewing architectural and structural plans" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
          </div>
        </div>
      </section>

      {/* ENTITY & VISITING NOTE */}
      <section className="container-bw py-14 sm:py-28" aria-labelledby="studio-note-heading">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Visiting &amp; consultations</p>
            <h2 id="studio-note-heading" className="mt-4 text-2xl font-bold sm:text-3xl">
              Walk into our Chowkidingee studio.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              We offer onsite consultations—either as a walk-in or scheduled via phone or WhatsApp at{" "}
              <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
                {site.phone}
              </a>
              —with free parking available on site. We do not use an automated online booking portal.
            </p>
            <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted">Address</dt>
                <dd className="font-medium sm:text-right">{site.hq.line1}, {site.hq.line2}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted">Hours</dt>
                <dd className="font-medium sm:text-right">{site.hoursShort}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted">Parking</dt>
                <dd className="font-medium sm:text-right">Free parking available</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Entity clarification</p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Independent Dibrugarh firm.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{site.entityNote}</p>
            <p className="mt-4 text-sm text-muted">
              Directory note: {site.hq.altPinNote}. Reach us directly on{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="container-bw" aria-labelledby="commitments-heading">
        <div className="rounded-[var(--radius-panel)] bg-ink p-8 text-white sm:p-12 lg:p-16">
          <SectionHeading
            tone="light"
            eyebrow="Our commitments"
            title={<span id="commitments-heading">What you can rely on with Griha.</span>}
            action={<ButtonLink href="/process-quality">How we work</ButtonLink>}
          />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c) => (
              <RevealItem key={c.title} className="rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-6">
                <Icon name={c.icon} className="h-8 w-8 text-accent" />
                <h3 className="mt-6 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{c.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="container-bw pt-14 sm:pt-28" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Questions clients ask first.</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand
        title="Want to discuss your plot or interiors?"
        text="Visit us near ASTC Bus Stand, Chowkidingee, Dibrugarh (free parking available) or message us on WhatsApp at +91 94355 92093."
      />
    </>
  );
}
