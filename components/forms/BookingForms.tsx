"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, FileText } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { submitQuote, submitSiteVisit } from "@/app/actions";
import { ButtonLink } from "@/components/ui/Button";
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
import { budgetBands } from "@/lib/estimator";
import {
  CITIES,
  earliestVisitDate,
  projectSchema,
  quoteSchema,
  SCOPES,
  siteVisitSchema,
  SLOTS,
  TIMELINES,
} from "@/lib/validation";
import { cn } from "@/lib/format";

export type Prefill = {
  tab?: string;
  sector?: string;
  type?: string;
  area?: string;
  city?: string;
  budget?: string;
};

const sectorOptions = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "interiors", label: "Interiors & 3D" },
];

/** Reads ?tab, ?sector, ?type, ?area, ?city and ?budget so the estimator can hand over its inputs. */
export function BookingFromParams() {
  const params = useSearchParams();
  const pick = (k: string) => params.get(k) ?? undefined;
  return (
    <BookingTabs
      prefill={{ tab: pick("tab"), sector: pick("sector"), type: pick("type"), area: pick("area"), city: pick("city"), budget: pick("budget") }}
    />
  );
}

export function BookingTabs({ prefill = {} }: { prefill?: Prefill }) {
  const [tab, setTab] = useState<"visit" | "quote">(prefill.tab === "quote" ? "quote" : "visit");
  const tabs = [
    { id: "visit" as const, label: "Consultation enquiry", icon: CalendarDays },
    { id: "quote" as const, label: "Request an estimate", icon: FileText },
  ];
  const fromEstimator = Boolean(prefill.area || prefill.budget);

  return (
    <div>
      <div role="tablist" aria-label="Enquiry type" className="inline-flex w-full rounded-full bg-white p-1.5 sm:w-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "relative flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors sm:flex-none",
              tab === t.id ? "text-white" : "text-ink-soft hover:text-ink",
            )}
          >
            {tab === t.id && (
              <motion.span layoutId="booking-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <t.icon className="relative h-4 w-4" aria-hidden="true" />
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      {fromEstimator && (
        <p className="mt-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm">
          We have filled in the details from your estimate. Check them and add anything we missed.
        </p>
      )}

      <div className="mt-6">
        <div role="tabpanel" id="panel-visit" aria-labelledby="tab-visit" hidden={tab !== "visit"}>
          <SiteVisitForm prefill={prefill} />
        </div>
        <div role="tabpanel" id="panel-quote" aria-labelledby="tab-quote" hidden={tab !== "quote"}>
          <QuoteForm prefill={prefill} />
        </div>
      </div>
    </div>
  );
}

function ProjectFields({ prefill }: { prefill: Prefill }) {
  const city = prefill.city && (CITIES as readonly string[]).includes(prefill.city) ? prefill.city : undefined;
  const budget = prefill.budget && (budgetBands as readonly string[]).includes(prefill.budget) ? prefill.budget : undefined;
  return (
    <div className="grid gap-6">
      <ChoiceField name="sector" label="Project type" options={sectorOptions} required defaultValue={prefill.sector} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="projectType" label="Building / interior scope" placeholder="e.g. G+2 home, showroom, 3D elevation" defaultValue={prefill.type} />
        <SelectField name="city" label="Location / state" options={CITIES} required defaultValue={city} />
        <TextField name="location" label="Plot or locality" placeholder="e.g. Chowkidingee, Dibrugarh" />
        <TextField
          name="areaSqft"
          label="Built-up area (sq ft)"
          inputMode="numeric"
          placeholder="e.g. 2500"
          defaultValue={prefill.area}
          hint="An approximate figure is fine."
        />
      </div>
      <ChoiceField name="budget" label="Budget range" options={budgetBands} required defaultValue={budget} />
      <SelectField name="timeline" label="When do you want to start?" options={TIMELINES} />
    </div>
  );
}

function ContactFields() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <TextField name="name" label="Your name" required autoComplete="name" />
      <TextField name="company" label="Company or family name (optional)" autoComplete="organization" />
      <TextField name="phone" label="Phone / WhatsApp number" type="tel" required autoComplete="tel" placeholder="+91 94355 92093" />
      <TextField name="email" label="Email" type="email" required autoComplete="email" />
      <TextAreaField name="message" label="Anything else we should know?" className="sm:col-span-2" rows={3} />
    </div>
  );
}

const subscribe = () => () => {};

