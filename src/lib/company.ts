export const COMPANY = {
  name: "ORELIX",
  tagline: "Smart Solutions. Greater Possibilities.",
  motto: "Innovating Beyond Limits",
  hook: "Have a business idea? Need a smarter digital solution? We're here to turn your vision into reality.",
  closingLine:
    "Your business deserves technology that works smarter. Let's build something amazing together.",
  pillars: [
    {
      title: "Innovation",
      description:
        "We engineer forward-looking software and AI solutions that keep your business ahead of the curve—never boxed in by off-the-shelf limitations.",
    },
    {
      title: "Progress",
      description:
        "Every sprint delivers tangible operational momentum: faster workflows, cleaner visibility, and scalable systems that grow alongside your ambitions.",
    },
    {
      title: "Your Success",
      description:
        "Technology only matters when it moves your business forward. We measure our craft by the revenue, efficiency, and confidence it unlocks for you.",
    },
  ],
  contact: {
    email: "orelix1111@gmail.com",
    emailHref: "mailto:orelix1111@gmail.com",
    /**
     * Web3Forms access key: the contact form sends messages to the ORELIX inbox
     * through it. It is public by design (it can only deliver mail to this inbox).
     */
    formAccessKey: "af930da1-1a3b-46c7-a535-6e50988af706",
    phoneDisplay: "+94 78 563 7459",
    phoneHref: "tel:+94785637459",
    whatsappNumber: "94785637459",
    whatsappHref:
      "https://wa.me/94785637459?text=Hello%20ORELIX%2C%20I%27d%20like%20to%20discuss%20a%20digital%20solution%20for%20my%20business.",
    facebookName: "ORELIX",
    facebookHref: "https://www.facebook.com/people/Orelix/61596718003671/",
    location: "Colombo, Sri Lanka",
    timezone: "GMT+5:30",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Colombo%2C%20Sri%20Lanka",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export interface ServiceItem {
  number: string;
  id: string;
  shortTitle: string;
  title: string;
  /** First word(s) of the title rendered in the accent gradient */
  highlight: string;
  tag: string;
  /** Tint used by the expanding panel for this discipline */
  accent: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    number: "01",
    id: "custom-software",
    shortTitle: "Custom Software",
    title: "Custom Software Development",
    highlight: "Custom Software",
    tag: "BESPOKE ENGINEERING",
    accent: "#7c3aed",
    summary:
      "Tailor-made software engineered around your exact business logic, eliminating manual bottlenecks and scaling seamlessly as your company grows.",
    deliverables: [
      "End-to-end custom desktop, cloud & enterprise software",
      "Legacy system modernization & API integrations",
      "Secure, maintainable, high-performance architectures",
    ],
    stack: ["TypeScript", "Node.js", "Python", "PostgreSQL"],
  },
  {
    number: "02",
    id: "web-mobile",
    shortTitle: "Web & Mobile Apps",
    title: "Web & Mobile Applications",
    highlight: "Web & Mobile",
    tag: "DIGITAL PRODUCTS",
    accent: "#6366f1",
    summary:
      "Fast, luxury-grade web platforms and intuitive iOS & Android applications designed to captivate customers and convert on every screen.",
    deliverables: [
      "Modern Next.js & React web applications and client portals",
      "Cross-platform iOS & Android mobile apps",
      "E-commerce storefronts, booking apps & progressive web apps",
    ],
    stack: ["Next.js", "React", "React Native", "Flutter"],
  },
  {
    number: "03",
    id: "crm-erp",
    shortTitle: "CRM & ERP Systems",
    title: "CRM & ERP Systems",
    highlight: "CRM & ERP",
    tag: "ENTERPRISE CORE",
    accent: "#c026d3",
    summary:
      "Unified customer relationship and enterprise resource platforms connecting your sales pipeline, inventory, finance, and teams in real time.",
    deliverables: [
      "Custom CRM pipelines, lead tracking & automated follow-ups",
      "Inventory, supply chain, procurement & finance ERP modules",
      "Role-based executive reporting & live KPI dashboards",
    ],
    stack: ["Dashboards", "Workflows", "Reporting", "Integrations"],
  },
  {
    number: "04",
    id: "business-management",
    shortTitle: "Business Management",
    title: "Business Management Systems",
    highlight: "Business",
    tag: "OPERATIONS",
    accent: "#0ea5e9",
    summary:
      "Smart operational software that streamlines daily business management—from POS and billing to HR, scheduling, and multi-branch oversight.",
    deliverables: [
      "POS, invoicing, billing & multi-branch management suites",
      "HR, attendance, payroll & internal workflow portals",
      "Automated alerts, audit logs & permission controls",
    ],
    stack: ["POS", "Billing", "HR & Payroll", "Multi-Branch"],
  },
  {
    number: "05",
    id: "ai-digital",
    shortTitle: "AI & Digital Solutions",
    title: "AI & Digital Solutions",
    highlight: "AI & Digital",
    tag: "INTELLIGENCE",
    accent: "#8b5cf6",
    summary:
      "Practical AI automation, intelligent assistants, and digital transformation tools that help your business work smarter and respond faster.",
    deliverables: [
      "AI customer support assistants & WhatsApp/web automation",
      "Document intelligence, smart analytics & workflow automation",
      "End-to-end digital transformation strategy & cloud rollout",
    ],
    stack: ["LLMs", "Automation", "Analytics", "Cloud"],
  },
];

export interface Industry {
  id: string;
  number: string;
  title: string;
  highlight: string;
  tag: string;
  accent: string;
  summary: string;
  builds: string[];
  solutions: string[];
}

