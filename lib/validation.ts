import { z } from "zod";
import { budgetBands } from "@/lib/estimator";

// Shared by the browser (instant feedback) and the server actions (the real check).

export const SECTORS = ["commercial", "industrial", "residential"] as const;
export const CITIES = ["Pune", "Mumbai", "Bengaluru", "Hyderabad", "Ahmedabad", "Other"] as const;
export const TIMELINES = ["Within 3 months", "3 to 6 months", "6 to 12 months", "Just exploring"] as const;
export const SLOTS = ["10:00 to 12:00", "12:00 to 14:00", "14:00 to 16:00", "16:00 to 18:00"] as const;
export const SCOPES = [
  "General contracting",
  "Design and build",
  "Turnkey delivery",
  "Project management",
  "Interior fit-out",
  "Renovation or retrofit",
] as const;
export const VENDOR_CATEGORIES = [
  "Civil subcontractor",
  "MEP subcontractor",
  "Façade and glazing",
  "Interiors and joinery",
  "Material supplier",
  "Equipment hire",
  "Consultant",
] as const;

const required = (label: string) => z.string().trim().min(1, `Please enter ${label}.`);

export const phone = z
  .string()
  .trim()
  .min(1, "Please enter a phone number.")
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(\+91|0)?[0-9]{10}$/.test(v), "Enter a 10-digit Indian mobile number.");

export const email = z.string().trim().min(1, "Please enter an email address.").pipe(z.email("Enter a valid email address."));

const optionalText = (max = 500) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional().or(z.literal(""));

const areaSqft = z
  .string()
  .trim()
  .optional()
  .refine((v) => !v || (/^\d+$/.test(v.replace(/,/g, "")) && Number(v.replace(/,/g, "")) >= 500), "Enter the area in sq ft (500 or more).");

const consent = z.literal("on", { error: "Please agree so we can contact you about this enquiry." });

/** Step 1 of the site-visit booking, and the project half of a quote request. */
export const projectSchema = z.object({
  sector: z.enum(SECTORS, { error: "Choose a sector." }),
  projectType: optionalText(80),
  city: z.enum(CITIES, { error: "Choose a city." }),
  location: optionalText(120),
  areaSqft,
  budget: z.enum(budgetBands, { error: "Choose a budget range." }),
  timeline: z.enum(TIMELINES).optional().or(z.literal("")),
});

export const contactPersonSchema = z.object({
  name: required("your name").max(80),
  company: required("your company").max(120),
  phone,
  email,
  message: optionalText(1000),
  consent,
});

/** Earliest bookable date: two working days ahead (Sundays are not working days), in India time. */
export function earliestVisitDate(now = new Date()) {
  const ist = new Date(now.getTime() + (5.5 * 60 + now.getTimezoneOffset()) * 60000);
  const d = new Date(Date.UTC(ist.getFullYear(), ist.getMonth(), ist.getDate()));
  let added = 0;
  while (added < 2) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() !== 0) added++;
  }
  return d.toISOString().slice(0, 10);
}

export const visitSlotSchema = z.object({
  date: z
    .string()
    .min(1, "Choose a date.")
    .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v), "Choose a date.")
    .refine((v) => new Date(`${v}T00:00:00Z`).getUTCDay() !== 0, "Site visits are not available on Sundays.")
    .refine((v) => v >= earliestVisitDate(), "Choose a date at least two working days from today."),
  slot: z.enum(SLOTS, { error: "Choose a time slot." }),
});

export const siteVisitSchema = projectSchema.extend(visitSlotSchema.shape).extend(contactPersonSchema.shape);

export const quoteSchema = projectSchema.extend(contactPersonSchema.shape).extend({
  scope: z.array(z.enum(SCOPES)).min(1, "Choose at least one service."),
});

export const contactSchema = z
  .object({
    name: required("your name").max(80),
    reach: required("a phone number or email").max(120),
    message: required("a message").min(10, "Tell us a little more (10 characters or more).").max(1500),
  })
  .refine((v) => email.safeParse(v.reach).success || phone.safeParse(v.reach).success, {
    path: ["reach"],
    message: "Enter a valid email address or a 10-digit phone number.",
  });

export const vendorSchema = z.object({
  company: required("the company name").max(120),
  contactName: required("a contact name").max(80),
  phone,
  email,
  category: z.enum(VENDOR_CATEGORIES, { error: "Choose a category." }),
  cities: z.array(z.enum(CITIES)).optional(),
  years: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || (/^\d+$/.test(v) && Number(v) <= 100), "Enter years as a number."),
  gstin: z
    .string()
    .trim()
    .toUpperCase()
    .optional()
    .refine((v) => !v || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v), "Enter a valid 15-character GSTIN."),
  message: optionalText(1000),
  consent,
});

export const brochureSchema = z.object({
  name: required("your name").max(80),
  phone,
  company: optionalText(120),
  email: z.string().trim().optional().refine((v) => !v || z.email().safeParse(v).success, "Enter a valid email address."),
});

export type EnquiryType = "site-visit" | "quote" | "contact" | "vendor" | "brochure";

export const schemas = {
  "site-visit": siteVisitSchema,
  quote: quoteSchema,
  contact: contactSchema,
  vendor: vendorSchema,
  brochure: brochureSchema,
} as const;

const arrayFields = new Set(["scope", "cities"]);

/** Turns FormData into a plain object, collecting multi-value fields into arrays. */
export function formDataToObject(fd: FormData) {
  const out: Record<string, string | string[]> = {};
  for (const key of new Set(fd.keys())) {
    if (key.startsWith("$ACTION")) continue;
    if (arrayFields.has(key)) out[key] = fd.getAll(key).map(String);
    else out[key] = String(fd.get(key) ?? "");
  }
  for (const key of arrayFields) if (!(key in out)) out[key] = [];
  return out;
}

export type FieldErrors = Record<string, string>;

/** Flattens zod issues to one message per field. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export type FormState =
  | { status: "idle" }
  | { status: "error"; errors: FieldErrors; message?: string }
  | { status: "success"; ref: string };

export const initialFormState: FormState = { status: "idle" };
