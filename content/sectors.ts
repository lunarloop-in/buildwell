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
    short: "Custom homes, duplexes and residential buildings designed and built from concept to execution.",
    headline: "Homes designed around your plot, climate and daily life.",
    intro:
      "We handle residential projects across Dibrugarh, Assam, Arunachal Pradesh and Nagaland—starting from soil testing, architectural layouts and municipal permission drawings through 3D exterior elevations, interiors and complete construction.",
    image: "/images/residential-green.jpg",
    imageAlt: "Modern residential building with planted balconies and warm façade",
    builds: [
      "Independent homes & bungalows",
      "Duplex & multi-storey residences",
      "Apartment & residential blocks",
      "Hill-terrain & sloped-plot homes",
      "Compound walls & site development",
      "Renovations & vertical extensions",
    ],
    capabilities: [
      {
        title: "Layouts & municipal approvals",
        text: "Vastu-conscious floor plans, structural drawings and municipal permission drawings prepared under one roof.",
      },
      {
        title: "Soil testing & cost clarity",
        text: "Pre-construction soil testing and transparent cost estimates before foundation work starts.",
      },
      {
        title: "3D views before construction",
        text: "3D exterior elevations and virtual walkthroughs so your family sees every facade and room early.",
      },
    ],
    facts: [
      { value: "4.6★", label: "Google rating (11 reviews)" },
      { value: "3", label: "States served" },
      { value: "End-to-end", label: "Concept to execution" },
    ],
  },
  {
    slug: "commercial",
    title: "Commercial",
    short: "Showrooms, offices, clinics and commercial complexes planned for practical operations and reliable delivery.",
    headline: "Commercial spaces built for clear circulation, light and lasting value.",
    intro:
      "From urban commercial buildings and retail showrooms in Dibrugarh to offices and hospitality spaces across Upper Assam, Arunachal Pradesh and Nagaland, we align structural engineering, statutory drawings, 3D visuals and turnkey site execution.",
    image: "/images/office-tower.jpg",
    imageAlt: "Contemporary commercial building facade against clear sky",
    builds: [
      "Commercial & office buildings",
      "Retail showrooms & storefronts",
      "Clinics & healthcare centres",
      "Mixed-use ground + upper floors",
      "Hospitality & guest houses",
      "Commercial interior fit-outs",
    ],
    capabilities: [
      {
        title: "Structural & municipal compliance",
        text: "Complete structural engineering and submission-ready municipal permission drawings for commercial plots.",
      },
      {
        title: "3D elevation & walkthroughs",
        text: "Photorealistic 3D exterior renders and walkthroughs for branding, signage and stakeholder sign-off.",
      },
      {
        title: "Execution management",
        text: "Coordinated civil, MEP and interior finishing managed reliably to keep your opening schedule intact.",
      },
    ],
    facts: [
      { value: "3D", label: "Elevations & walkthroughs" },
      { value: "BIM/CAD", label: "Coordinated drawings" },
      { value: "Turnkey", label: "Design & construction" },
    ],
  },
  {
    slug: "interiors",
    title: "Interiors & 3D",
    short: "Interior design, 3D exterior elevations, rendered views and virtual walkthroughs executed with precision.",
    headline: "Experience every elevation, finish and room before work begins on site.",
    intro:
      "Good construction starts with clear visualization. Our 3D exterior elevations, rendered views and virtual walkthroughs bridge the gap between drawings and site execution—seamlessly flowing into full interior design and turnkey finishing.",
    image: "/images/office-lobby.jpg",
    imageAlt: "Double-height modern interior lobby with warm architectural finishes",
    builds: [
      "3D exterior elevations",
      "Photorealistic rendered views",
      "Virtual walkthroughs",
      "Residential home interiors",
      "Office & showroom interiors",
      "Custom joinery, lighting & ceilings",
    ],
    capabilities: [
      {
        title: "Virtual walkthroughs",
        text: "Walk through exterior facades, natural lighting and interior layouts in 3D before ordering materials.",
      },
      {
        title: "Material & finish boards",
        text: "Coordinated flooring, false ceilings, cabinetry and façade textures aligned with your budget.",
      },
      {
        title: "Site-ready interior execution",
        text: "Detailed working drawings and supervision so the finished interior matches the approved 3D render.",
      },
    ],
    facts: [
      { value: "3D", label: "Exterior & interior renders" },
      { value: "100%", label: "Execution-aligned specs" },
      { value: "7 days", label: "Studio consultations open" },
    ],
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
