import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

const PILLARS = [
  {
    title: "AI-Native Systems",
    description:
      "Production LLM workflows, autonomous pipelines, and intelligent retrieval engines engineered for low latency.",
    tag: "Intelligence",
  },
  {
    title: "Cloud & Distributed Platforms",
    description:
      "High-availability microservices, event-driven backends, and resilient infrastructure built to scale cleanly.",
    tag: "Architecture",
  },
  {
    title: "Precision Product Interfaces",
    description:
      "Fast, accessible web applications crafted with modern TypeScript, design systems, and crisp interaction design.",
    tag: "Experience",
  },
];

const METRICS = [
  { value: "99.98%", label: "Target Platform Uptime" },
  { value: "<40ms", label: "Edge Response Profile" },
  { value: "100%", label: "Type-Safe Architecture" },
];

export default function HomePage() {
  const heroVideoUrl = withBasePath("/hero-video.mp4");
  const logoAssetUrl = withBasePath("/logo.svg");

  return (
    <div className="relative overflow-hidden">
      {/* Ambient violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[880px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]"
      />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              NEXT-GENERATION SOFTWARE STUDIO
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:leading-[1.08]">
              Engineering software that moves at{" "}
              <span className="bg-gradient-to-r from-zinc-100 via-violet-300 to-violet-500 bg-clip-text text-transparent">
                quantum velocity.
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
              ORELIX partners with forward-thinking companies to architect,
              design, and ship mission-critical cloud systems, AI products, and
              refined web applications.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)] transition hover:bg-violet-500"
              >
                Start a Conversation
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                Explore Our Work
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {METRICS.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual / Future Hero Video Container */}
          <div className="lg:col-span-5">
            <div
              data-hero-video-src={heroVideoUrl}
              data-logo-src={logoAssetUrl}
              className="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-b from-[#12121e] to-[#090910] p-6 shadow-[0_0_60px_rgba(139,92,246,0.16)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="font-mono text-xs text-zinc-400">
                  orelix://runtime/core
                </span>
              </div>

              <div className="mt-6 flex aspect-video flex-col items-center justify-center rounded-xl border border-dashed border-violet-500/30 bg-[#07070c]/90 p-6 text-center">
                <span className="rounded-full bg-violet-500/15 px-3 py-1 font-mono text-[11px] font-medium text-violet-300">
                  HERO REEL READY
                </span>
                <p className="mt-3 text-base font-semibold text-zinc-100">
                  ORELIX Interactive Showcase
                </p>
                <p className="mt-1 max-w-xs text-xs text-zinc-400">
                  Configured for basePath-aware media playback at{" "}
                  <code className="rounded bg-white/5 px-1.5 py-0.5 text-violet-300">
                    {heroVideoUrl}
                  </code>
                </p>
              </div>

              <div className="mt-6 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3.5 py-2 text-zinc-300">
                  <span>pipeline.deploy(&quot;edge-cluster&quot;)</span>
                  <span className="text-violet-400">READY</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3.5 py-2 text-zinc-300">
                  <span>telemetry.latency.p99</span>
                  <span className="text-emerald-400">14.2 ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="border-t border-white/10 bg-[#0a0a10] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Built for depth, speed, and reliability
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-violet-300 transition hover:text-violet-200"
            >
              View all engineering services &rarr;
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-white/10 bg-[#0e0e17] p-7 transition hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]"
              >
                <span className="inline-block rounded-md bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-300">
                  {pillar.tag}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
