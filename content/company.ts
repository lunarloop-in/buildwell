// Verified company services, process stages, and registered NIC activities
// for Griha Design & Construction (Dibrugarh, Assam).

export type CoreService = {
  id: string;
  number: string;
  icon: string;
  title: string;
  summary: string;
  nicSummary: string;
  deliverables: string[];
};

export const services: CoreService[] = [
  {
    id: "architecture-consultancy",
    number: "01",
    icon: "PencilRuler",
    title: "Architecture & Consultancy",
    summary: "Architectural and engineering activities and related technical consultancy.",
    nicSummary: "NIC 71100 · 74909 — Services",
    deliverables: [
      "Architectural planning and spatial layouts",
      "Engineering activities and technical drawings",
      "Technical consultancy and professional advisory",
    ],
  },
  {
    id: "interior-design",
    number: "02",
    icon: "LayoutPanelLeft",
    title: "Interior Design",
    summary: "Interior decoration, specialised design, and related design activities.",
    nicSummary: "NIC 74102 · 74109 — Services",
    deliverables: [
      "Interior decoration and spatial styling",
      "Specialised design planning and material concepts",
      "Functional room, lighting and surface coordination",
    ],
  },
  {
    id: "building-construction",
    number: "03",
    icon: "HardHat",
    title: "Building Construction",
    summary: "Construction of buildings, including work carried out on own-account or on a fee/contract basis.",
    nicSummary: "NIC 41001 · 43900 — Manufacturing (NIC label)",
    deliverables: [
      "Residential and commercial building construction",
      "Execution on own-account or fee/contract basis",
      "Structural and specialised construction works",
    ],
  },
  {
    id: "alteration-maintenance",
    number: "04",
    icon: "Wrench",
    title: "Alteration & Maintenance",
    summary: "Building alteration, addition, repair, and maintenance activities.",
    nicSummary: "NIC 41002 — Manufacturing (NIC label)",
    deliverables: [
      "Structural and non-structural building alterations",
      "Space additions and layout modifications",
      "Building repair and ongoing maintenance works",
    ],
  },
  {
    id: "civil-engineering",
    number: "05",
    icon: "Layers",
    title: "Civil Engineering",
    summary: "Other civil engineering project activities.",
    nicSummary: "NIC 42909 — Manufacturing (NIC label)",
    deliverables: [
      "Civil engineering project planning and execution",
      "Site preparation, foundations and structural works",
      "Drainage, boundary and supporting civil infrastructure",
    ],
  },
  {
    id: "completion-finishing",
    number: "06",
    icon: "ClipboardCheck",
    title: "Completion & Finishing",
    summary: "Building completion, interior/exterior painting, plastering, decorating, tiling, and related finishing work.",
    nicSummary: "NIC 43309 · 43303 · 43302 — Manufacturing (NIC label)",
    deliverables: [
      "Interior and exterior painting, glazing, plastering and decorating",
      "Ceilings, wall coverings, partitions, flooring and tiling",
      "Final building completion and surface finishing",
    ],
  },
  {
    id: "doors-windows-fitted",
    number: "07",
    icon: "KeyRound",
    title: "Doors, Windows & Fitted Elements",
    summary: "Installation of doors, windows, frames, and fitted kitchens of wood or other materials.",
    nicSummary: "NIC 43301 — Manufacturing (NIC label)",
    deliverables: [
      "Installation of doors, windows and structural frames",
      "Fitted kitchens of wood or other materials",
      "Coordinated joinery and architectural hardware fitting",
    ],
  },
];

export const processSteps = [
  {
    title: "Consultancy & Architecture",
    text: "Understanding site conditions, functional requirements and budget to prepare architectural plans, engineering drawings and technical consultancy.",
    duration: "Stage 01",
  },
  {
    title: "Interior & Design Planning",
    text: "Developing interior decoration concepts, specialised design detailing, surface schedules, partitions, ceilings and fitted kitchen specifications.",
    duration: "Stage 02",
  },
  {
    title: "Building Construction / Civil Works",
    text: "Executing building construction on contract or own-account basis alongside civil engineering works, structural additions or building alterations.",
    duration: "Stage 03",
  },
  {
    title: "Completion & Finishing",
    text: "Completing plastering, glazing, interior/exterior painting, flooring, tiling, wall coverings and installing doors, windows, frames and fitted kitchens.",
    duration: "Stage 04",
  },
];

