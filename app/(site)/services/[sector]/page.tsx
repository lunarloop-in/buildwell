import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Quote } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink, SectionHeading } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem, WipeIn } from "@/components/motion/Reveal";
import { getSector, sectors } from "@/content/sectors";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/company";

// The whole page (and whether it 404s) depends on the URL, so there is no shared shell to prefetch.
// Let navigations into it wait for its own prerendered content instead of streaming a placeholder.
export const instant = false;

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[sector]">): Promise<Metadata> {
  const { sector: slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return {
    title: `${sector.title} Architecture, Interiors & Construction | Dibrugarh`,
    description: sector.intro,
    openGraph: { images: [sector.image] },
  };
}

export default async function SectorPage({ params }: PageProps<"/services/[sector]">) {
  const { sector: slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const related = projects.filter((p) => p.sector === sector.slug);
  const testimonialId = related.find((p) => p.testimonialId)?.testimonialId;
  const testimonial = testimonials.find((t) => t.id === testimonialId);

  return (
    <>
      <PageHero
        eyebrow={sector.title}
        title={sector.headline}
        image={sector.image}
        imageAlt={sector.imageAlt}
        crumbs={[{ label: "Services", href: "/services" }, { label: sector.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/book-a-visit?sector=${sector.slug}`}>Schedule consultation</ButtonLink>
          <ButtonLink href={`/estimator?sector=${sector.slug}`} variant="outline">
            Estimate the cost
          </ButtonLink>
        </div>
      </PageHero>

      {/* OVERVIEW + FACTS */}
      <section className="container-bw py-14 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="font-display text-xl leading-snug font-semibold sm:text-3xl">{sector.intro}</p>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-3 self-end sm:grid-cols-3 lg:grid-cols-1">
            {sector.facts.map((f) => (
              <RevealItem
                key={f.label}
                className="flex items-baseline justify-between gap-4 rounded-[var(--radius-card)] bg-white p-5 sm:block lg:flex lg:items-baseline lg:justify-between lg:p-6"
              >
                <p className="font-display text-2xl font-extrabold sm:text-4xl">{f.value}</p>
                <p className="text-right text-sm text-muted sm:mt-1 sm:text-left lg:mt-0 lg:text-right">{f.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="container-bw pb-20 sm:pb-28" aria-labelledby="builds-heading">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[var(--radius-panel)] bg-ink p-8 text-white sm:p-12">
            <SectionHeading tone="light" eyebrow="What we build" title={<span id="builds-heading">Building types we deliver.</span>} />
            <RevealGroup className="mt-10 grid gap-3 sm:grid-cols-2">
              {sector.builds.map((b) => (
                <RevealItem key={b} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent">
                    <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{b}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <WipeIn className="relative min-h-[22rem] overflow-hidden rounded-[var(--radius-panel)]">
            <Image
              src={related[0]?.cover ?? sector.image}
              alt={related[0]?.coverAlt ?? sector.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </WipeIn>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="capabilities-heading">
        <div className="container-bw">
          <SectionHeading
            eyebrow="Specialist capabilities"
            title={<span id="capabilities-heading">What makes our {sector.title.toLowerCase()} work different.</span>}
          />
          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-3">
            {sector.capabilities.map((c, i) => (
              <RevealItem key={c.title} className="rounded-[var(--radius-card)] bg-canvas p-8">
                <span className="font-display text-sm font-bold text-accent-deep">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-bold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      {related.length > 0 && (
        <section className="container-bw py-20 sm:py-28" aria-labelledby="related-heading">
          <SectionHeading
            eyebrow="Projects"
            title={<span id="related-heading">Recent {sector.title.toLowerCase()} projects.</span>}
            action={<ButtonLink href={`/projects?sector=${sector.slug}`} variant="outline">See all</ButtonLink>}
          />
          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <RevealItem key={p.slug}>
                <ProjectCard project={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      {/* TESTIMONIAL */}
      {testimonial && (
        <section className="container-bw">
          <Reveal>
            <figure className="rounded-[var(--radius-panel)] bg-accent p-8 sm:p-14">
              <Quote className="h-10 w-10" aria-hidden="true" />
              <blockquote className="mt-6 max-w-4xl font-display text-2xl leading-snug font-semibold sm:text-4xl">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 font-medium">
                {testimonial.name} <span className="text-ink/70">· {testimonial.role}, {testimonial.company}</span>
              </figcaption>
            </figure>
          </Reveal>
        </section>
      )}

      <CtaBand title={`Planning a ${sector.title.toLowerCase()} project?`} />
    </>
  );
}
