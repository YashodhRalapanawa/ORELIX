import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies and engineering engagements delivered by ORELIX.",
};

const CASE_STUDIES = [
  {
    client: "AetherGrid Telemetry",
    category: "Distributed Cloud & Observability",
    title: "Real-time event ingestion engine processing 1.2M metrics/sec",
    outcome:
      "Reduced query latency by 68% while cutting cloud compute overhead through streaming aggregation.",
    stack: ["TypeScript", "Go", "ClickHouse", "Kubernetes"],
  },
  {
    client: "Vortex Neural Docs",
    category: "Applied AI Platform",
    title: "Enterprise multi-modal document intelligence & synthesis workspace",
    outcome:
      "Automated 85% of analyst compliance verification workflows with citation-backed retrieval.",
    stack: ["Next.js", "Python", "Vector Search", "LLM Orchestration"],
  },
  {
    client: "Kinetix Financial Core",
    category: "Fintech Infrastructure",
    title: "Zero-downtime ledger migration and developer portal redesign",
    outcome:
      "Delivered sub-50ms API execution and an interactive sandbox that tripled partner onboarding speed.",
    stack: ["React", "Node.js", "PostgreSQL", "Terraform"],
  },
];

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          Selected Work
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Systems built for scale, clarity, and measurable impact.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300">
          A snapshot of architectures and digital products engineered by the
          ORELIX team across AI, cloud infrastructure, and enterprise SaaS.
        </p>
      </div>

      <div className="mt-14 space-y-8">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.title}
            className="rounded-2xl border border-white/10 bg-[#0e0e16] p-8 transition hover:border-violet-500/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                {study.category}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {study.client}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold text-white">
              {study.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
              {study.outcome}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="text-sm text-zinc-400">
          Looking for deeper technical walkthroughs or architecture references?
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20"
        >
          Request a Case Study Briefing
        </Link>
      </div>
    </div>
  );
}
