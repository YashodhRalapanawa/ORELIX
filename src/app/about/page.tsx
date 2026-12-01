import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ORELIX, our engineering philosophy, and the standards that guide our software studio.",
};

const PRINCIPLES = [
  {
    title: "Craft Over Shortcuts",
    description:
      "We write maintainable, well-tested systems designed to evolve cleanly long after initial launch.",
  },
  {
    title: "Transparent Velocity",
    description:
      "Direct communication with senior engineers, weekly production shipping cadences, and zero black-box handoffs.",
  },
  {
    title: "Security & Resilience by Default",
    description:
      "Observability, strict access controls, and graceful failure modes are built in from day one.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          About ORELIX
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          An engineering-first studio dedicated to high-leverage software.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-300">
          ORELIX was founded to bridge the gap between ambitious product vision
          and rigorous systems engineering. We operate as embedded technical
          partners for founders and enterprise engineering leaders.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#0e0e16] p-7"
          >
            <h2 className="text-xl font-bold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-white/10 bg-[#0c0c14] p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              How We Collaborate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Whether launching a zero-to-one platform or scaling an existing
              distributed architecture, our teams integrate seamlessly with your
              workflows, repositories, and deployment pipelines.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-2xl font-bold text-violet-300">Senior-Only</p>
              <p className="mt-1 text-xs text-zinc-400">Engineering Teams</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-2xl font-bold text-violet-300">Global</p>
              <p className="mt-1 text-xs text-zinc-400">Async &amp; Live Coverage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
