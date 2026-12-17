import type { Metadata } from "next";
import { Suspense } from "react";
import { EstimatorFromParams, EstimatorSkeleton } from "@/components/estimator/Estimator";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { Eyebrow, SectionHeading } from "@/components/ui/Button";
import { faqs } from "@/content/company";

export const metadata: Metadata = {
  title: "Cost Estimator",
  description:
    "Indicative residential, commercial and interior planning range for projects in Dibrugarh and Assam by Griha Design & Construction.",
};

export default function EstimatorPage() {
  return (
    <>
      <section className="container-bw pt-28 sm:pt-32">
        <div className="animate-rise mb-10 max-w-3xl">
          <Eyebrow>Planning Estimator</Eyebrow>
          <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold text-ink sm:text-6xl">
            Estimate an indicative project range.
          </h1>
          <p className="mt-5 text-lg text-muted">
            Select your project category, scope, location and approximate area for an indicative planning figure, then
            share it with our Dibrugarh team for a detailed discussion.
          </p>
        </div>
        <Suspense fallback={<EstimatorSkeleton />}>
          <EstimatorFromParams />
        </Suspense>
      </section>

      <section className="container-bw pt-20 sm:pt-28" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="Good to know" title={<span id="faq-heading">Frequently asked questions</span>} className="mb-10" />
        <Faq items={faqs} />
      </section>

      <CtaBand title="Ready to discuss your project?" />
    </>
  );
}
