// Sector overviews aligned with Griha Design & Construction's verified scope.

export type SectorSlug = "residential" | "commercial" | "interiors";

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
    slug: "residential",
    title: "Residential",
    short: "Homes planned, constructed, altered and finished under one registered practice.",
    headline: "Functional, considered homes shaped from planning through finishing.",
    intro:
      "From architectural layouts and technical consultancy to building construction, alterations, interior design and fitted kitchens, we bring design and execution together for residential spaces in Dibrugarh and surrounding areas.",
    image: "/images/residential-green.jpg",
    imageAlt: "Placeholder architectural visual for residential projects",
    builds: [
      "Independent homes & residences",
      "Building additions & alterations",
      "Repair & maintenance works",
      "Interior decoration & layouts",
      "Painting, plastering, tiling & flooring",
      "Doors, windows, frames & fitted kitchens",
    ],
    capabilities: [
      {
        title: "Architecture & Consultancy",
        text: "Architectural and engineering activities and related technical consultancy tailored to your plot and living needs.",
      },
      {
        title: "Construction & Alterations",
        text: "Building construction on own-account or fee/contract basis, alongside alteration, addition and repair works.",
      },
      {
        title: "Finishing & Fitted Elements",
        text: "Plastering, painting, tiling, ceiling completion, and installation of doors, windows, frames and fitted kitchens.",
      },
    ],
    facts: [
      { value: "Design-led", label: "Functional spatial planning" },
      { value: "7 Scopes", label: "Integrated service areas" },
      { value: "Dibrugarh", label: "Chowkidingee, Assam" },
    ],
  },
  {
    slug: "commercial",
    title: "Commercial",
    short: "Commercial buildings, civil works and interior completion delivered with design clarity.",
    headline: "Practical commercial spaces supported by engineering and finishing execution.",
    intro:
      "We support commercial building construction, civil engineering activities, alterations and complete interior finishing—combining technical consultancy with reliable site coordination.",
    image: "/images/office-tower.jpg",
    imageAlt: "Placeholder architectural visual for commercial buildings",
    builds: [
      "Commercial building construction",
      "Civil engineering project works",
      "Specialised construction activities",
      "Interior partitions, ceilings & flooring",
      "Glazing, plastering & painting",
      "Doors, windows & commercial fit-outs",
    ],
    capabilities: [
      {
        title: "Engineering & Technical Consultancy",
        text: "Architectural, engineering and specialised technical planning aligned to operational requirements.",
      },
      {
        title: "Civil & Building Execution",
        text: "Contract building construction and supporting civil engineering activities managed under one enterprise.",
      },
      {
        title: "Commercial Completion",
        text: "Ceilings, wall coverings, partitions, glazing, flooring, tiling and building finishing works.",
      },
    ],
    facts: [
      { value: "UDYAM", label: "UDYAM-AS-10-0056195" },
      { value: "Micro", label: "Registered Services Enterprise" },
      { value: "2025", label: "Established 23 March 2025" },
    ],
  },
  {
    slug: "interiors",
    title: "Interiors & Finishing",
    short: "Specialised interior design, surface completion, joinery and fitted kitchens.",
    headline: "Interior spaces detailed for comfort, durability and clean execution.",
    intro:
      "Our interior and finishing capabilities span interior decoration and specialised design through ceilings, wall coverings, partitions, flooring, tiling, painting, doors, windows and fitted kitchens.",
    image: "/images/office-lobby.jpg",
    imageAlt: "Placeholder architectural visual for interior design and finishing",
    builds: [
      "Interior decoration & styling",
      "Specialised design activities",
      "Ceilings, partitions & wall coverings",
      "Flooring, tiling & surface finishes",
      "Interior/exterior painting & plastering",
      "Fitted kitchens, doors, windows & frames",
    ],
    capabilities: [
      {
        title: "Interior Design Planning",
        text: "Coordinated interior layouts, material palettes and specialised design detailing.",
      },
      {
        title: "Completion & Surface Trades",
        text: "Plastering, painting, glazing, decorating, ceilings, partitions, flooring and tiling.",
      },
      {
        title: "Doors, Windows & Kitchens",
        text: "Precision installation of doors, windows, frames and fitted kitchens of wood or other materials.",
      },
    ],
    facts: [
      { value: "Interiors", label: "NIC 74102 & 74109" },
      { value: "Finishing", label: "NIC 43301 / 43302 / 43303" },
      { value: "One Roof", label: "Design through installation" },
    ],
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
