import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { commitments, leadership, timeline, values } from "@/content/company";
import { site, yearsInBusiness } from "@/content/site";

export const metadata: Metadata = {
  title: "About Buildwell | Construction Company in Pune Since 2001",
  description: `${yearsInBusiness} years of commercial, industrial and residential construction across five Indian cities. Meet the team behind Buildwell.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Buildwell"
        title={
          <>
            {yearsInBusiness} years of
            <br />
            keeping our word.
          </>
        }
        intro={`Founded in Pune in ${site.founded}, Buildwell has grown from one site and eighteen people into a 700-strong contractor trusted with offices, factories and homes across five cities.`}
        image="/images/team-hardhats.jpg"
        imageAlt="Site engineers in hard hats reviewing the day's work"
        crumbs={[{ label: "About" }]}
      />

      {/* MISSION */}
      <section className="container-bw py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent-deep uppercase">Our mission</p>
            <p className="mt-6 font-display text-3xl leading-tight font-bold sm:text-4xl">
              To make construction predictable for the people who pay for it.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Most building owners have a story about a project that ran late or over budget. Usually the cause was
              not bad luck. It was an unclear scope, a programme nobody updated, or costs that surfaced only at the end.
            </p>
            <p>
              Buildwell was set up to work differently. We write every assumption down before we price a job. We share
              the same programme, photos and cost reports with our clients that our own managers use. And we put a
              single project director in charge, from the first site visit to the final handover.
            </p>
            <p className="text-ink">That is how {"we've"} delivered over 200 projects, most of them on or before the contract date.</p>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* TIMELINE */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="timeline-heading">
        <SectionHeading
          eyebrow="Our journey"
          title={<span id="timeline-heading">From one site to five cities.</span>}
        />
        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((t, i) => (
            <Reveal
              key={t.year}
              delay={(i % 3) * 0.08}
              className="group relative rounded-[var(--radius-card)] bg-white p-7 transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              <div>
                <p className="font-display text-5xl font-extrabold text-line transition-colors duration-300 group-hover:text-accent">
                  {t.year}
                </p>
                <h3 className="mt-6 text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted transition-colors group-hover:text-white/70">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="values-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="What we value"
              title={<span id="values-heading">Four rules every Buildwell site works by.</span>}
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
              <Image src="/images/site-workers.jpg" alt="Workers on an active construction site" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
            <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/team-blueprint.jpg" alt="Engineers studying a blueprint" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </WipeIn>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="leadership-heading">
        <SectionHeading
          eyebrow="Leadership"
          title={<span id="leadership-heading">The people accountable for every site.</span>}
          intro="Our leadership team has more than a century of combined site experience. Each of them still walks live projects every month."
        />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((p) => (
            <RevealItem key={p.name} className="group flex flex-col rounded-[var(--radius-card)] bg-white p-7">
              <div className="blueprint-grid-dark relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-sand">
                <span className="font-display text-6xl font-extrabold text-ink transition-transform duration-500 group-hover:scale-110">
                  {p.initials}
                </span>
                <span className="absolute right-4 bottom-4 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{p.name}</h3>
              <p className="text-sm font-medium text-accent-deep">{p.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* COMMITMENTS */}
      <section className="container-bw" aria-labelledby="commitments-heading">
        <div className="rounded-[var(--radius-panel)] bg-ink p-8 text-white sm:p-12 lg:p-16">
          <SectionHeading
            tone="light"
            eyebrow="Our commitments"
            title={<span id="commitments-heading">Promises we put in writing.</span>}
            action={<ButtonLink href="/process-quality">How we deliver them</ButtonLink>}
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

      <CtaBand title="Want to meet the team?" text="Visit our Pune head office, or book a site visit and we will bring the right engineers to you." />
    </>
  );
}
