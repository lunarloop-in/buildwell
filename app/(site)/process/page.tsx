import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { processSteps, qualityFocus } from "@/content/company";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Our four-stage workflow at Griha Design & Construction in Dibrugarh, Assam: Consultancy & Architecture, Interior & Design Planning, Building Construction / Civil Works, and Completion & Finishing.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="From planning to finishing."
        intro="A clear, design-led workflow from architectural planning through construction and finishing."
        image="/images/site-rebar.jpg"
        imageAlt="Construction reinforcement and site works"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Discuss your project</ButtonLink>
          <ButtonLink href="/services" variant="outline">
            Explore 7 services
          </ButtonLink>
        </div>
      </PageHero>

      {/* PROCESS TIMELINE */}
      <section className="container-bw py-16 sm:py-24" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="Four-Stage Workflow"
          title={<span id="process-heading">Consultancy, design, construction and finishing.</span>}
          intro="Each stage builds directly on the previous one so design decisions, technical details and site execution stay aligned."
        />
        <ol className="relative mt-14 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[1.65rem] before:w-px before:bg-line sm:before:left-[2.15rem]">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal y={20} className="flex gap-5 sm:gap-8">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent font-display font-bold text-white ring-8 ring-canvas sm:h-[4.3rem] sm:w-[4.3rem] sm:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-muted">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* EXECUTION FOCUS */}
      <section className="bg-white py-16 sm:py-24" aria-labelledby="quality-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-2 lg:gap-16">
          <WipeIn className="relative min-h-[22rem] overflow-hidden rounded-[var(--radius-panel)]">
            <Image src="/images/team-planning.jpg" alt="Site and plan coordination" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </WipeIn>
          <div>
            <SectionHeading
              eyebrow="Execution Coordination"
              title={<span id="quality-heading">Design intent carried through to site finishing.</span>}
              intro="Because architectural consultancy, interior design, construction and finishing sit within one practice, drawings and execution stay coordinated."
            />
            <RevealGroup className="mt-10 space-y-3">
              {qualityFocus.map((q) => (
                <RevealItem key={q} className="flex items-start gap-4 rounded-2xl border border-line bg-canvas p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-ink">{q}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="container-bw pt-16 sm:pt-24" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Common questions</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
