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
    phoneDisplay: "+94 78 563 7459",
    phoneHref: "tel:+94785637459",
    whatsappNumber: "94785637459",
    whatsappHref:
      "https://wa.me/94785637459?text=Hello%20ORELIX%2C%20I%27d%20like%20to%20discuss%20a%20digital%20solution%20for%20my%20business.",
    facebookName: "ORELIX",
    facebookHref: "https://www.facebook.com/people/Orelix/61596718003671/",
  },
} as const;

export interface ServiceItem {
  number: string;
  id: string;
  shortTitle: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    number: "01",
    id: "custom-software",
    shortTitle: "Custom Software",
    title: "Custom Software Development",
    tag: "01 / BESPOKE ENGINEERING",
    summary:
      "Tailor-made software engineered around your exact business logic, eliminating manual bottlenecks and scaling seamlessly as your company grows.",
    deliverables: [
      "End-to-end custom desktop, cloud & enterprise software",
      "Legacy system modernization & API integrations",
      "Secure, maintainable, high-performance architectures",
    ],
  },
  {
    number: "02",
    id: "web-mobile",
    shortTitle: "Web & Mobile Apps",
    title: "Web & Mobile Applications",
    tag: "02 / DIGITAL PRODUCTS",
    summary:
      "Fast, luxury-grade web platforms and intuitive iOS & Android applications designed to captivate customers and convert on every screen.",
    deliverables: [
      "Modern Next.js & React web applications and client portals",
      "Cross-platform iOS & Android mobile apps",
      "E-commerce storefronts, booking apps & progressive web apps",
    ],
  },
  {
    number: "03",
    id: "crm-erp",
    shortTitle: "CRM & ERP Systems",
    title: "CRM & ERP Systems",
    tag: "03 / ENTERPRISE CORE",
    summary:
      "Unified customer relationship and enterprise resource platforms connecting your sales pipeline, inventory, finance, and teams in real time.",
    deliverables: [
      "Custom CRM pipelines, lead tracking & automated follow-ups",
      "Inventory, supply chain, procurement & finance ERP modules",
      "Role-based executive reporting & live KPI dashboards",
    ],
  },
  {
    number: "04",
    id: "business-management",
    shortTitle: "Business Management",
    title: "Business Management Systems",
    tag: "04 / OPERATIONS",
    summary:
      "Smart operational software that streamlines daily business management—from POS and billing to HR, scheduling, and multi-branch oversight.",
    deliverables: [
      "POS, invoicing, billing & multi-branch management suites",
      "HR, attendance, payroll & internal workflow portals",
      "Automated alerts, audit logs & permission controls",
    ],
  },
  {
    number: "05",
    id: "ai-digital",
    shortTitle: "AI & Digital Solutions",
    title: "AI & Digital Solutions",
    tag: "05 / INTELLIGENCE",
    summary:
      "Practical AI automation, intelligent assistants, and digital transformation tools that help your business work smarter and respond faster.",
    deliverables: [
      "AI customer support assistants & WhatsApp/web automation",
      "Document intelligence, smart analytics & workflow automation",
      "End-to-end digital transformation strategy & cloud rollout",
    ],
  },
];
