// DEMO RATES: indicative only, not a quotation.
import type { SectorSlug } from "@/content/sectors";

export const baseRates: Record<SectorSlug, { min: number; max: number; types: string[] }> = {
  commercial: {
    min: 3200,
    max: 5500,
    types: ["Office building", "IT / tech park", "Retail or mixed-use", "Hotel"],
  },
  industrial: {
    min: 1800,
    max: 3200,
    types: ["Warehouse (PEB)", "Manufacturing plant", "Cold storage", "Plant expansion"],
  },
  residential: {
    min: 2600,
    max: 4500,
    types: ["Apartment tower", "Gated township", "Premium villas", "Clubhouse"],
  },
};

export const specLevels = [
  { id: "standard", label: "Standard", factor: 1, note: "Functional finishes, standard façade" },
  { id: "premium", label: "Premium", factor: 1.25, note: "Higher-grade finishes and glazing" },
  { id: "luxury", label: "Luxury", factor: 1.6, note: "Bespoke façade, imported finishes" },
] as const;

export type SpecLevel = (typeof specLevels)[number]["id"];

export const cityFactors: Record<string, number> = {
  Mumbai: 1.15,
  Bengaluru: 1.05,
  Pune: 1,
  Hyderabad: 0.98,
  Ahmedabad: 0.95,
};

export const budgetBands = ["Under ₹5 Cr", "₹5–25 Cr", "₹25–100 Cr", "₹100 Cr+"] as const;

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
  const perMonth = sector === "industrial" ? 60000 : sector === "commercial" ? 22000 : 18000;
  const raw = Math.max(6, Math.round(area / perMonth) + 4);
  return Math.min(raw, 40);
}

export function toBudgetBand(rupees: number): (typeof budgetBands)[number] {
  const cr = rupees / 1e7;
  if (cr < 5) return budgetBands[0];
  if (cr < 25) return budgetBands[1];
  if (cr < 100) return budgetBands[2];
  return budgetBands[3];
}

/** Formats rupees in lakh or crore, e.g. ₹12.4 Cr or ₹85 L. */
export function formatRupees(rupees: number) {
  if (rupees >= 1e7) {
    const cr = rupees / 1e7;
    return `₹${cr >= 100 ? Math.round(cr).toLocaleString("en-IN") : cr.toFixed(1)} Cr`;
  }
  return `₹${Math.round(rupees / 1e5).toLocaleString("en-IN")} L`;
}
