// Verified company configuration for Griha Design & Construction (Dibrugarh, Assam).

export const site = {
  name: "Griha",
  legalName: "Griha Design & Construction",
  tagline: "Architecture • Interior Design • Construction",
  positioning:
    "A Dibrugarh-based, design-led practice focused on planning and shaping functional, considered spaces, supported by construction and interior execution capabilities under one registered enterprise.",
  description:
    "Griha Design & Construction in Dibrugarh, Assam — a design-led practice offering architectural & engineering consultancy, interior design, building construction, alteration & maintenance, civil engineering, and finishing execution under one registered enterprise (UDYAM-AS-10-0056195).",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  established: "23 March 2025",
  establishedShort: "23/03/2025",
  udyam: "UDYAM-AS-10-0056195",
  registration: {
    enterpriseName: "Griha Design & Construction",
    udyamNumber: "UDYAM-AS-10-0056195",
    enterpriseCategory: "Micro",
    classificationYear: "2026-27",
    classificationDate: "23/09/2026",
    majorActivity: "Services",
    incorporationDate: "23/03/2025",
    commencementDate: "23/03/2025",
    udyamRegistrationDate: "23/09/2026",
    socialCategory: "General",
  },
  phone: "9435592093",
  phoneHref: "tel:+919435592093",
  email: "grihadesign786@gmail.com",
  emailHref: "mailto:grihadesign786@gmail.com",
  hq: {
    address: "Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam - 786003",
    line1: "Shop 3, ASTC Bus Stand, Chowkidingee",
    line2: "Dibrugarh, Assam - 786003",
    mapQuery: "ASTC Bus Stand Chowkidingee Dibrugarh Assam 786003",
  },
  socialPlaceholders: [
    { platform: "Instagram", status: "To be confirmed before launch" },
    { platform: "Facebook", status: "To be confirmed before launch" },
    { platform: "LinkedIn", status: "To be confirmed before launch" },
  ],
};

// Fixed rather than computed from the clock, so pages can be prerendered.
export const CONTENT_YEAR = 2026;

export const verifiedHighlights = [
  { label: "Established", value: "23 March 2025", note: "Commencement of business" },
  { label: "Location", value: "Dibrugarh, Assam", note: "Shop 3, ASTC Bus Stand, Chowkidingee" },
  { label: "Udyam Registration", value: "UDYAM-AS-10-0056195", note: "Micro Enterprise · Services" },
  { label: "Core Services", value: "7 Service Areas", note: "12 registered NIC activities" },
];

export const cities = ["Dibrugarh", "Assam (Other)"];

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Process", href: "/process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Core Services",
    links: [
      { label: "Architecture & Consultancy", href: "/services#architecture-consultancy" },
      { label: "Interior Design", href: "/services#interior-design" },
      { label: "Building Construction", href: "/services#building-construction" },
      { label: "Alteration & Maintenance", href: "/services#alteration-maintenance" },
      { label: "Civil Engineering", href: "/services#civil-engineering" },
      { label: "Completion & Finishing", href: "/services#completion-finishing" },
      { label: "Doors, Windows & Fitted Elements", href: "/services#doors-windows-fitted" },
    ],
  },
  {
    title: "Enquiries & Info",
    links: [
      { label: "Send an Enquiry", href: "/contact" },
      { label: "Consultation Request", href: "/book-a-visit" },
      { label: "Cost Estimator", href: "/estimator" },
      { label: "Company Profile", href: "/brochure" },
    ],
  },
];
