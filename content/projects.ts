// DEMO CONTENT: all projects, clients and figures are fictional.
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
    slug: "skyline-one-business-park",
    name: "Skyline One Business Park",
    sector: "commercial",
    type: "IT office campus",
    city: "Pune",
    location: "Kharadi, Pune",
    status: "Completed",
    year: 2024,
    areaSqft: 620000,
    durationMonths: 26,
    client: "Kalvara Tech Parks",
    valueBand: "₹250–300 Cr",
    summary:
      "A two-tower technology campus with a shared podium, food court and 1,400 parking bays, delivered for a technology-park developer.",
    challenge:
      "The developer had pre-leased 60% of Tower B to an anchor tenant with a fixed fit-out start date, while Tower A was still being designed.",
    solution:
      "We split the campus into two programmes, prioritised Tower B's structure and façade, and handed over its floors in four phases so fit-out could start while Tower A rose alongside.",
    scope: [
      "Two G+14 office towers with a shared three-level podium",
      "Post-tensioned flat slabs for column-free floor plates",
      "Unitised glass façade with high-performance glazing",
      "MEP coordination in BIM across 1,200 drawings",
      "Landscaped forecourt and rooftop amenity deck",
    ],
    highlights: [
      { value: "9 days", label: "Ahead of handover date" },
      { value: "1.8M", label: "Safe man-hours" },
      { value: "0", label: "Lost-time incidents" },
    ],
    cover: "/images/office-campus.jpg",
    coverAlt: "Curved office campus with long bands of glass",
    gallery: [
      { src: "/images/office-campus.jpg", alt: "Curved façade of the campus" },
      { src: "/images/office-curve.jpg", alt: "Glass curtain wall detail" },
      { src: "/images/office-meeting-room.jpg", alt: "Fitted meeting room with garden views" },
      { src: "/images/office-lobby.jpg", alt: "Double-height entrance lobby" },
    ],
    testimonialId: "kalvara",
    featured: true,
  },
  {
    slug: "meridian-square",
    name: "Meridian Square",
    sector: "commercial",
    type: "Retail and offices",
    city: "Mumbai",
    location: "Thane, Mumbai region",
    status: "Completed",
    year: 2023,
    areaSqft: 380000,
    durationMonths: 22,
    client: "Orvana Realty",
    valueBand: "₹160–190 Cr",
    summary:
      "A mixed-use landmark with three levels of retail, a glass-fronted atrium and six floors of offices above, on a tight urban plot.",
    challenge:
      "The site sat between a busy arterial road and an occupied housing society, with strict limits on noise, deliveries and working hours.",
    solution:
      "We used precast elements and night-time deliveries, set up an acoustic screen along the society boundary and planned crane lifts around school and peak traffic hours.",
    scope: [
      "Basement + G+8 mixed-use building",
      "Three-storey retail atrium with a curved glass front",
      "Office floors handed over as warm shell",
      "Two-level basement with mechanised parking",
      "Façade lighting and signage structure",
    ],
    highlights: [
      { value: "0", label: "Neighbour complaints escalated" },
      { value: "22 mo", label: "Concept to opening" },
      { value: "40%", label: "Precast content" },
    ],
    cover: "/images/office-retail-glass.jpg",
    coverAlt: "Curved glass retail building at street level",
    gallery: [
      { src: "/images/office-retail-glass.jpg", alt: "Glass-fronted retail atrium" },
      { src: "/images/office-atrium.jpg", alt: "Planted atrium and terraces" },
      { src: "/images/office-brick.jpg", alt: "Office block with vertical fins" },
      { src: "/images/office-facade-lights.jpg", alt: "Façade lighting at dusk" },
    ],
    featured: true,
  },
  {
    slug: "aurelia-grand-hotel",
    name: "Aurelia Grand Hotel",
    sector: "commercial",
    type: "Hospitality",
    city: "Bengaluru",
    location: "Whitefield, Bengaluru",
    status: "Ongoing",
    year: 2026,
    areaSqft: 240000,
    durationMonths: 28,
    client: "Sarvaan Hotels",
    valueBand: "₹140–170 Cr",
    progress: 68,
    summary:
      "A 220-key business hotel with a convention centre, rooftop pool and all-day dining, being built for a hospitality group's Bengaluru debut.",
    challenge:
      "Hotel brand standards demand mock-up rooms, strict acoustic ratings and finishes signed off by the operator long before the building is ready.",
    solution:
      "We built two full mock-up rooms on site in month six, locked finishes early with the operator and are now repeating the approved room floor by floor.",
    scope: [
      "G+12 hotel tower with 220 keys",
      "1,200-seat convention and banquet block",
      "Rooftop pool, spa and fitness centre",
      "Back-of-house, kitchens and laundry",
      "Brand-standard guestroom fit-out",
    ],
    highlights: [
      { value: "68%", label: "Complete" },
      { value: "Floor 11", label: "Room fit-out reached" },
      { value: "2027", label: "Planned opening" },
    ],
    cover: "/images/hotel-resort.jpg",
    coverAlt: "Hotel courtyard with pool and illuminated guest rooms",
    gallery: [
      { src: "/images/hotel-resort.jpg", alt: "Visual of the completed hotel courtyard" },
      { src: "/images/site-frame.jpg", alt: "Structural frame under construction" },
      { src: "/images/site-cranes.jpg", alt: "Tower cranes over the site" },
      { src: "/images/site-carpentry.jpg", alt: "Joinery work in progress" },
    ],
    testimonialId: "sarvaan",
    featured: true,
  },
  {
    slug: "chakan-logistics-hub",
    name: "Chakan Logistics Hub",
    sector: "industrial",
    type: "Warehousing and logistics",
    city: "Pune",
    location: "Chakan, Pune",
    status: "Completed",
    year: 2022,
    areaSqft: 550000,
    durationMonths: 11,
    client: "Orbinet Logistics",
    valueBand: "₹110–130 Cr",
    summary:
      "A Grade-A logistics park with three pre-engineered warehouses, 64 dock levellers and a solar roof, built for a third-party logistics operator.",
    challenge:
      "The operator had signed an e-commerce client whose peak season started eleven months after we received the site.",
    solution:
      "Steel was fabricated off-site while foundations were poured, and all three sheds were erected in parallel crews, allowing racking installation to start in month eight.",
    scope: [
      "Three PEB warehouses with 12 m clear height",
      "FM2 laser-screeded floors rated for 6 tonnes per sq m",
      "64 dock levellers with weather seals",
      "1.5 MW rooftop solar structure",
      "Internal roads, truck parking and security block",
    ],
    highlights: [
      { value: "11 mo", label: "Site to operations" },
      { value: "1.5 MW", label: "Rooftop solar" },
      { value: "64", label: "Loading docks" },
    ],
    cover: "/images/industrial-aerial.jpg",
    coverAlt: "Aerial view of warehouses with solar panels and trucks at the docks",
    gallery: [
      { src: "/images/industrial-aerial.jpg", alt: "Aerial view of the logistics park" },
      { src: "/images/industrial-docks.jpg", alt: "Loading docks along the warehouse" },
      { src: "/images/industrial-modern.jpg", alt: "Warehouse entrance and office block" },
      { src: "/images/site-rebar-grid.jpg", alt: "Floor reinforcement before the pour" },
    ],
    featured: false,
  },
  {
    slug: "vertex-precision-plant",
    name: "Vertex Precision Plant",
    sector: "industrial",
    type: "Manufacturing plant",
    city: "Ahmedabad",
    location: "Sanand, Ahmedabad",
    status: "Completed",
    year: 2025,
    areaSqft: 210000,
    durationMonths: 14,
    client: "Trivolt Components",
    valueBand: "₹90–110 Cr",
    summary:
      "A precision-components factory with a temperature-controlled machining hall, crane bays and a utility block, extended while the client's existing lines kept running.",
    challenge:
      "Half of the new hall had to connect to a live production building without stopping two assembly lines or contaminating clean areas.",
    solution:
      "We built a dust-sealed partition, moved tie-in works into three planned weekend shutdowns and tested every utility connection before each one.",
    scope: [
      "Machining hall with 20-tonne EOT crane bays",
      "Vibration-isolated machine foundations",
      "Sawtooth roof for even daylight",
      "Utility block for compressed air and chilled water",
      "Tie-in to the existing production building",
    ],
    highlights: [
      { value: "3", label: "Shutdowns, none overrun" },
      { value: "±2 mm", label: "Floor flatness" },
      { value: "0", label: "Lost-time injuries" },
    ],
    cover: "/images/industrial-sawtooth.jpg",
    coverAlt: "Factory building with a sawtooth roof",
    gallery: [
      { src: "/images/industrial-sawtooth.jpg", alt: "Sawtooth roof of the machining hall" },
      { src: "/images/industrial-factory.jpg", alt: "Plant exterior with service door" },
      { src: "/images/industrial-cladding.jpg", alt: "Metal cladding in evening light" },
      { src: "/images/site-workers.jpg", alt: "Site team at work" },
    ],
    testimonialId: "trivolt",
    featured: true,
  },
  {
    slug: "greenfield-residences",
    name: "Greenfield Residences",
    sector: "residential",
    type: "Residential towers",
    city: "Hyderabad",
    location: "Gachibowli, Hyderabad",
    status: "Ongoing",
    year: 2026,
    areaSqft: 460000,
    durationMonths: 30,
    client: "Meruvan Developers",
    valueBand: "₹180–210 Cr",
    progress: 54,
    summary:
      "Three 22-storey towers with 396 homes, a clubhouse and a landscaped central green, built with aluminium formwork for speed and finish quality.",
    challenge:
      "The developer's registered possession date allowed little room for slippage across three towers and 396 apartments.",
    solution:
      "Aluminium formwork gives us a seven-day slab cycle. Each tower runs on its own crew, with a shared finishing team moving floor by floor behind the structure.",
    scope: [
      "Three G+22 residential towers",
      "396 two and three-bedroom apartments",
      "Clubhouse with pool and sports courts",
      "Two-level basement parking",
      "Planted balconies and a landscaped central green",
    ],
    highlights: [
      { value: "54%", label: "Complete" },
      { value: "7-day", label: "Slab cycle" },
      { value: "396", label: "Homes" },
    ],
    cover: "/images/residential-green.jpg",
    coverAlt: "Residential tower with planted balconies",
    gallery: [
      { src: "/images/residential-green.jpg", alt: "Tower with planted balconies" },
      { src: "/images/residential-tower.jpg", alt: "Residential tower from below" },
      { src: "/images/residential-pool.jpg", alt: "Pool deck and gardens" },
      { src: "/images/site-rebar.jpg", alt: "Reinforcement work on a slab" },
    ],
    featured: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
