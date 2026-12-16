import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ChevronRight, Quote } from "lucide-react";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { Eyebrow, SectionHeading } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { getProject, projects } from "@/content/projects";
import { testimonials } from "@/content/company";
import { site } from "@/content/site";
import { formatSqft } from "@/lib/format";

// The whole page (and whether it 404s) depends on the URL, so there is no shared shell to prefetch.
// Let navigations into it wait for its own prerendered content instead of streaming a placeholder.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name}, ${project.location} | ${project.type}`,
    description: project.summary,
    openGraph: { images: [project.cover] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const testimonial = testimonials.find((t) => t.id === project.testimonialId);
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.sector === project.sector) - Number(a.sector === project.sector))
    .slice(0, 3);

  const facts = [
    { label: "Sector", value: project.sector.charAt(0).toUpperCase() + project.sector.slice(1) },
    { label: "Location", value: project.location },
    { label: "Built-up area", value: formatSqft(project.areaSqft) },
    { label: "Duration", value: `${project.durationMonths} months` },
    { label: "Status", value: project.status === "Ongoing" ? `Ongoing, ${project.progress}% complete` : `Completed ${project.year}` },
    { label: "Contract value", value: project.valueBand },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: project.name,
    description: project.summary,
    address: { "@type": "PostalAddress", addressLocality: project.city, addressCountry: "IN" },
    image: `${site.url}${project.cover}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white sm:min-h-[640px]">
          <Image src={project.cover} alt={project.coverAlt} fill preload sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-ink/20" aria-hidden="true" />
          <div className="container-bw pt-32 pb-10 sm:pb-14">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                <li>
                  <Link href="/" className="tap hover:text-white">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link href="/projects" className="tap hover:text-white">
                    Projects
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span aria-current="page" className="text-white">
                    {project.name}
                  </span>
                </li>
              </ol>
            </nav>
            <div className="animate-rise">
              <Eyebrow tone="light">{project.type}</Eyebrow>
              <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1] font-extrabold sm:text-6xl lg:text-7xl">{project.name}</h1>
              <p className="mt-5 max-w-2xl text-lg text-white/75">{project.summary}</p>
            </div>
            {project.status === "Ongoing" && (
              <div className="mt-8 max-w-md">
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Construction progress</span>
                  <span className="font-semibold">{project.progress}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={project.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Construction progress">
                  <div className="animate-progress h-full rounded-full bg-accent" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* KEY FACTS */}
      <section className="container-bw pt-4" aria-label="Key facts">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
          {facts.map((f) => (
            <div key={f.label} className="bg-white p-5">
              <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{f.label}</dt>
              <dd className="mt-2 font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* STORY */}
      <section className="container-bw py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Client</Eyebrow>
            <p className="mt-4 font-display text-2xl font-bold">{project.client}</p>
            <RevealGroup className="mt-10 grid gap-3">
              {project.highlights.map((h) => (
                <RevealItem key={h.label} className="flex items-baseline justify-between gap-4 rounded-2xl bg-white p-5">
                  <span className="font-display text-3xl font-extrabold">{h.value}</span>
                  <span className="text-right text-sm text-muted">{h.label}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <div className="space-y-12">
            <Reveal>
              <h2 className="text-3xl font-bold">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.challenge}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl font-bold">Our approach</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.solution}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl font-bold">Scope of work</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {project.scope.map((s) => (
                  <li key={s} className="flex gap-4 py-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft">
                      <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container-bw" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="mb-8 text-3xl font-bold">
          Gallery
        </h2>
        <Gallery photos={project.gallery} title={project.name} />
      </section>

      {/* TESTIMONIAL */}
      {testimonial && (
        <section className="container-bw pt-20 sm:pt-28">
          <Reveal>
            <figure className="grid gap-8 rounded-[var(--radius-panel)] bg-ink p-8 text-white sm:p-14 lg:grid-cols-[auto_1fr]">
              <Quote className="h-12 w-12 text-accent" aria-hidden="true" />
              <div>
                <blockquote className="font-display text-2xl leading-snug font-semibold sm:text-3xl">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-8 text-white/70">
                  <span className="font-semibold text-white">{testimonial.name}</span> · {testimonial.role}, {testimonial.company}
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </section>
      )}

      {/* RELATED */}
      <section className="container-bw py-20 sm:py-28" aria-labelledby="related-heading">
        <SectionHeading
          eyebrow="More work"
          title={<span id="related-heading">Related projects</span>}
          action={
            <Link href="/projects" className="inline-flex items-center gap-2 font-semibold hover:text-accent-deep pointer-coarse:min-h-11">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
            </Link>
          }
        />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <CtaBand title="Planning something similar?" text="Visit our Chowkidingee studio in Dibrugarh or call/WhatsApp +91 94355 92093 to discuss your plot, 3D views and budget." />
    </>
  );
}
