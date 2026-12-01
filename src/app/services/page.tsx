import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ORELIX software engineering, AI integration, cloud architecture, and product design services.",
};

const SERVICES = [
  {
    number: "01",
    title: "Custom Software & Platform Engineering",
    summary:
      "End-to-end engineering of web applications, customer portals, and core SaaS platforms built with strict type-safety and modular architecture.",
    deliverables: [
      "Full-stack TypeScript & Next.js applications",
      "High-throughput APIs & GraphQL/REST gateways",
      "Real-time collaboration & streaming interfaces",
    ],
  },
  {
    number: "02",
    title: "AI Systems & Intelligent Automation",
    summary:
      "Applied AI engineering that moves beyond prototypes into deterministic, observable, and cost-controlled production workflows.",
    deliverables: [
      "Retrieval-Augmented Generation (RAG) & knowledge graphs",
      "Multi-step agent orchestration & tool integration",
      "Evaluation harnesses, guardrails, and telemetry",
    ],
  },
  {
    number: "03",
    title: "Cloud Infrastructure & DevSecOps",
    summary:
      "Resilient cloud-native deployments with automated CI/CD, zero-downtime releases, and deep infrastructure observability.",
    deliverables: [
      "Containerized microservices & serverless compute",
      "Infrastructure as Code (Terraform / Pulumi)",
      "Performance auditing & security hardening",
    ],
  },
  {
    number: "04",
    title: "Product Architecture & Design Systems",
    summary:
      "Cohesive UI libraries and technical roadmaps that align engineering execution with crystal-clear user experiences.",
    deliverables: [
      "Component libraries & design tokens",
      "Accessibility & Core Web Vitals optimization",
      "Technical discovery & architecture sprints",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          Services
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Full-spectrum engineering for complex digital products.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300">
          From initial system architecture to global production scale, ORELIX
          delivers disciplined software engineering tailored to your domain.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {SERVICES.map((service) => (
          <div
            key={service.number}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e0e16] p-8 transition hover:border-violet-500/40"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-violet-400">
                /{service.number}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {service.summary}
              </p>
            </div>

            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-zinc-400">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/30 via-[#0e0e18] to-[#0e0e18] p-8 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-bold text-white">
            Need a tailored engineering engagement?
          </h3>
          <p className="mt-1 text-sm text-zinc-300">
            Let&apos;s scope your architecture, timeline, and delivery milestones.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.4)] transition hover:bg-violet-500"
        >
          Discuss Your Roadmap
        </Link>
      </div>
    </div>
  );
}
