import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { withBasePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected luxury software architectures, AI platforms, and cloud systems engineered by ORELIX.",
};

const CASE_STUDIES = [
  {
    client: "AETHERGRID TELEMETRY",
    year: "2026",
    category: "Distributed Cloud & Observability",
    title: "Real-time event ingestion core processing 1.2M metrics per second",
    summary:
      "Re-architected a fragmented analytics pipeline into a deterministic streaming mesh, slashing tail query latency by 68% while reducing monthly cloud spend by 41%.",
    metrics: [
      { value: "1.2M/s", label: "Sustained Ingestion" },
      { value: "-68%", label: "P99 Query Latency" },
      { value: "99.99%", label: "Multi-Region SLA" },
    ],
    stack: ["TypeScript", "Go", "ClickHouse", "Kubernetes", "OpenTelemetry"],
    image: "/work-cloud.png",
  },
  {
    client: "VORTEX NEURAL DOCS",
    year: "2026",
    category: "Applied AI Platform",
    title: "Enterprise multi-modal intelligence and compliance synthesis workspace",
    summary:
      "Designed and engineered a secure, citation-verified retrieval workspace that automated 85% of analyst review hours across regulated global financial teams.",
    metrics: [
      { value: "85%", label: "Workflow Automation" },
      { value: "99.4%", label: "Citation Precision" },
      { value: "<1.4s", label: "First Token Time" },
    ],
    stack: ["Next.js", "Python", "Hybrid Vector Search", "LLM Orchestration"],
    image: "/work-ai.png",
  },
  {
    client: "KINETIX FINANCIAL CORE",
    year: "2025",
    category: "Fintech Infrastructure",
    title: "Zero-downtime ledger modernization and luxury developer portal",
    summary:
      "Executed an atomic migration of institutional settlement rails alongside a bespoke interactive API console that tripled enterprise partner onboarding velocity.",
    metrics: [
      { value: "0 min", label: "Migration Downtime" },
      { value: "3.1×", label: "Partner Onboarding" },
      { value: "28ms", label: "Median API Speed" },
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Terraform", "Edge Caching"],
    image: "/work-fintech.png",
  },
];

export default function WorkPage() {
  return (
    <div className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[620px] rounded-full bg-indigo-600/15 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
              PORTFOLIO &amp; CASE STUDIES
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-chrome-gradient sm:text-6xl">
              Flagship architectures engineered for measurable dominance.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-300">
              Selected platforms crafted by ORELIX across distributed cloud,
              applied artificial intelligence, and institutional fintech.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-16 space-y-10">
          {CASE_STUDIES.map((study, idx) => (
            <StaggerItem key={study.title}>
              <SpotlightCard className="overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  {/* Visual Column */}
                  <div
                    className={`relative min-h-[260px] overflow-hidden bg-[#04040a] lg:col-span-5 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={withBasePath(study.image)}
                      alt={`${study.client} architecture visualization`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05050b]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#07070e]/40" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#04040a]/80 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                      {study.year}
                    </span>
                  </div>

                  {/* Narrative Column */}
                  <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extended text-[10px] tracking-[0.24em] text-violet-300">
                          {study.category}
                        </span>
                        <span className="font-mono text-xs text-zinc-400">
                          {study.client}
                        </span>
                      </div>

                      <h2 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                        {study.title}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                        {study.summary}
                      </p>

                      {/* Quantified Outcome Grid */}
                      <div className="mt-7 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-display text-xl font-bold text-plasma-gradient sm:text-2xl">
                              {m.value}
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-400">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <div className="mt-20 text-center">
            <p className="text-sm text-zinc-400">
              Private architecture walkthroughs and live system demos are
              available under NDA.
            </p>
            <Link
              href="/contact"
              className="btn-plasma-sheen mt-5 inline-flex items-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.45)] transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Request a Private Case Briefing</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
