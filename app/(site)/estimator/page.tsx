import type { Metadata } from "next";
import { Suspense } from "react";
import { Estimator, EstimatorFromParams } from "@/components/estimator/Estimator";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/layout/CtaBand";
import { Eyebrow, SectionHeading } from "@/components/ui/Button";
import { faqs } from "@/content/company";

export const metadata: Metadata = {
  title: "Construction Cost Estimator | Cost per Sq Ft in India",
  description:
    "Get an indicative construction cost range and timeline for commercial, industrial and residential buildings in Pune, Mumbai, Bengaluru, Hyderabad and Ahmedabad.",
};

export default function EstimatorPage() {
  return (
    <>
      <section className="container-bw pt-28 sm:pt-32">
        <div className="animate-rise mb-10 max-w-3xl">
          <Eyebrow>Cost estimator</Eyebrow>
          <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold sm:text-6xl">What will your building cost?</h1>
          <p className="mt-5 text-lg text-muted">
            Five quick choices give you an indicative range in rupees and a typical timeline. When you are ready, send
            the numbers straight to our team with one click.
          </p>
        </div>
        <Suspense fallback={<Estimator />}>
          <EstimatorFromParams />
        </Suspense>
      </section>

      <section className="container-bw pt-20 sm:pt-28" aria-labelledby="faq-heading">
        <SectionHeading eyebrow="Good to know" title={<span id="faq-heading">How we price a project</span>} className="mb-10" />
        <Faq items={faqs.slice(0, 3)} />
      </section>

      <CtaBand title="Ready for a real number?" text="A free site visit turns this range into a costed BOQ, with every assumption written down." />
    </>
  );
}
