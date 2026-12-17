// Selected-project gallery templates for Griha Design & Construction.
// Pre-publication note: Representative placeholder visuals are clearly marked for replacement
// with approved project photographs and renders before launch. No fake client names or project counts.

import type { SectorSlug } from "./sectors";

export type Project = {
  slug: string;
  name: string;
  sector: SectorSlug;
  type: string;
  city: string;
  location: string;
  placeholderLabel: string;
  summary: string;
  designFocus: string;
  executionNotes: string;
  scope: string[];
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "residential-architecture-construction",
    name: "Contemporary Residential Residence",
    sector: "residential",
    type: "Architecture, Construction & Interiors",
    city: "Dibrugarh",
    location: "Dibrugarh, Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Design-led residential planning and building construction integrating functional room layouts, daylighting and coordinated interior finishes.",
    designFocus:
      "Planning functional living spaces, natural ventilation and practical circulation suited to residential plots in Dibrugarh.",
    executionNotes:
      "Coordinated from architectural and engineering consultancy through structural construction, plastering, painting, flooring and fitted elements.",
    scope: [
      "Architecture & Consultancy",
      "Building Construction",
      "Interior Design",
      "Completion & Finishing",
    ],
    cover: "/images/residential-green.jpg",
    coverAlt: "Placeholder architectural visual for contemporary residential residence",
    gallery: [
      { src: "/images/residential-green.jpg", alt: "Placeholder exterior visual — replace with approved photo" },
      { src: "/images/residential-balconies.jpg", alt: "Placeholder facade detail — replace with approved photo" },
      { src: "/images/site-carpentry.jpg", alt: "Placeholder interior joinery visual — replace with approved photo" },
    ],
    featured: true,
  },
  {
    slug: "interior-design-fitted-kitchen",
    name: "Residential Interior & Fitted Kitchen",
    sector: "interiors",
    type: "Interior Design & Fitted Elements",
    city: "Dibrugarh",
    location: "Dibrugarh, Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Interior decoration, specialised design planning, ceiling and wall finishing, and installation of fitted kitchen elements and door frames.",
    designFocus:
      "Balancing storage efficiency, durable surface materials and clean visual lines across living, dining and kitchen zones.",
    executionNotes:
      "Executed across interior completion works—partitions, false ceilings, tiling, painting—and fitted kitchen and door/window installations.",
    scope: [
      "Interior Design",
      "Completion & Finishing",
      "Doors, Windows & Fitted Elements",
    ],
    cover: "/images/office-meeting-room.jpg",
    coverAlt: "Placeholder interior visual for residential interior and fitted kitchen scope",
    gallery: [
      { src: "/images/office-meeting-room.jpg", alt: "Placeholder interior space — replace with approved photo" },
      { src: "/images/site-carpentry.jpg", alt: "Placeholder woodwork and kitchen fitting — replace with approved photo" },
      { src: "/images/office-lobby.jpg", alt: "Placeholder ceiling and lighting finish — replace with approved photo" },
    ],
    featured: true,
  },
  {
    slug: "commercial-building-finishing",
    name: "Commercial Space & Facade Works",
    sector: "commercial",
    type: "Building Construction & Completion",
    city: "Assam",
    location: "Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Fee/contract building construction and commercial completion works including glazing, partitions, flooring and exterior/interior painting.",
    designFocus:
      "Clear spatial zoning, accessible entryways and durable exterior glazing and surface finishes for everyday commercial use.",
    executionNotes:
      "Encompasses structural building works, civil coordination, plastering, glazing, tiling and door/window installation.",
    scope: [
      "Architecture & Consultancy",
      "Building Construction",
      "Civil Engineering",
      "Completion & Finishing",
    ],
    cover: "/images/office-retail-glass.jpg",
    coverAlt: "Placeholder commercial building visual for commercial space and facade works",
    gallery: [
      { src: "/images/office-retail-glass.jpg", alt: "Placeholder commercial facade — replace with approved photo" },
      { src: "/images/office-lobby.jpg", alt: "Placeholder interior lobby finish — replace with approved photo" },
      { src: "/images/office-curve.jpg", alt: "Placeholder glazing detail — replace with approved photo" },
    ],
    featured: true,
  },
  {
    slug: "building-alteration-maintenance",
    name: "Building Alteration & Interior Renewal",
    sector: "residential",
    type: "Alteration, Maintenance & Finishing",
    city: "Dibrugarh",
    location: "Dibrugarh, Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Targeted building alteration, structural addition, repair and maintenance paired with fresh plastering, tiling, painting and joinery upgrades.",
    designFocus:
      "Reconfiguring existing floor layouts to improve light, utility and modern comfort while respecting the existing structure.",
    executionNotes:
      "Delivered through systematic alteration works, repair of building surfaces, interior partitions, repainting and window/door replacement.",
    scope: [
      "Alteration & Maintenance",
      "Completion & Finishing",
      "Doors, Windows & Fitted Elements",
    ],
    cover: "/images/residential-balconies.jpg",
    coverAlt: "Placeholder visual for building alteration and finishing works",
    gallery: [
      { src: "/images/residential-balconies.jpg", alt: "Placeholder elevation upgrade — replace with approved photo" },
      { src: "/images/team-drafting.jpg", alt: "Placeholder planning review — replace with approved photo" },
      { src: "/images/site-workers.jpg", alt: "Placeholder site work — replace with approved photo" },
    ],
    featured: false,
  },
  {
    slug: "civil-structural-works",
    name: "Civil & Structural Project Works",
    sector: "commercial",
    type: "Civil Engineering & Construction",
    city: "Assam",
    location: "Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Civil engineering project execution, structural framing and specialised construction activities supporting residential and commercial sites.",
    designFocus:
      "Sound engineering coordination, site drainage planning and reliable structural execution aligned with architectural drawings.",
    executionNotes:
      "Covers foundation works, reinforced concrete framing, specialised construction tasks and masonry preparation for finishing.",
    scope: [
      "Architecture & Consultancy",
      "Civil Engineering",
      "Building Construction",
    ],
    cover: "/images/site-frame.jpg",
    coverAlt: "Placeholder visual for civil engineering and structural construction",
    gallery: [
      { src: "/images/site-frame.jpg", alt: "Placeholder structural frame — replace with approved photo" },
      { src: "/images/site-rebar.jpg", alt: "Placeholder reinforcement work — replace with approved photo" },
      { src: "/images/team-blueprint.jpg", alt: "Placeholder engineering plan review — replace with approved photo" },
    ],
    featured: false,
  },
  {
    slug: "bespoke-interior-decoration",
    name: "Specialised Interior Decoration & Ceilings",
    sector: "interiors",
    type: "Interior Design & Completion",
    city: "Dibrugarh",
    location: "Dibrugarh, Assam",
    placeholderLabel: "Illustrative visual",
    summary:
      "Specialised interior design and completion featuring custom ceilings, wall coverings, partitions, flooring, tiling and interior decorating.",
    designFocus:
      "Cohesive material palettes, considered lighting integration and functional partitioning tailored to client requirements.",
    executionNotes:
      "Completed with precision ceiling and wall finishing, floor tiling, decorative coatings and bespoke wooden or metal frames.",
    scope: [
      "Interior Design",
      "Completion & Finishing",
      "Doors, Windows & Fitted Elements",
    ],
    cover: "/images/office-atrium.jpg",
    coverAlt: "Placeholder visual for specialised interior decoration and ceilings",
    gallery: [
      { src: "/images/office-atrium.jpg", alt: "Placeholder interior atrium — replace with approved photo" },
      { src: "/images/office-meeting-room.jpg", alt: "Placeholder interior partition and ceiling — replace with approved photo" },
      { src: "/images/site-carpentry.jpg", alt: "Placeholder bespoke joinery — replace with approved photo" },
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
