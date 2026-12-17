import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { StatsBand } from "@/components/sections/StatsBand";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { ProcessStepsGrid } from "@/components/sections/ProcessStepsGrid";
import { featuredProjects } from "@/content/projects";
import { practicePrinciples, processSteps, services } from "@/content/company";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Griha Design & Construction | Dibrugarh, Assam",
  },
  description:
    "Griha Design & Construction in Dibrugarh, Assam — Architecture, Interior Design and Construction under one registered enterprise (UDYAM-AS-10-0056195).",
};

const heroFacts = [
  { label: "Established", value: "23 March 2025", icon: CalendarDays },
  { label: "Location", value: "Dibrugarh, Assam", icon: MapPin },
  { label: "Udyam Reg.", value: "UDYAM-AS-10-0056195", icon: BadgeCheck },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.legalName,
    description: site.positioning,
    url: site.url,
    telephone: "+919435592093",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.hq.line1,
      addressLocality: "Dibrugarh",
      addressRegion: "Assam",
      postalCode: "786003",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative isolate flex flex-col overflow-hidden bg-white pt-[76px] lg:block">
        <div
          className="relative order-2 mt-2 h-[260px] w-full overflow-hidden sm:h-[380px] lg:absolute lg:inset-0 lg:mt-[76px] lg:h-auto"
          aria-hidden="true"
        >
          <Image
            src="/images/hero-griha.jpg"
            alt=""
            fill
            loading="eager"
            quality={92}
            sizes="100vw"
            className="animate-slow-zoom object-cover object-[24%_center] lg:object-left"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white via-transparent to-transparent lg:hidden" />
          <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-linear-to-r lg:from-transparent lg:from-30% lg:via-white/86 lg:via-50% lg:to-white/98" />
        </div>

        <div className="container-bw relative z-10 order-1">
          <div className="grid lg:min-h-[min(calc(100dvh-76px),780px)] lg:grid-cols-2 lg:items-center">
            <div className="animate-rise pt-12 pb-10 sm:py-14 lg:col-start-2 lg:py-16 lg:pl-8 xl:pl-10">
              <h1 className="text-[clamp(2rem,1.4rem+2.8vw,3.55rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink">
                Design-led spaces,
                <br />
                built as <span className="text-accent">one</span>.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
                A Dibrugarh-based architecture, interior design, and construction practice shaping functional,
                considered spaces from planning through finishing.
              </p>
              <div className="mt-7 flex flex-col gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto sm:text-lg"
                >
                  Start an enquiry
                  <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-ink/20 bg-white px-8 py-4 text-base font-semibold text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent-deep sm:w-auto sm:text-lg"
                >
                  Explore services
                  <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>

              <dl className="mt-9 grid w-full max-w-xl grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-white/95 px-4 py-1.5 shadow-[0_12px_36px_-24px_rgba(38,38,38,0.25)] backdrop-blur-md sm:grid-cols-[auto_auto_1fr] sm:divide-x sm:divide-y-0 sm:px-2 sm:py-3.5 lg:mt-10">
                {heroFacts.map((f) => (
                  <div key={f.label} className="flex items-center gap-2.5 py-3 sm:px-3 sm:py-0">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                      <f.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-medium tracking-[0.06em] text-muted uppercase">{f.label}</dt>
                      <dd className="mt-0.5 font-display text-[13px] font-bold whitespace-nowrap text-ink">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="container-bw py-14 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>About Griha</Eyebrow>
            <h2 className="mt-5 text-[1.9rem] leading-[1.08] font-bold sm:mt-6 sm:text-5xl">
              Architecture, interior design and construction under one enterprise.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
              Established on {site.established} in Dibrugarh, Assam, {site.legalName} brings architectural and engineering
              consultancy, interior design, building construction, alteration, civil works and finishing execution
              together under one registered practice.
            </p>
            <ul className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2">
              {[
                "Architecture & Consultancy",
                "Interior Design",
                "Building & Civil Works",
                "Completion & Fitted Elements",
              ].map((s) => (
                <li key={s} className="flex items-center gap-3 font-medium text-ink">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft">
                    <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 sm:mt-10">
              <ButtonLink href="/about" variant="dark">
                Company profile &amp; registration
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            <WipeIn className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] sm:col-span-3 sm:aspect-[3/4]">
              <Image
                src="/images/site-deck-team.jpg"
                alt="Architectural and site execution overview"
                fill
                sizes="(min-width: 1024px) 28vw, 100vw"
                className="object-cover"
              />
            </WipeIn>
            <div className="col-span-2 grid grid-cols-1 gap-3 sm:flex sm:flex-col sm:gap-4 sm:pt-12">
              <WipeIn className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] sm:aspect-square">
                <Image
                  src="/images/team-drafting.jpg"
                  alt="Design and architectural drafting"
                  fill
                  sizes="(min-width: 1024px) 18vw, 100vw"
                  className="object-cover"
                />
              </WipeIn>
              <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-5 text-white">
                <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                  Udyam Registered
                </p>
                <div className="mt-3 sm:mt-4">
                  <p className="font-display text-base font-bold whitespace-nowrap text-white">{site.udyam}</p>
                  <p className="mt-1 text-xs leading-snug text-white/70">
                    Micro Enterprise · Services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* 7 CORE SERVICE AREAS */}
      <section className="container-bw py-14 sm:py-24" aria-labelledby="services-heading">
        <SectionHeading
          eyebrow="Core Services"
          title={<span id="services-heading">Seven integrated service areas.</span>}
          intro="Aligned with our registered architectural, design, construction, civil engineering and finishing activities."
          action={<ButtonLink href="/services" variant="outline">View all 7 services</ButtonLink>}
        />
        <RevealGroup className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <RevealItem
              key={s.id}
              className="group flex flex-col justify-between rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:border-ink/25 hover:shadow-[0_20px_50px_-30px_rgba(38,38,38,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-display text-sm font-bold tracking-[0.12em] text-accent">{s.number}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-deep transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.summary}</p>
              </div>
              <Link
                href={`/services#${s.id}`}
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent-deep"
              >
                Explore scope <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-white py-14 sm:py-24" aria-labelledby="projects-heading">
        <div className="container-bw">
          <SectionHeading
            eyebrow="Selected Portfolio"
            title={<span id="projects-heading">Project scopes &amp; gallery preview.</span>}
            intro="Selected residential, commercial and interior design scopes from our Dibrugarh practice."
            action={<ButtonLink href="/projects" variant="dark">Open gallery</ButtonLink>}
          />
          <RevealGroup className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p) => (
              <RevealItem key={p.slug}>
                <ProjectCard project={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-bw py-14 sm:py-24" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="Our Process"
          title={<span id="process-heading">From architectural planning to final finishing.</span>}
          intro="A clear, structured workflow connecting design intent with construction and interior completion."
          action={<ButtonLink href="/process" variant="outline">Full process</ButtonLink>}
        />
        <ProcessStepsGrid steps={processSteps} />
      </section>

      {/* PRACTICE PRINCIPLES + CONTACT SNAPSHOT */}
      <section className="container-bw" aria-labelledby="principles-heading">
        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {practicePrinciples.map((p) => (
              <RevealItem key={p.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 id={p.title === practicePrinciples[0].title ? "principles-heading" : undefined} className="mt-5 font-bold text-ink">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="flex flex-col justify-between rounded-[var(--radius-card)] border border-line bg-white p-7 sm:p-8">
            <div>
              <Eyebrow>Direct Contact</Eyebrow>
              <h3 className="mt-4 text-2xl font-bold text-ink">Visit or reach our Dibrugarh office</h3>
              <ul className="mt-6 space-y-4 text-sm text-ink-soft">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{site.hq.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <a href={site.phoneHref} className="tap font-semibold text-ink hover:text-accent-deep">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <a href={site.emailHref} className="tap font-semibold break-all text-ink hover:text-accent-deep">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact" className="w-full justify-between">
                Send an enquiry
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
