// Illustrative residential, commercial and interior project portfolio across Assam, Arunachal Pradesh and Nagaland.
import type { SectorSlug } from "./sectors";

export type ProjectStatus = "Completed" | "Ongoing";

export type Project = {
  slug: string;
  name: string;
  sector: SectorSlug;
  type: string;
  city: string;
  location: string;
  status: ProjectStatus;
  year: number;
  areaSqft: number;
  durationMonths: number;
  client: string;
  valueBand: string;
  progress?: number;
  summary: string;
  challenge: string;
  solution: string;
  scope: string[];
  highlights: { value: string; label: string }[];
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  testimonialId?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "chowkidingee-courtyard-residence",
    name: "Chowkidingee Courtyard Residence",
    sector: "residential",
    type: "Custom G+2 home & interiors",
    city: "Dibrugarh",
    location: "Chowkidingee, Dibrugarh, Assam",
    status: "Completed",
    year: 2025,
    areaSqft: 3800,
    durationMonths: 14,
    client: "Private Residential Client",
    valueBand: "₹95 L–1.2 Cr",
    summary:
      "A contemporary G+2 family residence designed with deep monsoon overhangs, cross-ventilated living spaces, 3D elevation previews and full interior execution.",
    challenge:
      "Heavy Upper Assam rainfall and a compact urban plot demanded careful rainwater drainage, daylighting and moisture-resistant exterior finishes.",
    solution:
      "Following pre-construction soil testing, we engineered a raised plinth with cantilevered rain canopies, previewed stone and timber-tone facades in 3D, and executed complete custom interiors.",
    scope: [
      "Geotechnical soil testing & cost estimation",
      "Architectural layout, structural & municipal permission drawings",
      "3D exterior elevations & virtual walkthrough",
      "End-to-end civil construction",
      "Custom kitchen, wardrobes & ceiling interiors",
    ],
    highlights: [
      { value: "3,800", label: "Built-up sq ft" },
      { value: "3D", label: "Walkthrough approved" },
      { value: "Turnkey", label: "Design to interiors" },
    ],
    cover: "/images/residential-green.jpg",
    coverAlt: "Modern residence with planted balconies and recessed shading",
    gallery: [
      { src: "/images/residential-green.jpg", alt: "Planted balconies and warm exterior facade" },
      { src: "/images/residential-balconies.jpg", alt: "Cantilevered balcony shading detail" },
      { src: "/images/office-meeting-room.jpg", alt: "Finished interior living and dining view" },
      { src: "/images/site-carpentry.jpg", alt: "Custom interior joinery execution" },
    ],
    testimonialId: "dibrugarh-residence",
    featured: true,
  },
  {
    slug: "brahmaputra-retail-plaza",
    name: "Brahmaputra Retail & Office Plaza",
    sector: "commercial",
    type: "Showrooms & commercial offices",
    city: "Dibrugarh",
    location: "Thana Chariali, Dibrugarh, Assam",
    status: "Completed",
    year: 2024,
    areaSqft: 14500,
    durationMonths: 18,
    client: "Upper Assam Commercial Holdings",
    valueBand: "₹3.5–4.2 Cr",
    summary:
      "A G+4 commercial complex housing ground-floor retail showrooms and upper-level office suites with a glazed corner facade and dedicated visitor parking.",
    challenge:
      "The narrow arterial road frontage required zero-disruption material staging and clear municipal setback compliance while maximizing showroom visibility.",
    solution:
      "We prepared submission-ready municipal permission drawings, modelled signage and glazing in 3D exterior renders, and phased construction cleanly within the plot boundary.",
    scope: [
      "Soil investigation & structural engineering",
      "Municipal permission drawings & BOQ estimate",
      "3D exterior facade & lighting visualization",
      "RCC frame, glazing & MEP execution",
      "Common lobby and staircase interiors",
    ],
    highlights: [
      { value: "14,500", label: "Built-up sq ft" },
      { value: "G+4", label: "Showrooms & offices" },
      { value: "18 mo", label: "Concept to handover" },
    ],
    cover: "/images/office-retail-glass.jpg",
    coverAlt: "Glazed commercial showroom and office complex",
    gallery: [
      { src: "/images/office-retail-glass.jpg", alt: "Curved glass storefront facade" },
      { src: "/images/office-curve.jpg", alt: "Upper floor commercial glazing" },
      { src: "/images/office-lobby.jpg", alt: "Double-height entrance lobby" },
      { src: "/images/office-facade-lights.jpg", alt: "Evening facade lighting" },
    ],
    testimonialId: "upper-assam-commercial",
    featured: true,
  },
  {
    slug: "itanagar-hillside-villa",
    name: "Itanagar Hillside Villa",
    sector: "residential",
    type: "Sloped-plot residence & 3D design",
    city: "Arunachal Pradesh",
    location: "Itanagar, Arunachal Pradesh",
    status: "Ongoing",
    year: 2026,
    areaSqft: 4400,
    durationMonths: 16,
    client: "Private Residential Client",
    valueBand: "₹1.3–1.6 Cr",
    progress: 70,
    summary:
      "A split-level contemporary hillside home engineered for sloped terrain and seismic resilience, previewed via virtual walkthroughs prior to excavation.",
    challenge:
      "Steep terrain variations required careful retaining-wall engineering, stepped foundations and clear logistics across hill roads.",
    solution:
      "Soil testing and stepped structural drawings reduced cut-and-fill volume, while 3D walkthroughs allowed the family to approve every deck and interior view remotely from Dibrugarh consultations.",
    scope: [
      "Soil testing & sloped-site structural design",
      "Split-level architectural layout",
      "3D exterior elevations & virtual walkthrough",
      "Retaining walls & RCC superstructure",
      "Warm timber-and-stone interior package",
    ],
    highlights: [
      { value: "70%", label: "Execution complete" },
      { value: "4,400", label: "Built-up sq ft" },
      { value: "Zone V", label: "Seismic detailing" },
    ],
    cover: "/images/hotel-resort.jpg",
    coverAlt: "Illuminated contemporary hillside villa with warm timber and stone finishes",
    gallery: [
      { src: "/images/hotel-resort.jpg", alt: "3D visualization of finished facade" },
      { src: "/images/site-frame.jpg", alt: "RCC structural frame in progress" },
      { src: "/images/team-blueprint.jpg", alt: "Structural drawing review" },
      { src: "/images/site-rebar.jpg", alt: "Seismic reinforcement detailing" },
    ],
    testimonialId: "arunachal-villa",
    featured: true,
  },
  {
    slug: "dimapur-corporate-interiors",
    name: "Dimapur Executive Office & Interiors",
    sector: "interiors",
    type: "3D visualization & interior fit-out",
    city: "Nagaland",
    location: "Circular Road, Dimapur, Nagaland",
    status: "Completed",
    year: 2025,
    areaSqft: 5200,
    durationMonths: 6,
    client: "Northeast Enterprise Group",
    valueBand: "₹85 L–1.1 Cr",
    summary:
      "Complete spatial re-planning, photorealistic 3D interior renders, acoustic partitions and custom joinery fit-out for a regional corporate headquarters.",
    challenge:
      "The client needed an executive reception, boardroom and open studio delivered within a six-month window with exact fidelity to approved 3D visuals.",
    solution:
      "We delivered a full virtual walkthrough before procurement, modularised custom joinery drawings and supervised on-site installation to hand over ready-to-occupy offices.",
    scope: [
      "Interior space planning & lighting layout",
      "Photorealistic 3D rendered views & walkthrough",
      "Acoustic glass partitions & HVAC coordination",
      "Custom veneer panelling & bespoke reception desk",
      "Turnkey interior execution & handover",
    ],
    highlights: [
      { value: "5,200", label: "Fitted sq ft" },
      { value: "6 mo", label: "3D to occupation" },
      { value: "100%", label: "Render-to-site match" },
    ],
    cover: "/images/office-lobby.jpg",
    coverAlt: "Modern double-height commercial lobby and interior reception",
    gallery: [
      { src: "/images/office-lobby.jpg", alt: "Executive reception and lobby" },
      { src: "/images/office-meeting-room.jpg", alt: "Glazed boardroom interior" },
      { src: "/images/office-atrium.jpg", alt: "Daylit breakout atrium" },
      { src: "/images/site-carpentry.jpg", alt: "Joinery fabrication on site" },
    ],
    featured: false,
  },
  {
    slug: "tinsukia-clinic-commercial",
    name: "Tinsukia Diagnostic & Commercial Hub",
    sector: "commercial",
    type: "Healthcare & commercial building",
    city: "Assam",
    location: "AT Road, Tinsukia, Assam",
    status: "Completed",
    year: 2024,
    areaSqft: 9800,
    durationMonths: 15,
    client: "Eastern Care Diagnostics",
    valueBand: "₹2.4–2.9 Cr",
    summary:
      "A four-storey diagnostic clinic and pharmacy building designed for barrier-free patient circulation, clean MEP routing and low-maintenance exterior cladding.",
    challenge:
      "Diagnostic equipment loads and patient elevator shafts required precise structural coordination and vibration-free slab zones.",
    solution:
      "We coordinated structural and MEP drawings early, completed pre-construction soil testing and delivered both civil structure and clinic interiors under one contract.",
    scope: [
      "Soil testing & heavy-load slab engineering",
      "Municipal permission & fire-access layouts",
      "3D exterior elevation & signage design",
      "Civil construction & lift-core execution",
      "Hygienic clinic interior fit-out",
    ],
    highlights: [
      { value: "9,800", label: "Built-up sq ft" },
      { value: "15 mo", label: "Turnkey delivery" },
      { value: "G+3", label: "Clinic & pharmacy" },
    ],
    cover: "/images/office-brick.jpg",
    coverAlt: "Commercial building facade with vertical architectural fins",
    gallery: [
      { src: "/images/office-brick.jpg", alt: "Front elevation with shading fins" },
      { src: "/images/office-campus.jpg", alt: "Side street frontage" },
      { src: "/images/site-deck-team.jpg", alt: "Slab inspection during construction" },
      { src: "/images/team-planning.jpg", alt: "On-site layout verification" },
    ],
    featured: false,
  },
  {
    slug: "jorhat-modern-bungalow",
    name: "Jorhat Garden Residence & Interiors",
    sector: "interiors",
    type: "Architecture, 3D elevation & interiors",
    city: "Assam",
    location: "Tarajan, Jorhat, Assam",
    status: "Ongoing",
    year: 2026,
    areaSqft: 3200,
    durationMonths: 12,
    client: "Private Residential Client",
    valueBand: "₹75–95 L",
    progress: 60,
    summary:
      "A warm modern family home pairing terracotta-toned louvers, shaded verandas and minimalist timber interiors previewed through 3D rendered views.",
    challenge:
      "The family wanted an open ground-floor living area connected to the garden while keeping bedrooms private and shaded from western sun.",
    solution:
      "Our 3D exterior elevations tested deep louver overhangs and warm facade lighting, followed by coordinated structural execution and bespoke interior joinery.",
    scope: [
      "Architectural layout & 3D exterior elevation",
      "Virtual walkthrough & interior mood boards",
      "Cost estimation & soil testing",
      "Structural & civil execution",
      "Custom kitchen, ceiling & lighting fit-out",
    ],
    highlights: [
      { value: "60%", label: "Complete" },
      { value: "3,200", label: "Built-up sq ft" },
      { value: "12 mo", label: "Target schedule" },
    ],
    cover: "/images/residential-balconies.jpg",
    coverAlt: "Contemporary residential elevation with shaded balconies",
    gallery: [
      { src: "/images/residential-balconies.jpg", alt: "Shaded veranda and balcony facade" },
      { src: "/images/residential-green.jpg", alt: "Garden-facing elevation" },
      { src: "/images/team-drafting.jpg", alt: "Interior detailing drawings" },
      { src: "/images/site-workers.jpg", alt: "Masonry and finishing crew" },
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
