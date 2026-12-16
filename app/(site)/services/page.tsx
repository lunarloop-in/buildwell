import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { processSteps, services } from "@/content/company";
import { sectors } from "@/content/sectors";

export const metadata: Metadata = {
  title: "Services | Architecture, 3D Visualization, Interiors & Construction",
  description:
    "Architectural layouts, structural & municipal permission drawings, cost estimation, soil testing, 3D exterior elevations, virtual walkthroughs, interiors and construction in Dibrugarh across Assam, Arunachal Pradesh and Nagaland.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Architecture, 3D design and turnkey execution."
        intro="From soil testing, layouts and municipal permission drawings to 3D walkthroughs, interiors and complete construction across Assam, Arunachal Pradesh and Nagaland."
        image="/images/site-frame.jpg"
        imageAlt="Steel and concrete frame of a building under construction"
        crumbs={[{ label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Visit or call studio</ButtonLink>
          <ButtonLink href="/estimator" variant="outline">
            Cost estimator
          </ButtonLink>
        </div>
      </PageHero>

      {/* SECTORS */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="sectors-heading">
        <SectionHeading eyebrow="Project areas" title={<span id="sectors-heading">Residential, commercial and 3D interior execution.</span>} />
        <div className="mt-12 space-y-4">
          {sectors.map((s, i) => (
            <RevealGroup key={s.slug}>
              <RevealItem>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid overflow-hidden rounded-[var(--radius-card)] bg-white transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(21,24,28,0.45)] md:grid-cols-[1fr_1.3fr]"
                >
                  <div className={`relative min-h-64 overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
                    <div>
                      <div className="flex items-start justify-between gap-6">
                        <h3 className="text-3xl font-bold sm:text-4xl">{s.title}</h3>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-canvas transition-colors duration-300 group-hover:bg-accent">
                          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-3 max-w-lg text-muted">{s.short}</p>
                    </div>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {s.builds.map((b) => (
                        <li key={b} className="flex items-center gap-2.5 text-sm font-medium">
                          <Check className="h-4 w-4 text-accent-deep" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RevealItem>
            </RevealGroup>
          ))}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="capabilities-heading">
        <div className="container-bw">
          <SectionHeading
            eyebrow="Capabilities"
            title={<span id="capabilities-heading">Eight core capabilities under one roof.</span>}
            intro="Engage us end-to-end from concept to completion, or for individual architectural, pre-construction, 3D or interior services."
          />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <RevealItem
                key={s.title}
                className="group rounded-[var(--radius-card)] border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-canvas"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* PROCESS SNIPPET */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="How it starts"
          title={<span id="process-heading">From first consultation to 3D clarity.</span>}
          action={<ButtonLink href="/process-quality" variant="dark">See the full process</ButtonLink>}
        />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-3">
          {processSteps.slice(0, 3).map((step, i) => (
            <RevealItem key={step.title} className="rounded-[var(--radius-card)] bg-white p-8">
              <span className="font-display text-6xl font-extrabold text-accent-deep">{i + 1}</span>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
              <p className="mt-6 inline-flex rounded-full bg-canvas px-3 py-1 text-xs font-semibold">{step.duration}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-bw" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Questions clients ask first.</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