/** Industries ORELIX builds for — what we *can* build, not past client work. */
export const INDUSTRIES: Industry[] = [
  {
    id: "retail",
    number: "01",
    title: "Retail & E-commerce",
    highlight: "Retail",
    tag: "SELL MORE, EVERYWHERE",
    accent: "#7c3aed",
    summary:
      "Connect your shop floor and online store so stock, sales and customers stay in sync, in one place.",
    builds: [
      "POS & billing with live stock levels",
      "Online store with delivery & payment integration",
      "Loyalty programs & customer insights",
    ],
    solutions: ["POS", "E-commerce", "Inventory", "CRM"],
  },
  {
    id: "restaurants",
    number: "02",
    title: "Restaurants & Hospitality",
    highlight: "Restaurants",
    tag: "SERVE FASTER",
    accent: "#c026d3",
    summary:
      "From the first order to the final bill: smoother service, happier guests and less admin for your team.",
    builds: [
      "Online ordering & table reservations",
      "Kitchen display & order tracking",
      "Multi-outlet sales & stock dashboard",
    ],
    solutions: ["Ordering App", "POS", "Bookings", "Reports"],
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare & Clinics",
    highlight: "Healthcare",
    tag: "CARE, SIMPLIFIED",
    accent: "#0ea5e9",
    summary:
      "Spend less time on paperwork and more on patients, with secure digital records and automated scheduling.",
    builds: [
      "Appointment booking with WhatsApp/SMS reminders",
      "Secure patient records & prescriptions",
      "Billing, pharmacy stock & lab reports",
    ],
    solutions: ["Bookings", "Patient Records", "Billing", "Automation"],
  },
  {
    id: "education",
    number: "04",
    title: "Education & Training",
    highlight: "Education",
    tag: "LEARN SMARTER",
    accent: "#6366f1",
    summary:
      "Run your school, institute or academy from one portal, and keep students and parents in the loop.",
    builds: [
      "Student, class & attendance management",
      "Online learning portal (LMS) & exams",
      "Fee collection & parent mobile app",
    ],
    solutions: ["LMS", "Mobile App", "Payments", "Portal"],
  },
  {
    id: "logistics",
    number: "05",
    title: "Logistics & Distribution",
    highlight: "Logistics",
    tag: "MOVE WITH CONTROL",
    accent: "#8b5cf6",
    summary:
      "See every order, vehicle and warehouse in real time, and cut the phone calls and spreadsheets.",
    builds: [
      "Order dispatch & route planning",
      "Live delivery tracking & proof of delivery",
      "Warehouse inventory & distributor portal",
    ],
    solutions: ["ERP", "Tracking", "Mobile App", "Dashboards"],
  },
  {
    id: "real-estate",
    number: "06",
    title: "Real Estate & Services",
    highlight: "Real Estate",
    tag: "CLOSE MORE DEALS",
    accent: "#14b8a6",
    summary:
      "Capture every lead, follow up automatically and give clients a polished digital experience.",
    builds: [
      "Lead CRM with automated follow-ups",
      "Property / service listing website",
      "Online bookings, quotes & AI chat assistant",
    ],
    solutions: ["CRM", "Website", "AI Assistant", "Automation"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Vision & Discovery",
    duration: "Week 1",
    description:
      "We map your business idea, operational bottlenecks, and growth roadmap into a crisp, risk-free technical blueprint.",
    points: ["Goals & user mapping", "Feature scope", "Timeline & budget"],
    deliverable: "Project blueprint & fixed-scope proposal",
  },
  {
    step: "02",
    title: "Design & Prototype",
    duration: "Weeks 2–3",
    description:
      "Clickable prototypes and a visual direction you can feel before a single line of production code is written.",
    points: ["UX flows", "UI design system", "Interactive prototype"],
    deliverable: "A clickable prototype you can try",
  },
  {
    step: "03",
    title: "Custom Engineering",
    duration: "Sprints",
    description:
      "Tailored software, web & mobile apps, CRM/ERP modules, and AI automation built in transparent weekly milestones.",
    points: ["Weekly live demos", "Clean, tested code", "Secure by design"],
    deliverable: "Working software, demoed every week",
  },
  {
    step: "04",
    title: "Launch & Growth",
    duration: "Ongoing",
    description:
      "Smooth rollout, team onboarding, and long-term technical stewardship built around your ongoing success.",
    points: ["Deployment & training", "Monitoring", "Continuous upgrades"],
    deliverable: "A live product, a trained team & ongoing care",
  },
];

export const FAQS = [
  {
    topic: "Timeline",
    icon: "clock",
    q: "How long does a typical project take?",
    a: "It depends on scope. A business website is usually a matter of weeks, while custom software, CRM/ERP or AI systems are delivered in phased sprints. You get a clear timeline in the discovery blueprint before any build begins.",
  },
  {
    topic: "Pricing",
    icon: "wallet",
    q: "How much does a custom solution cost?",
    a: "Every quote is tailored to your features, integrations and timeline. After a short discovery call we send a transparent proposal with a fixed scope, so there are no surprises.",
  },
  {
    topic: "Who we serve",
    icon: "users",
    q: "Do you work with small businesses and startups?",
    a: "Yes. We partner with first-time founders, growing SMEs and multi-branch enterprises alike, and shape the solution to your budget and stage.",
  },
  {
    topic: "Ownership",
    icon: "dashboard",
    q: "Will I be able to manage the system myself?",
    a: "Absolutely. We build intuitive admin panels, train your team at launch, and hand over documentation so you stay in control of your platform.",
  },
  {
    topic: "Support",
    icon: "lifebuoy",
    q: "Do you provide support after launch?",
    a: "Yes. We offer ongoing maintenance, monitoring, feature upgrades and priority support as a long-term technology partner.",
  },
];
