import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  LineChart,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES } from "@/lib/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ORELIX solutions: Custom Software Development, Web & Mobile Applications, CRM & ERP Systems, Business Management Systems, and AI & Digital Solutions.",
};

const SERVICE_ICONS = {
  "custom-software": Code2,
  "web-mobile": Smartphone,
  "crm-erp": LineChart,
  "business-management": Building2,
  "ai-digital": Bot,
} as const;

const GRID_SPANS = [
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const ENGAGEMENT_MODELS = [
  {
    tier: "DISCOVERY",
    title: "Solution Blueprint",
    cadence: "Fast Consultation",
    description:
      "Turn your business idea into a clear architecture, feature scope, timeline, and investment plan before development begins.",
  },
  {
    tier: "MOST POPULAR",
    title: "End-to-End Product Build",
    cadence: "Concept to Launch",
    description:
      "Full design and engineering ownership for your custom software, web & mobile application, or CRM/ERP platform with weekly demos.",
    featured: true,
  },
  {
    tier: "LONG-TERM",
    title: "Dedicated Tech Partner",
    cadence: "Ongoing Retainer",
    description:
      "Continuous feature expansion, AI automation upgrades, maintenance, and priority support as your business scales.",
  },
];

export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[540px] rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
              OUR SOLUTIONS
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-chrome-gradient sm:text-6xl">
              Smart Solutions. Greater Possibilities.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-300">
              {COMPANY.hook} We deliver tailored software, mobile &amp; web
              apps, CRM/ERP ecosystems, business management suites, and AI
              automation designed for measurable business growth.
            </p>
          </div>
        </Reveal>

        {/* 5 Core ORELIX Solutions Grid (2 top wide + 3 balanced bottom) */}
        <StaggerGroup className="mt-16 grid gap-7 lg:grid-cols-12">
          {CORE_SERVICES.map((service, index) => {
            const Icon =
              SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
            return (
              <StaggerItem
                key={service.id}
                className={GRID_SPANS[index] ?? "lg:col-span-4"}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-extended text-xs tracking-[0.24em] text-violet-300">
                        /{service.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-violet-500/10 text-violet-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h2 className="font-display mt-6 text-2xl font-bold text-white">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-xs text-zinc-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Engagement Models */}
        <div className="mt-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
                PARTNERSHIP STRUCTURES
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold text-chrome-gradient sm:text-4xl">
                Flexible engagements built around your goals.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.title}>
                <SpotlightCard
                  className={`flex h-full flex-col justify-between p-8 ${
                    model.featured
                      ? "border-violet-400/45 shadow-[0_0_50px_-15px_rgba(124,58,237,0.4)]"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-extended text-[10px] tracking-[0.24em] text-violet-300">
                        {model.tier}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                        {model.cadence}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold text-white">
                      {model.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {model.description}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                  >
                    <span>Discuss This Option</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Bottom Direct Action Strip */}
        <Reveal delay={0.1}>
          <SpotlightCard className="mt-20 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-extended text-[10px] tracking-[0.24em] text-violet-300">
                {COMPANY.motto.toUpperCase()}
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                {COMPANY.closingLine}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="btn-plasma-sheen inline-flex shrink-0 items-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.45)]"
              >
                <span>Request a Proposal</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}
