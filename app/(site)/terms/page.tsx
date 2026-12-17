import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Griha Design & Construction website, including enterprise details and estimator disclaimer.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      crumb="Terms"
      updated="December 2026"
      intro="By using this website you agree to these terms. Please read them, especially the section on our cost estimator."
      sections={[
        {
          heading: "Enterprise Information",
          body: (
            <p>
              {site.legalName} is a registered Micro enterprise (Udyam Registration Number: {site.udyam}) established on{" "}
              {site.established}, with its official address at {site.hq.address}.
            </p>
          ),
        },
        {
          heading: "Information on this website",
          body: (
            <p>
              We work to keep the content accurate and current, but it is provided for general information. It is not
              an offer, a quotation or professional advice for a specific project.
            </p>
          ),
        },
        {
          id: "estimator",
          heading: "Cost estimator",
          body: (
            <>
              <p>
                The cost estimator gives an indicative range based on typical rates for the building type, size,
                specification and city you select. It is not a quotation.
              </p>
              <ul>
                <li>It covers shell, core and standard finishes, and excludes land, approvals, taxes (including GST), professional fees and specialist systems.</li>
                <li>Actual costs depend on site conditions, design, specification, market prices and timing.</li>
                <li>A binding price is given only in a written proposal after a site visit and review of drawings.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Enquiries and bookings",
          body: <p>Submitting a form does not create a contract. A site visit is confirmed only when our team contacts you to confirm the date and time.</p>,
        },
        {
          heading: "Intellectual property",
          body: <p>The design, text and graphics on this website belong to their owners. Photographs are used under their respective licences.</p>,
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold underline">
                {site.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
