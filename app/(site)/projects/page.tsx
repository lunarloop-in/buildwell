import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsExplorer, ProjectsGridFallback } from "@/components/projects/ProjectsExplorer";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { SectionHeading } from "@/components/ui/Button";
import { projects } from "@/content/projects";
import { formatSqft } from "@/lib/format";

export const metadata: Metadata = {
  title: "Projects | Residential, Commercial & Interior Work",
  description:
    "Explore Griha Design & Construction projects across Dibrugarh, Assam, Arunachal Pradesh and Nagaland: residences, commercial complexes, 3D elevations and interiors.",
};

export default function ProjectsPage() {
  const totalArea = projects.reduce((sum, p) => sum + p.areaSqft, 0);
  const ongoing = projects.filter((p) => p.status === "Ongoing").length;

  return (
    <>
      <PageHero
        eyebrow="Our projects"
        title="Residential, commercial and interior work."
        intro="A selection of architectural design, 3D visualization and execution briefs across Dibrugarh, Assam, Arunachal Pradesh and Nagaland. Filter by category, status or region."
        crumbs={[{ label: "Projects" }]}
      >
        <dl className="grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-6">
          <div>
            <dt className="text-xs text-muted sm:text-sm">Shown here</dt>
            <dd className="font-display text-2xl font-extrabold sm:text-3xl">{projects.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted sm:text-sm">Active / ongoing</dt>
            <dd className="font-display text-2xl font-extrabold sm:text-3xl">{ongoing}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted sm:text-sm">Built area</dt>
            <dd className="font-display text-2xl font-extrabold sm:text-3xl">{formatSqft(totalArea).replace(" sq ft", "")}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="container-bw py-12 sm:py-16" aria-label="Project list">
        <Suspense fallback={<ProjectsGridFallback />}>
          <ProjectsExplorer />
        </Suspense>
      </section>

      <section className="container-bw pt-8 sm:pt-12" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Questions clients ask first.</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand title="Want your project on this page next year?" />
    </>
  );
}
