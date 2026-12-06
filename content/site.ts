// DEMO CONTENT: Buildwell is a fictional construction company.
// Contact details are placeholders and do not belong to any real person or business.

export const site = {
  name: "Buildwell",
  legalName: "Buildwell Constructions Pvt. Ltd.",
  tagline: "Built right. Handed over on time.",
  description:
    "Buildwell is a Pune-based construction contractor delivering commercial, industrial and residential projects across five Indian cities since 2001.",
  founded: 2001,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  email: "projects@buildwell.example",
  hours: "Mon to Sat, 9:30 am to 6:30 pm",
  hq: {
    line1: "Level 9, Riverline Tower",
    line2: "Baner, Pune 411045",
    mapQuery: "Baner, Pune",
  },
};

// Fixed rather than computed from the clock, so pages can be prerendered.
export const CONTENT_YEAR = 2026;
export const yearsInBusiness = CONTENT_YEAR - site.founded;

export const stats = [
  { value: yearsInBusiness, suffix: "+", label: "Years building" },
  { value: 200, suffix: "+", label: "Projects delivered" },
  { value: 20, suffix: "M+", label: "Sq ft constructed" },
  { value: 700, suffix: "+", label: "Engineers & site staff" },
];

export const offices = [
  { city: "Pune", area: "Baner", role: "Head office" },
  { city: "Mumbai", area: "Andheri East", role: "Regional office" },
  { city: "Bengaluru", area: "Whitefield", role: "Regional office" },
  { city: "Hyderabad", area: "Madhapur", role: "Regional office" },
  { city: "Ahmedabad", area: "Prahlad Nagar", role: "Site office" },
];

export const cities = offices.map((o) => o.city);

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Commercial", href: "/services/commercial" },
      { label: "Industrial", href: "/services/industrial" },
      { label: "Residential", href: "/services/residential" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Process & Quality", href: "/process-quality" },
  { label: "Estimator", href: "/estimator" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Company",
    links: [
      { label: "About Buildwell", href: "/about" },
      { label: "Process & Quality", href: "/process-quality" },
      { label: "Vendors & partners", href: "/vendors" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "What we build",
    links: [
      { label: "Commercial", href: "/services/commercial" },
      { label: "Industrial", href: "/services/industrial" },
      { label: "Residential", href: "/services/residential" },
      { label: "All projects", href: "/projects" },
    ],
  },
  {
    title: "Start a project",
    links: [
      { label: "Book a site visit", href: "/book-a-visit" },
      { label: "Request a quote", href: "/book-a-visit?tab=quote" },
      { label: "Cost estimator", href: "/estimator" },
      { label: "Company profile", href: "/brochure" },
    ],
  },
];
