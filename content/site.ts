// Content configuration for Griha Design & Construction (Dibrugarh, Assam).

export const site = {
  name: "Griha",
  legalName: "Griha Design & Construction",
  tagline: "Architecture, interior design and construction from concept to execution.",
  description:
    "Griha Design & Construction is a full-service architecture, interior design and construction firm based in Dibrugarh, Assam, handling residential and commercial projects across Assam, Arunachal Pradesh and Nagaland.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+91 94355 92093",
  phoneHref: "tel:+919435592093",
  whatsappHref: "https://wa.me/919435592093",
  email: "grihadesign786@gmail.com",
  hours: "Mon – Sat: 10:00 AM – 6:00 PM | Sun: 12:00 PM – 6:00 PM",
  hoursShort: "Mon–Sat 10 AM–6 PM · Sun 12–6 PM",
  hq: {
    line1: "ASTC Bus Stand, Chowkidingee",
    line2: "Dibrugarh, Assam 786001",
    altPinNote: "Also listed under PIN 786003 on some directories",
    mapQuery: "ASTC Bus Stand Chowkidingee Dibrugarh Assam 786001",
  },
  parking: "Free parking available on site",
  consultationNote:
    "Onsite consultations are available as walk-ins or scheduled directly via phone or WhatsApp (no separate online booking portal).",
  entityNote:
    "Public listings do not disclose founder names or incorporation dates for Griha Design & Construction (ASTC Bus Stand, Chowkidingee, Dibrugarh). It is a separate business from Griha Architects & Planners (founded in 2013 near the TV Centre, Natun Nirmali Gaon, Dibrugarh).",
};

// Fixed rather than computed from the clock, so pages can be prerendered.
export const CONTENT_YEAR = 2026;

export const stats: { value: number; decimals?: number; suffix: string; label: string }[] = [
  { value: 4.6, decimals: 1, suffix: "★", label: "Google rating (11 reviews)" },
  { value: 3, suffix: "", label: "States served across the Northeast" },
  { value: 4, suffix: "", label: "Core disciplines under one roof" },
  { value: 7, suffix: " days", label: "Open every week with free parking" },
];

export const offices = [
  { city: "Dibrugarh", area: "ASTC Bus Stand, Chowkidingee", role: "Studio & Consultations" },
  { city: "Assam", area: "Upper Assam & Guwahati", role: "Service Coverage" },
  { city: "Arunachal Pradesh", area: "Itanagar, Pasighat & beyond", role: "Service Coverage" },
  { city: "Nagaland", area: "Dimapur, Kohima & beyond", role: "Service Coverage" },
];

export const cities = offices.map((o) => o.city);

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Residential", href: "/services/residential" },
      { label: "Commercial", href: "/services/commercial" },
      { label: "Interiors & 3D", href: "/services/interiors" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNav = [
  {
    title: "Studio",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Process & Quality", href: "/process-quality" },
      { label: "All Projects", href: "/projects" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Residential", href: "/services/residential" },
      { label: "Commercial", href: "/services/commercial" },
      { label: "Interiors & 3D", href: "/services/interiors" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Consultations",
    links: [
      { label: "Visit Chowkidingee Studio", href: "/contact" },
      { label: "Request Cost Estimate", href: "/estimator" },
      { label: "Phone / WhatsApp Inquiry", href: "/book-a-visit" },
      { label: "Studio Profile", href: "/brochure" },
    ],
  },
];
