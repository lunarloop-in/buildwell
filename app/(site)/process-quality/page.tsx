import type { Metadata } from "next";
import Image from "next/image";
import { Check, HardHat, Leaf, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { SectionHeading } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { processSteps, qualityChecks, safetyPractices } from "@/content/company";

export const metadata: Metadata = {
  title: "Process, Quality & Execution | Griha Design & Construction",
  description:
    "Our eight-step process from onsite consultation, soil testing and 3D visualization to structural drawings, interiors and construction execution in Assam, Arunachal Pradesh and Nagaland.",
};

const green = [
  { value: "Soil test", label: "Geotechnical testing before foundation design" },
  { value: "3D views", label: "Exterior elevations & virtual walkthroughs first" },
  { value: "End-to-end", label: "Design, interiors and execution under one studio" },
];

export default function ProcessQualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Process & Quality"
        title="From soil testing and 3D views to handover."
        intro="Every Griha Design & Construction project moves clearly through layouts, pre-construction engineering, 3D visualization and supervised execution."
        image="/images/site-rebar.jpg"
        imageAlt="Close-up of reinforcement steel tied before a concrete pour"
        crumbs={[{ label: "Process & Quality" }]}
      />

      {/* PROCESS TIMELINE */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="Our process"
          title={<span id="process-heading">Eight steps from first call to final handover.</span>}
          intro="Each step has an owner on our side, a deliverable for you, and a date in the programme."
        />
        <ol className="relative mt-14 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[1.65rem] before:w-px before:bg-line sm:before:left-[2.15rem]">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal y={20} className="flex gap-5 sm:gap-8">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink font-display font-bold text-white ring-8 ring-canvas sm:h-[4.3rem] sm:w-[4.3rem] sm:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-[var(--radius-card)] bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-muted">{step.text}</p>
                  </div>
                  <span className="mt-4 inline-flex shrink-0 rounded-full bg-accent-soft px-4 py-1.5 text-sm font-semibold text-ink sm:mt-0">
                    {step.duration}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* QUALITY */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="quality-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-2 lg:gap-16">
          <WipeIn className="relative min-h-[24rem] overflow-hidden rounded-[var(--radius-panel)]">
            <Image src="/images/team-planning.jpg" alt="Quality engineers checking a plan on site" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </WipeIn>
          <div>
            <SectionHeading
              eyebrow="Quality"
              title={<span id="quality-heading">Checked before it is covered.</span>}
              intro="A written quality plan for every project, run by a QA team that reports separately from the site team."
            />
            <RevealGroup className="mt-10 space-y-3">
              {qualityChecks.map((q) => (
                <RevealItem key={q} className="flex items-start gap-4 rounded-2xl bg-canvas p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{q}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="safety-heading">
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink p-8 text-white sm:p-12 lg:p-16">
          <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <ShieldCheck className="h-12 w-12 text-accent" aria-hidden="true" />
              <h2 id="safety-heading" className="mt-6 text-[2rem] leading-[1.08] font-bold sm:text-5xl">
                Everyone goes home safe.
              </h2>
              <p className="mt-5 text-lg text-white/70">
                Safety is planned into the programme, not added on top of it. Our EHS team has the authority to stop any
                activity on any site.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/5 p-5">
                  <p className="font-display text-4xl font-extrabold">
                    1:<span className="text-accent">50</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">Safety officers to workers, minimum</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-5">
                  <p className="font-display text-4xl font-extrabold">
                    12<span className="text-accent">M+</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">Safe man-hours across live sites</p>
                </div>
              </div>
            </div>
            <RevealGroup className="grid gap-3 sm:grid-cols-2">
              {safetyPractices.map((s) => (
                <RevealItem key={s} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <HardHat className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-white/85">{s}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY + WARRANTY */}
      <section className="container-bw pb-20 sm:pb-28">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="rounded-[var(--radius-panel)] bg-white p-8 sm:p-12">
            <Leaf className="h-10 w-10 text-accent-deep" aria-hidden="true" />
            <h2 className="mt-6 text-3xl font-bold sm:text-4xl">Sustainability</h2>
            <p className="mt-4 text-muted">
              We support owners pursuing green-building ratings with documentation, low-carbon materials and site
              practices that cut waste and water use.
            </p>
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {green.map((g) => (
                <div key={g.label} className="flex flex-col rounded-2xl bg-canvas p-4">
                  <dt className="order-2 mt-1 text-xs text-muted">{g.label}</dt>
                  <dd className="font-display text-2xl font-extrabold">{g.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[var(--radius-panel)] bg-accent p-8 sm:p-12">
            <p className="font-display text-7xl font-extrabold sm:text-8xl">24</p>
            <p className="font-display text-xl font-bold">months of defect liability, at most</p>
            <h2 className="mt-8 text-3xl font-bold sm:text-4xl">Warranty and support</h2>
            <p className="mt-4 text-ink/80">
              Every handover includes as-built drawings, O&amp;M manuals, equipment warranties and a named contact. Issues
              reported during the defect-liability period get a site response within 48 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-bw" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Common questions</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