export const practicePrinciples = [
  {
    icon: "PencilRuler",
    title: "Design-led planning",
    text: "Focused on planning and shaping functional, considered spaces before construction begins.",
  },
  {
    icon: "Layers",
    title: "Coordinated scope",
    text: "Architectural consultancy, interior design, building construction and finishing under one registered enterprise.",
  },
  {
    icon: "BadgeCheck",
    title: "Registered enterprise",
    text: "Commenced on 23 March 2025 and registered under Udyam (UDYAM-AS-10-0056195) in Dibrugarh, Assam.",
  },
  {
    icon: "ShieldCheck",
    title: "Direct communication",
    text: "Accessible directly at Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, or via phone (9435592093) and email.",
  },
];

export const nicActivities = [
  { nic2: "71", nic4: "7110", nic5: "71100", description: "Architectural and engineering activities and related technical consultancy", activity: "Services" },
  { nic2: "74", nic4: "7410", nic5: "74102", description: "Activities of interior decorators", activity: "Services" },
  { nic2: "41", nic4: "4100", nic5: "41001", description: "Construction of buildings on own-account or fee/contract basis", activity: "Manufacturing" },
  { nic2: "41", nic4: "4100", nic5: "41002", description: "Building alteration, addition, repair and maintenance", activity: "Manufacturing" },
  { nic2: "74", nic4: "7490", nic5: "74909", description: "Other professional, scientific and technical activities n.e.c.", activity: "Services" },
  { nic2: "74", nic4: "7410", nic5: "74109", description: "Other specialized design activities n.e.c.", activity: "Services" },
  { nic2: "42", nic4: "4290", nic5: "42909", description: "Other civil engineering projects n.e.c.", activity: "Manufacturing" },
  { nic2: "43", nic4: "4330", nic5: "43309", description: "Other building completion and finishing", activity: "Manufacturing" },
  { nic2: "43", nic4: "4390", nic5: "43900", description: "Other specialized construction activities", activity: "Manufacturing" },
  { nic2: "43", nic4: "4330", nic5: "43303", description: "Interior/exterior painting, glazing, plastering and decorating", activity: "Manufacturing" },
  { nic2: "43", nic4: "4330", nic5: "43302", description: "Interior completion: ceilings, wall coverings, partitions, flooring and tiling", activity: "Manufacturing" },
  { nic2: "43", nic4: "4330", nic5: "43301", description: "Installation of doors, windows, frames and fitted kitchens", activity: "Manufacturing" },
] as const;

export const qualityFocus = [
  "Clear coordination between architectural plans, interior details and site works",
  "Structured execution across civil engineering, building construction and alterations",
  "Attention to plastering, painting, glazing, flooring, tiling and surface finishes",
  "Accurate installation of doors, windows, frames and fitted kitchen elements",
];

export const faqs = [
  {
    q: "Where is Griha Design & Construction located?",
    a: "Our official address is Shop 3, ASTC Bus Stand, Chowkidingee, Dibrugarh, Assam - 786003.",
  },
  {
    q: "How can I contact you to discuss a project?",
    a: "You can call us directly at 9435592093, email grihadesign786@gmail.com, or submit an enquiry through our Contact page.",
  },
  {
    q: "What services does Griha Design & Construction offer?",
    a: "We cover seven core areas under one registered enterprise: Architecture & Consultancy, Interior Design, Building Construction, Alteration & Maintenance, Civil Engineering, Completion & Finishing, and Doors, Windows & Fitted Elements.",
  },
  {
    q: "Can we engage Griha for individual stages such as interiors, alterations, or finishing?",
    a: "Yes. Depending on your project needs, we support end-to-end planning and execution as well as focused scopes including architectural consultancy, interior design, building alterations/repairs, finishing, or door, window and kitchen installations.",
  },
];
