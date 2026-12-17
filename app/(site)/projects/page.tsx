import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsExplorer, ProjectsGridFallback } from "@/components/projects/ProjectsExplorer";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { SectionHeading } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected-project gallery for Griha Design & Construction in Dibrugarh, Assam across residential, commercial, interior design and building finishing scopes.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Portfolio"
        title="Projects & Scope Gallery."
        intro="Selected architectural, interior and construction scopes across Dibrugarh and Assam."
      />

      <section className="container-bw pt-5 pb-12 sm:pt-6 sm:pb-16" aria-label="Selected project gallery">
        <Suspense fallback={<ProjectsGridFallback />}>
          <ProjectsExplorer />
        </Suspense>
      </section>

      <section className="container-bw pt-8 sm:pt-12" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-heading">Questions clients ask first.</span>} className="mb-10" />
        <Faq />
      </section>

      <CtaBand title="Planning a residential, commercial or interior project?" />
    </>
  );
}