function NextSteps() {
  return (
    <ol className="space-y-2 text-sm">
      <li>1. Our studio reaches out via phone or WhatsApp (+91 94355 92093) to confirm your slot.</li>
      <li>2. Bring plot dimensions or rough sketches if available (free parking at Chowkidingee).</li>
      <li>3. We discuss layouts, soil testing, 3D elevation options and next steps.</li>
    </ol>
  );
}

function SiteVisitForm({ prefill }: { prefill: Prefill }) {
  const form = useEnquiryForm(submitSiteVisit, siteVisitSchema);
  const [step, setStep] = useState<1 | 2>(1);
  const topRef = useRef<HTMLDivElement>(null);
  // Only computed in the browser, so the prerendered page never depends on the current date.
  const minDate = useSyncExternalStore(subscribe, () => earliestVisitDate(), () => undefined);

  const goTo = (next: 1 | 2) => {
    setStep(next);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      topRef.current?.focus({ preventScroll: true });
    });
  };

  if (form.state.status === "success") {
    return (
      <SuccessPanel
        reference={form.state.ref}
        title="Your site visit request is in."
        actions={
          <>
            <ButtonLink href="/projects" variant="dark">
              Browse our projects
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              Back to home
            </ButtonLink>
          </>
        }
      >
        <NextSteps />
      </SuccessPanel>
    );
  }

  return (
    <div ref={topRef} tabIndex={-1} className="scroll-mt-28 rounded-[var(--radius-card)] bg-white p-6 outline-none sm:p-10">
      <div className="flex items-center gap-3" aria-hidden="true">
        {[1, 2].map((n) => (
          <div key={n} className="flex flex-1 items-center gap-3">
            <span
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-300",
                step >= n ? "bg-ink text-white" : "bg-canvas text-muted",
              )}
            >
              {n}
            </span>
            <span className={cn("text-sm font-semibold", step >= n ? "text-ink" : "text-muted")}>{n === 1 ? "Your project" : "Date and contact"}</span>
            {n === 1 && (
              <span className="h-px flex-1 overflow-hidden bg-line">
                <motion.span className="block h-full bg-ink" initial={false} animate={{ width: step === 2 ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Step {step} of 2: {step === 1 ? "Your project" : "Date and contact details"}
      </p>

      <FormFrame label="Consultation enquiry" errors={form.errors} onSubmit={form.onSubmit} onChange={form.onChange} className="mt-8">
        <div hidden={step !== 1}>
          {/* Kept mounted on step 2: these values are submitted with the form. */}
          <motion.div initial={false} animate={step === 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <ProjectFields prefill={prefill} />
          </motion.div>
          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={(e) => {
                if (form.validate(e.currentTarget.form!, projectSchema)) goTo(2);
              }}
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-6 font-semibold text-white hover:bg-ink-soft"
            >
              Continue
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <div hidden={step !== 2}>
          <motion.div initial={false} animate={step === 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField name="date" label="Preferred date" type="date" required min={minDate} hint="Mon–Sat (10 AM–6 PM) or Sun (12 PM–6 PM). Confirmed via call/WhatsApp." />
            </div>
            <ChoiceField name="slot" label="Preferred time" options={SLOTS} required />
            <ContactFields />
            <ConsentField />
            <FormAlert message={form.message} />
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => goTo(1)} className="inline-flex items-center gap-2 font-semibold text-ink-soft hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to project details
              </button>
              <SubmitButton pending={form.pending}>Send consultation request</SubmitButton>
            </div>
          </motion.div>
        </div>
      </FormFrame>
    </div>
  );
}

function QuoteForm({ prefill }: { prefill: Prefill }) {
  const form = useEnquiryForm(submitQuote, quoteSchema);

  if (form.state.status === "success") {
    return (
      <SuccessPanel
        reference={form.state.ref}
        title="Thanks. Your estimate enquiry is in."
        actions={
          <ButtonLink href="/process-quality" variant="dark">
            See how we work
          </ButtonLink>
        }
      >
        <p className="text-sm">
          Our team will review your project brief and reach out via phone or WhatsApp (+91 94355 92093) to discuss
          drawings, soil testing and estimation.
        </p>
      </SuccessPanel>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
      <FormFrame label="Request a quote" errors={form.errors} onSubmit={form.onSubmit} onChange={form.onChange} className="grid gap-8">
        <ProjectFields prefill={prefill} />
        <ChoiceField name="scope" label="Services you need" options={SCOPES} multiple required />
        <div className="border-t border-line pt-8">
          <ContactFields />
        </div>
        <ConsentField />
        <FormAlert message={form.message} />
        <div className="flex justify-end">
          <SubmitButton pending={form.pending}>Send quote request</SubmitButton>
        </div>
      </FormFrame>
    </div>
  );
}
