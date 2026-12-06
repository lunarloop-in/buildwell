// DEMO CONTENT
export type SectorSlug = "commercial" | "industrial" | "residential";

export type Sector = {
  slug: SectorSlug;
  title: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  builds: string[];
  capabilities: { title: string; text: string }[];
  facts: { value: string; label: string }[];
};

export const sectors: Sector[] = [
  {
    slug: "commercial",
    title: "Commercial",
    short: "Office campuses, IT parks, retail and hospitality built to Grade-A standards.",
    headline: "Workplaces and destinations that open on the date you announced.",
    intro:
      "Commercial work is where most of our experience sits. We build office towers, technology campuses, retail and mixed-use blocks and hotels, coordinating façades, services and fit-out so tenants can move in on a fixed date.",
    image: "/images/office-tower.jpg",
    imageAlt: "Glass office tower seen from below against a clear sky",
    builds: [
      "Grade-A office towers",
      "IT and technology parks",
      "Retail and mixed-use blocks",
      "Hotels and serviced apartments",
      "Corporate headquarters",
      "Multi-level car parks",
    ],
    capabilities: [
      {
        title: "Façade and envelope",
        text: "Unitised glazing, ACP and stone cladding planned against the structure programme, not after it.",
      },
      {
        title: "Tenant-ready handover",
        text: "Warm-shell or fully fitted floors, with MEP commissioned and documented floor by floor.",
      },
      {
        title: "Phased occupancy",
        text: "We sequence towers and wings so early floors can be leased while the rest are completed.",
      },
    ],
    facts: [
      { value: "110+", label: "Commercial projects" },
      { value: "11M", label: "Sq ft delivered" },
      { value: "24", label: "Months, typical tower" },
    ],
  },
  {
    slug: "industrial",
    title: "Industrial",
    short: "Factories, warehouses and logistics parks engineered for heavy loads and fast starts.",
    headline: "Plants and warehouses designed around your production date.",
    intro:
      "We deliver greenfield factories, pre-engineered warehouses and expansions inside running plants. Our industrial teams work to the tolerances your machinery needs and the shutdown windows your operations allow.",
    image: "/images/industrial-factory.jpg",
    imageAlt: "Large modern industrial building with a roller shutter door",
    builds: [
      "Manufacturing plants",
      "Pre-engineered warehouses",
      "Logistics and fulfilment parks",
      "Cold storage facilities",
      "Plant expansions in running facilities",
      "Utility and process buildings",
    ],
    capabilities: [
      {
        title: "PEB and structural steel",
        text: "Long-span steel structures fabricated off-site and erected in weeks, not months.",
      },
      {
        title: "Heavy-duty flooring",
        text: "Laser-screeded, FM2-grade floors for racking, forklifts and precision machinery.",
      },
      {
        title: "Brownfield execution",
        text: "Work planned around live production, restricted zones and shutdown windows.",
      },
    ],
    facts: [
      { value: "60+", label: "Industrial projects" },
      { value: "7M", label: "Sq ft delivered" },
      { value: "9", label: "Months, typical warehouse" },
    ],
  },
  {
    slug: "residential",
    title: "Residential",
    short: "Apartment towers and gated communities built with the care of a home.",
    headline: "Homes built to a standard buyers can see and developers can sell.",
    intro:
      "For developers, we build high-rise apartment towers, townships and premium villas. Every tower follows the same quality plan, so the 20th floor is finished as carefully as the show flat.",
    image: "/images/residential-green.jpg",
    imageAlt: "Modern apartment tower with planted balconies",
    builds: [
      "High-rise apartment towers",
      "Gated townships",
      "Premium villas",
      "Senior and student living",
      "Clubhouses and amenities",
      "Podium and basement parking",
    ],
    capabilities: [
      {
        title: "Aluminium formwork systems",
        text: "Monolithic construction for speed, consistency and fewer finishing defects.",
      },
      {
        title: "Flat-by-flat quality checks",
        text: "A 120-point inspection on every apartment before it is handed to the developer.",
      },
      {
        title: "RERA-aligned schedules",
        text: "Programmes tied to your registered possession dates, with monthly progress reports.",
      },
    ],
    facts: [
      { value: "30+", label: "Residential projects" },
      { value: "2M", label: "Sq ft delivered" },
      { value: "6,500+", label: "Homes handed over" },
    ],
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
