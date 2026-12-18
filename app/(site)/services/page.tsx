import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { processSteps, services } from "@/content/company";
import { sectors } from "@/content/sectors";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Seven core service areas of Griha Design & Construction in Dibrugarh, Assam: Architecture & Consultancy, Interior Design, Building Construction, Alteration & Maintenance, Civil Engineering, Completion & Finishing, and Doors, Windows & Fitted Elements.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design & build services."
        intro="Architectural consultancy, interior design, building construction, civil works and finishing under one enterprise."
        image="/images/site-frame.jpg"
        imageAlt="Building structure and construction works"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Enquire about a service</ButtonLink>
          <ButtonLink href="/process" variant="outline">
            See our process
          </ButtonLink>
        </div>
      </PageHero>

      {/* 7 CORE SERVICE AREAS */}
      <section className="container-bw py-16 sm:py-24" aria-labelledby="core-services-heading">
        <SectionHeading
          eyebrow="What We Do"
          title={<span id="core-services-heading">Seven core areas of practice.</span>}
          intro="Engage Griha Design & Construction end-to-end or for dedicated architectural, interior, construction, alteration or finishing work."
        />

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((s, idx) => (
            <RevealItem
              key={s.id}
              id={s.id}
              className={`group scroll-mt-28 flex flex-col justify-between rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:border-ink/25 hover:shadow-[0_20px_50px_-30px_rgba(38,38,38,0.2)] sm:p-10 ${idx === services.length - 1 && services.length % 2 === 1 ? "md:col-span-2" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <span className="font-display text-sm font-bold tracking-[0.14em] text-accent">
                    {s.number}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent-deep transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{s.summary}</p>

                <ul
                  className={`mt-6 border-t border-line/70 pt-5 text-sm text-ink-soft ${idx === services.length - 1 && services.length % 2 === 1 ? "grid gap-3 md:grid-cols-3" : "space-y-2"}`}
                >
                  {s.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent-deep"
                >
                  Discuss this scope
                  <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* PROJECT SECTORS */}
      <section className="bg-white py-16 sm:py-24" aria-labelledby="sectors-heading">
        <div className="container-bw">
          <SectionHeading
            eyebrow="Project Types"
            title={<span id="sectors-heading">Residential, commercial &amp; interior execution.</span>}
          />
          <div className="mt-12 space-y-5">
            {sectors.map((s, i) => (
              <RevealGroup key={s.slug}>
                <RevealItem>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group grid overflow-hidden rounded-3xl border border-line bg-canvas transition-all duration-500 hover:border-ink/25 hover:bg-white md:grid-cols-[1fr_1.3fr]"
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
                          <h3 className="text-3xl font-bold text-ink sm:text-4xl">{s.title}</h3>
                          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-3 max-w-lg text-muted">{s.short}</p>
                      </div>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {s.builds.map((b) => (
                          <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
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
        </div>
      </section>

      {/* PROCESS OVERVIEW */}
      <section className="container-bw py-16 sm:py-24" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="Workflow"
          title={<span id="process-heading">Four stages from consultancy to completion.</span>}
          action={<ButtonLink href="/process" variant="dark">See full process</ButtonLink>}
        />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <RevealItem key={step.title} className="rounded-3xl border border-line bg-white p-7">
              <span className="font-display text-3xl font-extrabold text-accent">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-bw" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Common questions</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
