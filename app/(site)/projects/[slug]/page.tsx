import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { Eyebrow, SectionHeading } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { images: [project.cover] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.sector === project.sector) - Number(a.sector === project.sector))
    .slice(0, 3);

  const facts = [
    { label: "Project Type", value: project.type },
    { label: "Category", value: project.sector === "interiors" ? "Interiors & Finishing" : project.sector.charAt(0).toUpperCase() + project.sector.slice(1) },
    { label: "Location", value: project.location },
    { label: "Practice", value: site.legalName },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    creator: {
      "@type": "Organization",
      name: site.legalName,
    },
    image: `${site.url}${project.cover}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="px-3 pt-24 sm:px-4 sm:pt-28">
        <div className="relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white sm:min-h-[560px]">
          <Image src={project.cover} alt={project.coverAlt} fill preload sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/25" aria-hidden="true" />
          <div className="container-bw pt-20 pb-10 sm:pb-14">
            <div className="animate-rise">
              <Eyebrow tone="light">{project.type}</Eyebrow>
              <h1 className="mt-5 max-w-4xl text-[2.4rem] leading-[1.04] font-extrabold sm:text-6xl">{project.name}</h1>
              <p className="mt-5 max-w-2xl text-lg text-white/80">{project.summary}</p>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FACTS */}
      <section className="container-bw pt-4" aria-label="Project overview details">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="bg-white p-5">
              <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{f.label}</dt>
              <dd className="mt-2 font-semibold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* OVERVIEW */}
      <section className="container-bw py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Studio</Eyebrow>
            <p className="mt-4 font-display text-2xl font-bold text-ink">{site.legalName}</p>
            <p className="mt-2 text-sm text-muted">{site.hq.address}</p>
          </div>

          <div className="space-y-12">
            <Reveal>
              <h2 className="text-3xl font-bold text-ink">Design focus</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.designFocus}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl font-bold text-ink">Execution notes</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.executionNotes}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-3xl font-bold text-ink">Core services in scope</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {project.scope.map((s) => (
                  <li key={s} className="flex gap-4 py-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft">
                      <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                    </span>
                    <span className="font-medium text-ink">{s}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container-bw" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="mb-8 text-3xl font-bold text-ink">
          Gallery
        </h2>
        <Gallery photos={project.gallery} title={project.name} />
      </section>

      {/* RELATED */}
      <section className="container-bw py-16 sm:py-24" aria-labelledby="related-heading">
        <SectionHeading
          eyebrow="More Scopes"
          title={<span id="related-heading">Other portfolio entries</span>}
          action={
            <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-accent-deep pointer-coarse:min-h-11">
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

      <CtaBand title="Discuss a similar project scope?" />
    </>
  );
}
