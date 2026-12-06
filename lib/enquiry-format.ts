import type { Enquiry } from "@/lib/enquiries";

export const TYPE_LABELS: Record<string, string> = {
  "site-visit": "Site visit",
  quote: "Quote",
  contact: "Contact",
  vendor: "Vendor",
  brochure: "Brochure",
};

const str = (v: unknown) => (v === undefined || v === null ? "" : Array.isArray(v) ? v.join(", ") : String(v));

/** The few fields the team needs at a glance, whatever the enquiry type. */
export function summarise(e: Enquiry) {
  const p = e.payload;
  const name = str(p.name || p.contactName);
  const company = str(p.company);
  const phone = str(p.phone);
  const email = str(p.email);
  const reach = str(p.reach);
  let details = "";
  switch (e.type) {
    case "site-visit":
      details = [p.sector, p.city, p.budget, p.date && `${str(p.date)} ${str(p.slot)}`].filter(Boolean).map(str).join(" · ");
      break;
    case "quote":
      details = [p.sector, p.city, p.budget, str(p.scope)].filter(Boolean).map(str).join(" · ");
      break;
    case "vendor":
      details = [p.category, str(p.cities)].filter(Boolean).map(str).join(" · ");
      break;
    case "contact":
      details = str(p.message).slice(0, 90);
      break;
    case "brochure":
      details = "Downloaded the company profile";
      break;
  }
  return { name, company, phone, email, reach, details };
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

const FIELD_LABELS: Record<string, string> = {
  sector: "Sector",
  projectType: "Building type",
  city: "City",
  location: "Site location",
  areaSqft: "Built-up area (sq ft)",
  budget: "Budget",
  timeline: "Start",
  date: "Visit date",
  slot: "Visit time",
  name: "Name",
  contactName: "Contact person",
  company: "Company",
  phone: "Phone",
  email: "Email",
  reach: "Phone or email",
  message: "Message",
  scope: "Services",
  category: "Category",
  cities: "Cities",
  years: "Years in business",
  gstin: "GSTIN",
};

export function payloadEntries(payload: Record<string, unknown>) {
  return Object.entries(payload)
    .filter(([, v]) => str(v) !== "")
    .map(([k, v]) => ({ key: k, label: FIELD_LABELS[k] ?? k, value: str(v) }));
}

/** RFC 4180 CSV, with a guard against spreadsheet formula injection. */
export function toCsv(rows: Enquiry[]) {
  const keys = Array.from(new Set(rows.flatMap((r) => Object.keys(r.payload))));
  const header = ["ref", "created_at", "type", "status", ...keys];
  const cell = (v: unknown) => {
    let s = str(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = rows.map((r) => [r.ref, r.created_at, r.type, r.status, ...keys.map((k) => r.payload[k])].map(cell).join(","));
  return [header.map(cell).join(","), ...lines].join("\r\n");
}
