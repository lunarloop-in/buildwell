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
import { sectors } from "@/content/sectors";
import { featuredProjects } from "@/content/projects";
import { commitments, processSteps, reasons } from "@/content/company";
import { offices, site, yearsInBusiness } from "@/content/site";
import { estimate, formatRupees } from "@/lib/estimator";

const heroFacts = [
  { value: yearsInBusiness, suffix: "+", label: "Years building" },
  { value: offices.length, suffix: "", label: "Cities with offices" },
  { value: 96, suffix: "%", label: "Handed over on time" },
];

const sample = estimate({ sector: "commercial", areaSqft: 120000, spec: "premium", city: "Pune" });

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.hq.line1,
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411045",
      addressCountry: "IN",
    },
    areaServed: offices.map((o) => o.city),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO: white page, stepped accent blocks, and a black-and-white crane photo multiplied onto them,
          so its pale sky drops out and the crane reads as a cut-out. Text sits to the right. */}
      <section className="relative isolate overflow-hidden bg-white pt-[76px]">
        <div className="container-bw relative lg:flex lg:min-h-[min(calc(100dvh-76px),820px)] lg:items-start lg:justify-end">
          <div className="animate-rise relative z-10 pt-10 pb-8 sm:pt-14 lg:max-w-[34rem] lg:pt-[9vh] xl:max-w-[40rem] lg:pb-0 lg:text-right">
            <h1 className="text-[clamp(2.4rem,1.6rem+3.6vw,4.1rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink">
              We build what businesses <span className="text-accent-deep">grow</span> into.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl lg:ml-auto">
              Offices, factories and homes across five Indian cities, delivered by one accountable team, on a
              programme you can see.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/book-a-visit"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-accent-hover"
              >
                Book a site visit
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg border border-accent-deep/40 bg-white px-6 py-3.5 font-semibold text-accent-deep transition-colors hover:border-accent-deep hover:bg-accent-soft"
              >
                View our projects
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Key facts, the same width as the paragraph above so both edges line up. Numbers count up on load. */}
            <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-line lg:mt-14 lg:ml-auto">
              {heroFacts.map((f, i) => (
                <div
                  key={f.label}
                  style={{ animationDelay: `${250 + i * 120}ms` }}
                  className={`animate-rise flex flex-col-reverse justify-end gap-1.5 pt-6 ${i > 0 ? "border-l border-line pl-4 sm:pl-6" : "pr-4 sm:pr-6"} ${i === 1 ? "pr-4 sm:pr-6" : ""}`}
                >
                  <dt className="text-sm leading-snug text-muted sm:text-base">{f.label}</dt>
                  <dd className="font-display text-4xl leading-none font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                    <Counter value={f.value} />
                    <span className="text-accent-deep">{f.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

        </div>

        {/* Graphic: below the text on phones, behind it on the left from lg up. */}
        <div className="relative -mt-4 h-[340px] sm:h-[440px] lg:absolute lg:inset-y-0 lg:left-0 lg:mt-[76px] lg:h-auto lg:w-[52%] xl:w-[58%]" aria-hidden="true">
          {/* Stepped accent blocks with an angled corner and a white notch, as in an architectural print. */}
          <div className="absolute bottom-0 left-0 h-[70%] w-[86%] bg-accent [clip-path:polygon(0_0,70%_0,100%_30%,100%_100%,0_100%)] lg:h-[72%] lg:w-[78%]" />
          <div className="absolute bottom-[16%] left-0 h-[20%] w-[46%] bg-white lg:w-[40%]" />
          {/* Below lg the photo is wider than the screen and shifted left, so the cranes fill the frame
              rather than the dark building on the photo's left edge. */}
          <div className="absolute inset-y-0 right-0 -left-[45%] sm:-left-[30%] lg:left-0">
            <Image
              src="/images/site-silhouette.jpg"
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 58vw, 140vw"
              className="photo-cutout animate-rise object-cover object-[80%_center] [mask-image:linear-gradient(to_bottom,transparent,#000_14%)] lg:[mask-image:linear-gradient(to_right,#000_62%,transparent_96%),linear-gradient(to_bottom,transparent_8%,#000_26%)] lg:[mask-composite:intersect]"
            />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-bw py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-6 text-[2.1rem] leading-[1.08] font-bold sm:text-5xl">
              {yearsInBusiness} years of building on the date we promised.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Buildwell started in Pune in {site.founded} as a civil contractor with one site and eighteen people.
              Today, more than 700 engineers and site staff deliver commercial, industrial and residential projects
              for developers and businesses who need certainty: a fixed scope, a published programme and costs they
              can trace.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["General contracting", "Design and build", "Turnkey delivery", "Project management"].map((s) => (
                <li key={s} className="flex items-center gap-3 font-medium">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-soft">
                    <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/about" variant="dark">
                More about Buildwell
              </ButtonLink>
            </div>
          </Reveal>
          <div className="grid grid-cols-5 gap-4">
            <WipeIn className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/site-deck-team.jpg" alt="Site team inspecting a concrete deck" fill sizes="(min-width: 1024px) 28vw, 60vw" className="object-cover" />
            </WipeIn>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <WipeIn className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
                <Image src="/images/team-drafting.jpg" alt="Engineer marking up drawings" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
              </WipeIn>
              <div className="rounded-[var(--radius-card)] bg-ink p-5 text-white">
                <p className="font-display text-4xl font-extrabold">
                  96<span className="text-accent">%</span>
                </p>
                <p className="mt-1 text-sm text-white/65">of projects handed over on or before the contract date</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="container-bw pb-20 sm:pb-28" aria-labelledby="sectors-heading">
        <SectionHeading
          eyebrow="What we build"
          title={<span id="sectors-heading">Three sectors. One standard of delivery.</span>}
          intro="Whatever the building, the same planning, reporting and quality systems run every Buildwell site."
          action={<ButtonLink href="/services" variant="outline">All services</ButtonLink>}
        />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-3">
          {sectors.map((s, i) => (
            <RevealItem key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-ink p-7 text-white"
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
      <section className="container-bw py-20 sm:py-28" aria-labelledby="projects-heading">
        <SectionHeading
          eyebrow="Selected work"
          title={<span id="projects-heading">Recent projects, delivered and in progress.</span>}
          action={<ButtonLink href="/projects" variant="dark">View all projects</ButtonLink>}
        />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* WHY BUILDWELL */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="why-heading">
        <div className="container-bw grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="relative min-h-[26rem] overflow-hidden rounded-[var(--radius-panel)] lg:min-h-full">
            <Parallax className="absolute inset-0">
              <div className="relative h-full w-full">
                <Image src="/images/site-rebar-grid.jpg" alt="Engineer walking across a reinforcement grid" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </Parallax>
            <div className="absolute bottom-5 left-5 right-5 rounded-[var(--radius-card)] bg-white/90 p-5 backdrop-blur sm:right-auto sm:max-w-xs">
              <p className="font-display text-3xl font-extrabold">1 project director</p>
              <p className="mt-1 text-sm text-muted">Your single point of contact from the first site visit to the final handover.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Why Buildwell"
              title={<span id="why-heading">Certainty is the thing we actually build.</span>}
              intro="Delays and cost overruns rarely start on site. They start with vague scopes and silent programmes. We fix that on day one."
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
      <section className="container-bw py-20 sm:py-28" aria-labelledby="process-heading">
        <SectionHeading
          eyebrow="How we work"
          title={<span id="process-heading">From first call to handover, in eight clear steps.</span>}
          action={<ButtonLink href="/process-quality" variant="outline">Process and quality</ButtonLink>}
        />
        <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <RevealItem key={step.title} className="group bg-canvas p-7 transition-colors duration-300 hover:bg-white">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-accent-deep">Step {String(i + 1).padStart(2, "0")}</span>
                <span className="text-xs text-muted">{step.duration}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ESTIMATOR TEASER */}
      <section className="container-bw pb-20 sm:pb-28">
        <Reveal>
          <div className="grid overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <Eyebrow tone="light">Cost estimator</Eyebrow>
              <h2 className="mt-6 text-[2.1rem] leading-[1.08] font-bold sm:text-5xl">What will your building cost?</h2>
              <p className="mt-5 max-w-md text-lg text-white/70">
                Choose the type, size and city. Get an indicative ₹ range and timeline in under a minute, then take it
                straight into a site-visit booking.
              </p>
              <div className="mt-9">
                <ButtonLink href="/estimator" size="lg">
                  Try the estimator
                </ButtonLink>
              </div>
            </div>
            <div className="blueprint-grid relative flex items-center p-8 sm:p-12 lg:p-16">
              <div className="w-full rounded-[var(--radius-card)] bg-white p-6 text-ink shadow-2xl sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent">
                    <Calculator className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-semibold">Sample estimate</p>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  {[
                    ["Building", "Office, premium"],
                    ["City", "Pune"],
                    ["Built-up area", "1,20,000 sq ft"],
                    ["Timeline", `About ${sample.months} months`],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-canvas p-4">
                      <dt className="text-muted">{k}</dt>
                      <dd className="mt-1 font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 rounded-2xl bg-accent-soft p-5">
                  <p className="text-sm text-ink-soft">Indicative cost</p>
                  <p className="font-display text-3xl font-extrabold">
                    {formatRupees(sample.totalMin)} – {formatRupees(sample.totalMax)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-bw pb-20 sm:pb-28" aria-labelledby="testimonials-heading">
        <SectionHeading eyebrow="Client voices" title={<span id="testimonials-heading">Judged by the people who hired us.</span>} />
        <Reveal className="mt-12">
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
