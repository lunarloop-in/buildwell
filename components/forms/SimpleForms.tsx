"use client";

import { Download } from "lucide-react";
import { submitBrochure, submitContact, submitVendor } from "@/app/actions";
import {
  ChoiceField,
  ConsentField,
  FormAlert,
  FormFrame,
  SelectField,
  SubmitButton,
  SuccessPanel,
  TextAreaField,
  TextField,
  useEnquiryForm,
} from "@/components/forms/FormKit";
import { brochureSchema, CITIES, contactSchema, VENDOR_CATEGORIES, vendorSchema } from "@/lib/validation";

export function ContactForm() {
  const form = useEnquiryForm(submitContact, contactSchema);

  if (form.state.status === "success") {
    return (
      <SuccessPanel reference={form.state.ref} title="Enquiry received.">
        <p className="text-sm">
          Thank you for contacting Griha Design &amp; Construction. You can also reach us directly by phone on{" "}
          <a href="tel:+919435592093" className="font-semibold text-accent-deep underline underline-offset-4">
            9435592093
          </a>{" "}
          or email{" "}
          <a href="mailto:grihadesign786@gmail.com" className="font-semibold text-accent-deep underline underline-offset-4">
            grihadesign786@gmail.com
          </a>
          .
        </p>
      </SuccessPanel>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-10">
      <h2 className="text-2xl font-bold">Send an enquiry</h2>
      <p className="mt-2 text-muted">
        Prefer to speak directly? Call{" "}
        <a href="tel:+919435592093" className="tap font-semibold text-accent-deep hover:underline">
          9435592093
        </a>{" "}
        or write to{" "}
        <a href="mailto:grihadesign786@gmail.com" className="tap font-semibold text-accent-deep hover:underline">
          grihadesign786@gmail.com
        </a>
        .
      </p>
      <FormFrame label="Contact Griha Design and Construction" errors={form.errors} onSubmit={form.onSubmit} onChange={form.onChange} className="mt-8 grid gap-6">
        <TextField name="name" label="Your name" required autoComplete="name" />
        <TextField name="reach" label="Phone or email" required autoComplete="email" hint="Whichever you prefer us to reply on." />
        <TextAreaField name="message" label="Message" required rows={5} />
        <FormAlert message={form.message} />
        <SubmitButton pending={form.pending} className="justify-self-start">
          Send message
        </SubmitButton>
      </FormFrame>
    </div>
  );
}

export function VendorForm() {
  const form = useEnquiryForm(submitVendor, vendorSchema);

  if (form.state.status === "success") {
    return (
      <SuccessPanel reference={form.state.ref} title="Registration received.">
        <p className="text-sm">
          Our procurement team reviews new vendors every week. If your category matches a current or upcoming project,
          we will contact you for documents and a pre-qualification visit.
        </p>
      </SuccessPanel>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
      <FormFrame label="Vendor registration" errors={form.errors} onSubmit={form.onSubmit} onChange={form.onChange} className="grid gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField name="company" label="Company name" required autoComplete="organization" />
          <TextField name="contactName" label="Contact person" required autoComplete="name" />
          <TextField name="phone" label="Mobile number" type="tel" required autoComplete="tel" />
          <TextField name="email" label="Email" type="email" required autoComplete="email" />
          <SelectField name="category" label="Category" options={VENDOR_CATEGORIES} required />
          <TextField name="years" label="Years in business" inputMode="numeric" />
          <TextField name="gstin" label="GSTIN" placeholder="15 characters" hint="We check the format only." className="sm:col-span-2" />
        </div>
        <ChoiceField name="cities" label="Regions you can serve" options={CITIES.filter((c) => c !== "Other")} multiple />
        <TextAreaField name="message" label="Recent projects or capacity" rows={3} />
        <ConsentField text="I confirm these details are accurate and agree that Griha Design & Construction may contact me about vendor registration." />
        <FormAlert message={form.message} />
        <SubmitButton pending={form.pending} className="justify-self-start">
          Register as a vendor
        </SubmitButton>
      </FormFrame>
    </div>
  );
}

/** Short lead form. Once submitted, it reveals the printable company profile passed as children. */
export function BrochureGate({ children }: { children: React.ReactNode }) {
  const form = useEnquiryForm(submitBrochure, brochureSchema);

  if (form.state.status === "success") {
    return (
      <>
        <div className="no-print container-bw pt-6">
          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="text-sm">
              Thanks. Your reference is <span className="font-mono font-semibold">{form.state.ref}</span>. The profile is below.
            </p>
            <PrintButton />
          </div>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="container-bw pt-6">
      <div className="mx-auto max-w-2xl rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
        <h2 className="text-2xl font-bold">Where should we send updates?</h2>
        <p className="mt-2 text-muted">Leave your details to open the profile. We will not share them with anyone.</p>
        <FormFrame label="Get the company profile" errors={form.errors} onSubmit={form.onSubmit} onChange={form.onChange} className="mt-8 grid gap-6 sm:grid-cols-2">
          <TextField name="name" label="Your name" required autoComplete="name" />
          <TextField name="phone" label="Mobile number" type="tel" required autoComplete="tel" />
          <TextField name="company" label="Company" autoComplete="organization" />
          <TextField name="email" label="Email" type="email" autoComplete="email" />
          <div className="sm:col-span-2">
            <FormAlert message={form.message} />
          </div>
          <SubmitButton pending={form.pending} className="justify-self-start sm:col-span-2">
            Open the profile
          </SubmitButton>
        </FormFrame>
      </div>
    </div>
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
    >
      <Download className="h-5 w-5" aria-hidden="true" />
      Download as PDF
    </button>
  );
}
