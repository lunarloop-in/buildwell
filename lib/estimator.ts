// Indicative residential, commercial & interior cost estimator for Assam, Arunachal Pradesh & Nagaland.
import type { SectorSlug } from "@/content/sectors";

export const baseRates: Record<SectorSlug, { min: number; max: number; types: string[] }> = {
  residential: {
    min: 1900,
    max: 3200,
    types: ["Independent home", "Duplex residence", "Apartment / multi-unit", "Renovation / extension"],
  },
  commercial: {
    min: 2200,
    max: 3800,
    types: ["Retail showroom", "Commercial office", "Clinic / healthcare", "Mixed-use building"],
  },
  interiors: {
    min: 950,
    max: 2100,
    types: ["Home interiors", "Office / showroom fit-out", "3D elevation + interiors", "Turnkey renovation"],
  },
};

export const specLevels = [
  { id: "standard", label: "Standard", factor: 1, note: "Functional finishes, durable standard materials" },
  { id: "premium", label: "Premium", factor: 1.25, note: "Upgraded glazing, stone/timber accents & modular joinery" },
  { id: "luxury", label: "Bespoke", factor: 1.55, note: "Custom architectural facade, designer lighting & finishes" },
] as const;

export type SpecLevel = (typeof specLevels)[number]["id"];

export const cityFactors: Record<string, number> = {
  Dibrugarh: 1,
  "Assam (Other)": 1.04,
  "Arunachal Pradesh": 1.12,
  Nagaland: 1.1,
};

export const budgetBands = ["Under ₹25 L", "₹25–75 L", "₹75 L–2 Cr", "₹2 Cr+"] as const;

export type EstimateInput = {
  sector: SectorSlug;
  areaSqft: number;
  spec: SpecLevel;
  city: string;
};

export function estimate({ sector, areaSqft, spec, city }: EstimateInput) {
  const base = baseRates[sector];
  const specFactor = specLevels.find((s) => s.id === spec)?.factor ?? 1;
  const cityFactor = cityFactors[city] ?? 1;
  const rateMin = Math.round((base.min * specFactor * cityFactor) / 50) * 50;
  const rateMax = Math.round((base.max * specFactor * cityFactor) / 50) * 50;
  const totalMin = rateMin * areaSqft;
  const totalMax = rateMax * areaSqft;
  const months = estimateMonths(sector, areaSqft);
  return { rateMin, rateMax, totalMin, totalMax, months, budgetBand: toBudgetBand((totalMin + totalMax) / 2) };
}

function estimateMonths(sector: SectorSlug, area: number) {
  if (sector === "interiors") return Math.min(12, Math.max(3, Math.round(area / 1200) + 2));
  const perMonth = sector === "commercial" ? 1200 : 800;
  const raw = Math.max(6, Math.round(area / perMonth) + 4);
  return Math.min(raw, 30);
}

export function toBudgetBand(rupees: number): (typeof budgetBands)[number] {
  const lakhs = rupees / 1e5;
  if (lakhs < 25) return budgetBands[0];
  if (lakhs < 75) return budgetBands[1];
  if (lakhs < 200) return budgetBands[2];
  return budgetBands[3];
}

/** Formats rupees in lakh or crore, e.g. ₹1.4 Cr or ₹45 L. */
export function formatRupees(rupees: number) {
  if (rupees >= 1e7) {
    const cr = rupees / 1e7;
    return `₹${cr >= 100 ? Math.round(cr).toLocaleString("en-IN") : cr.toFixed(1)} Cr`;
  }
  return `₹${Math.round(rupees / 1e5).toLocaleString("en-IN")} L`;
}
