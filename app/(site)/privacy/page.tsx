import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Griha Design & Construction collects, uses and protects the contact information you share through this website.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      crumb="Privacy"
      updated="December 2026"
      intro="This policy explains what we collect when you use this website, why we collect it and how you can ask us to change or delete it."
      sections={[
        {
          heading: "Studio enquiries",
          body: (
            <p>
              {site.legalName} (ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam 786001) uses any details submitted via
              this website solely to respond to consultation or estimate requests.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <ul>
              <li>Details you enter in our forms: name, company, phone number, email and project information.</li>
              <li>Anonymous usage statistics, such as pages visited, collected without cookies to improve the site.</li>
              <li>Technical data such as your IP address, used briefly to prevent spam and abuse.</li>
            </ul>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To respond to your enquiry, arrange a site visit or prepare a quotation.</li>
              <li>To register and evaluate vendors and subcontractors.</li>
              <li>To keep a record of enquiries for follow-up by our project team.</li>
            </ul>
          ),
        },
        {
          heading: "Sharing",
          body: <p>We do not sell or rent your information. We share it only with service providers who host this website and store enquiries for us, under confidentiality obligations.</p>,
        },
        {
          heading: "How long we keep it",
          body: <p>Enquiries are kept for up to 24 months after our last contact with you, unless a contract requires longer retention.</p>,
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask to see, correct or delete the information we hold about you by writing to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold underline">
                {site.email}
              </a>
              . We will respond within 30 days.
            </p>
          ),
        },
      ]}
    />
  );
}
