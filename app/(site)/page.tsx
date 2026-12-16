import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, ChevronRight } from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Counter } from "@/components/motion/Counter";
import { StatsBand } from "@/components/sections/StatsBand";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/layout/CtaBand";
import { ProcessStepsGrid } from "@/components/sections/ProcessStepsGrid";
import { sectors } from "@/content/sectors";
import { featuredProjects } from "@/content/projects";
import { commitments, processSteps, reasons } from "@/content/company";
import { site } from "@/content/site";
import { estimate, formatRupees } from "@/lib/estimator";

const heroFacts: { value: number; decimals?: number; suffix: string; label: string }[] = [
  { value: 4.6, decimals: 1, suffix: "★", label: "Google rating (11 reviews)" },
  { value: 3, suffix: "", label: "States served (NE India)" },
  { value: 7, suffix: " days", label: "Open weekly · Free parking" },
];

const sample = estimate({ sector: "residential", areaSqft: 2500, spec: "premium", city: "Dibrugarh" });

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.hq.line1,
      addressLocality: "Dibrugarh",
      addressRegion: "Assam",
      postalCode: "786001",
      addressCountry: "IN",
    },
    areaServed: ["Assam", "Arunachal Pradesh", "Nagaland"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO: full-width panoramic bridge & crane photography with bright morning mist behind the right-column typography. */}
      <section className="relative isolate flex flex-col overflow-hidden bg-white pt-[76px] lg:block">
        {/* Background image (stacks below headline on mobile, full-bleed backdrop on desktop). */}
        <div
          className="relative order-2 mt-1 h-[250px] w-full overflow-hidden sm:h-[380px] lg:absolute lg:inset-0 lg:mt-[76px] lg:h-auto"
          aria-hidden="true"
        >
          <Image
            src="/images/hero-bridge.jpg"
            alt=""
            fill
            preload
            quality={92}
            sizes="100vw"
            className="animate-slow-zoom object-cover object-[22%_center] lg:object-left"
          />
          {/* Soft mist scrim for crisp text legibility on the right half and smooth top edge on mobile. */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white via-transparent to-transparent lg:hidden" />
          <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-linear-to-r lg:from-transparent lg:from-35% lg:via-white/75 lg:via-54% lg:to-white/95" />
        </div>

        <div className="container-bw relative z-10 order-1">
          <div className="grid lg:min-h-[min(calc(100dvh-76px),780px)] lg:grid-cols-2 lg:items-center">
            <div className="animate-rise py-8 sm:py-12 lg:col-start-2 lg:py-16 lg:pl-10 xl:pl-14">
              <h1 className="text-[clamp(2.15rem,1.45rem+3.2vw,3.95rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-ink">
                Architecture, interiors and <span className="text-accent-deep">reliable</span> execution.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-xl">
                Based in Dibrugarh, Assam—handling residential and commercial projects across Assam, Arunachal Pradesh
                and Nagaland from initial concept to final construction.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  href="/book-a-visit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-accent-hover sm:w-auto"
                >
                  Schedule consultation
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent-deep/40 bg-white px-6 py-3.5 font-semibold text-accent-deep transition-colors hover:border-accent-deep hover:bg-accent-soft sm:w-auto"
                >
                  View our projects
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Key facts: compact 3-col spacing on narrow phones so numbers never wrap. */}
              <dl className="mt-9 grid max-w-xl grid-cols-3 border-t border-line lg:mt-14">
                {heroFacts.map((f, i) => (
                  <div
                    key={f.label}
                    style={{ animationDelay: `${250 + i * 120}ms` }}
                    className={`animate-rise flex flex-col-reverse justify-end gap-1 pt-5 sm:gap-1.5 sm:pt-6 ${i > 0 ? "border-l border-line pl-3 sm:pl-6" : "pr-2.5 sm:pr-6"} ${i === 1 ? "pr-2.5 sm:pr-6" : ""}`}
                  >
                    <dt className="text-xs leading-snug text-muted sm:text-base">{f.label}</dt>
                    <dd className="font-display text-[1.7rem] leading-none font-extrabold tracking-tight whitespace-nowrap text-ink sm:text-5xl lg:text-[3.25rem]">
                      <Counter value={f.value} decimals={f.decimals} />
                      <span className="text-accent-deep">{f.suffix}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-bw py-14 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 text-[1.9rem] leading-[1.08] font-bold sm:mt-6 sm:text-5xl">
              From initial concept through final execution.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
              Griha Design &amp; Construction is a full-service architecture, interior design and construction firm based
              at Chowkidingee, Dibrugarh. We handle residential and commercial projects across Assam, Arunachal Pradesh
              and Nagaland—combining layouts, structural drawings, soil testing, 3D visualization and turnkey site execution.
            </p>
            <ul className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2">
              {["Architecture & Engineering", "Cost Estimation & Soil Testing", "3D Elevations & Walkthroughs", "Interiors & Execution"].map((s) => (
                <li key={s} className="flex items-center gap-3 font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft">
                    <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 sm:mt-10">
              <ButtonLink href="/about" variant="dark">
                More about Griha
              </ButtonLink>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            <WipeIn className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] sm:col-span-3 sm:aspect-[3/4]">
              <Image src="/images/site-deck-team.jpg" alt="Site team inspecting a concrete deck" fill sizes="(min-width: 1024px) 28vw, 100vw" className="object-cover" />
            </WipeIn>
            <div className="col-span-2 grid grid-cols-2 gap-3 sm:flex sm:flex-col sm:gap-4 sm:pt-12">
              <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
                <Image src="/images/team-drafting.jpg" alt="Architect marking up structural drawings" fill sizes="(min-width: 1024px) 18vw, 50vw" className="object-cover" />
              </WipeIn>
              <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-4 text-white sm:p-5">
                <p className="font-display text-3xl font-extrabold sm:text-4xl">
                  4.6<span className="text-accent">★</span>
                </p>
                <p className="mt-2 text-xs leading-snug text-white/70 sm:mt-1 sm:text-sm sm:text-white/65">
                  Google rating across 11 reviews, noting reliable execution
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="container-bw pb-14 sm:pb-28" aria-labelledby="sectors-heading">
        <SectionHeading
          eyebrow="What we do"
          title={<span id="sectors-heading">Residential, commercial and 3D interiors.</span>}
          intro="From Dibrugarh across Assam, Arunachal Pradesh and Nagaland—one studio for architectural design, 3D visuals and construction."
          action={<ButtonLink href="/services" variant="outline">All services</ButtonLink>}
        />
        <RevealGroup className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
          {sectors.map((s, i) => (
            <RevealItem key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-ink p-6 text-white sm:aspect-[4/5] sm:p-7"
              >
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-transparent" aria-hidden="true" />
                <span className="absolute top-6 left-7 font-display text-sm font-semibold text-white/70">0{i + 1}</span>
                <span className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                </span>
                <div className="relative">
                  <h3 className="text-3xl font-bold">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-white/75">{s.short}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <StatsBand />

      {/* FEATURED PROJECTS */}
      <section className="container-bw py-14 sm:py-28" aria-labelledby="projects-heading">
        <SectionHeading
          eyebrow="Selected work"
          title={<span id="projects-heading">Recent projects, delivered and in progress.</span>}
          action={<ButtonLink href="/projects" variant="dark">View all projects</ButtonLink>}
        />
        <RevealGroup className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* WHY GRIHA */}
      <section className="bg-white py-14 sm:py-28" aria-labelledby="why-heading">
        <div className="container-bw grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="relative min-h-[20rem] overflow-hidden rounded-[var(--radius-panel)] sm:min-h-[26rem] lg:min-h-full">
            <Parallax className="absolute inset-0">
              <div className="relative h-full w-full">
                <Image src="/images/site-rebar-grid.jpg" alt="Engineer walking across a reinforcement grid" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </Parallax>
            <div className="absolute right-4 bottom-4 left-4 rounded-[var(--radius-card)] bg-white/90 p-4 backdrop-blur sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-xs sm:p-5">
              <p className="font-display text-2xl font-extrabold sm:text-3xl">Onsite consultations</p>
              <p className="mt-1 text-xs text-muted sm:text-sm">Walk in at ASTC Bus Stand, Chowkidingee (free parking) or call +91 94355 92093.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Why Griha"
              title={<span id="why-heading">Design, 3D clarity and reliable execution.</span>}
              intro="Avoid handoff gaps between architects, visualizers and contractors. We align layouts, soil testing, 3D views and construction under one studio."
            />
            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <RevealItem key={r.title} className="rounded-[var(--radius-card)] border border-line p-6 transition-colors duration-300 hover:border-ink">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft">
                    <Icon name={r.icon} className="h-6 w-6 text-accent-deep" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-bw py-14 sm:py-28" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="How we work"
          title={<span id="process-heading">From first call to handover, in eight clear steps.</span>}
          action={<ButtonLink href="/process-quality" variant="outline">Process and quality</ButtonLink>}
        />
        <ProcessStepsGrid steps={processSteps} />
      </section>

      {/* ESTIMATOR TEASER */}
      <section className="container-bw pb-14 sm:pb-28">
        <Reveal>
          <div className="grid overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white lg:grid-cols-2">
            <div className="p-6 sm:p-12 lg:p-16">
              <Eyebrow tone="light">Cost estimator</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] leading-[1.08] font-bold sm:mt-6 sm:text-5xl">What will your building cost?</h2>
              <p className="mt-4 max-w-md text-base text-white/70 sm:mt-5 sm:text-lg">
                Choose the project type, size and location. Get an indicative ₹ range and timeline in under a minute,
                then share it directly for a consultation.
              </p>
              <div className="mt-7 sm:mt-9">
                <ButtonLink href="/estimator" size="lg">
                  Try the estimator
                </ButtonLink>
              </div>
            </div>
            <div className="blueprint-grid relative flex items-center p-5 sm:p-12 lg:p-16">
              <div className="w-full rounded-[var(--radius-card)] bg-white p-5 text-ink shadow-2xl sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent">
                    <Calculator className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-semibold">Sample estimate</p>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-2.5 text-xs sm:mt-6 sm:gap-4 sm:text-sm">
                  {[
                    ["Project", "Home, premium"],
                    ["Location", "Dibrugarh, Assam"],
                    ["Built-up area", "2,500 sq ft"],
                    ["Timeline", `About ${sample.months} months`],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-canvas p-3.5 sm:p-4">
                      <dt className="text-muted">{k}</dt>
                      <dd className="mt-1 font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 rounded-2xl bg-accent-soft p-4 sm:mt-4 sm:p-5">
                  <p className="text-xs text-ink-soft sm:text-sm">Indicative cost</p>
                  <p className="font-display text-2xl font-extrabold sm:text-3xl">
                    {formatRupees(sample.totalMin)} – {formatRupees(sample.totalMax)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-bw pb-14 sm:pb-28" aria-labelledby="testimonials-heading">
        <SectionHeading eyebrow="Client voices" title={<span id="testimonials-heading">Judged by the people who hired us.</span>} />
        <Reveal className="mt-10 sm:mt-12">
          <Testimonials />
        </Reveal>
      </section>

      {/* COMMITMENTS */}
      <section className="container-bw" aria-labelledby="commitments-heading">
        <h2 id="commitments-heading" className="sr-only">
          Our commitments
        </h2>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c) => (
            <RevealItem key={c.title} className="flex gap-4 rounded-[var(--radius-card)] bg-white p-6">
              <Icon name={c.icon} className="h-7 w-7 shrink-0 text-accent-deep" />
              <div>
                <h3 className="font-bold">{c.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <CtaBand />
    </>
  );
}
