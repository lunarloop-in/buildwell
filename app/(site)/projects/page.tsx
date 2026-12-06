import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsExplorer, ProjectsGridFallback } from "@/components/projects/ProjectsExplorer";
import { CtaBand } from "@/components/layout/CtaBand";
import { projects } from "@/content/projects";
import { formatSqft } from "@/lib/format";

export const metadata: Metadata = {
  title: "Projects | Offices, Factories and Homes We Have Built",
  description:
    "Explore Buildwell projects across Pune, Mumbai, Bengaluru, Hyderabad and Ahmedabad: business parks, hotels, logistics hubs, plants and residential towers.",
};

export default function ProjectsPage() {
  const totalArea = projects.reduce((sum, p) => sum + p.areaSqft, 0);
  const ongoing = projects.filter((p) => p.status === "Ongoing").length;

  return (
    <>
      <PageHero
        eyebrow="Our projects"
        title="Work we are proud to put our name on."
        intro="A selection of recent and live projects. Filter by sector, status or city, then open any project for the full story."
        crumbs={[{ label: "Projects" }]}
      >
        <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
          <div>
            <dt className="text-sm text-muted">Shown here</dt>
            <dd className="font-display text-3xl font-extrabold">{projects.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Live sites</dt>
            <dd className="font-display text-3xl font-extrabold">{ongoing}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Built area</dt>
            <dd className="font-display text-3xl font-extrabold">{formatSqft(totalArea).replace(" sq ft", "")}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="container-bw py-12 sm:py-16" aria-label="Project list">
        <Suspense fallback={<ProjectsGridFallback />}>
          <ProjectsExplorer />
        </Suspense>
      </section>

      <CtaBand title="Want your project on this page next year?" />
    </>
  );
}
