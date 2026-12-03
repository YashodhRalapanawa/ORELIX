import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Eye, HeartHandshake } from "lucide-react";
import ExpandingPanels, { type PanelItem } from "@/components/ExpandingPanels";
import SectionHeading from "@/components/SectionHeading";
import EmblemCore from "@/components/EmblemCore";
import SpotlightCard from "@/components/SpotlightCard";
import { KineticHeadline, Magnetic } from "@/components/Kinetic";
import { AnimatedMetric, Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover ORELIX — Smart Solutions. Greater Possibilities. Built on Innovation, Progress, and Your Success.",
};

const PILLAR_META = [
  { id: "innovation", accent: "#7c3aed" },
  { id: "progress", accent: "#6366f1" },
  { id: "success", accent: "#c026d3" },
];

const PILLAR_PANELS: PanelItem[] = COMPANY.pillars.map((p, i) => ({
  id: PILLAR_META[i].id,
  number: `0${i + 1}`,
  label: p.title,
  title: p.title,
  highlight: p.title,
  eyebrow: "CORE VALUE",
  description: p.description,
  href: "/contact",
  cta: "Work with us",
  icon: PILLAR_META[i].id,
  accent: PILLAR_META[i].accent,
}));

const PRINCIPLES = [
  { icon: Eye, title: "Clarity first", text: "Plain-language plans, transparent pricing and weekly demos. You always know where your project stands." },
  { icon: Compass, title: "Built to fit", text: "We design around your real workflows rather than forcing your business into generic software." },
  { icon: HeartHandshake, title: "Partners, not vendors", text: "We stay beside you after launch, improving and scaling the system as your business grows." },
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* ═══════════ HEADER ═══════════ */}
      <section className="relative pb-20 pt-36 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -top-24 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
          <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal y={12}>
              <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
                ABOUT ORELIX
              </p>
            </Reveal>
            <KineticHeadline
              delay={0.1}
              className="font-display mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
              lines={[
                ["Innovating", "text-chrome-gradient"],
                ["Beyond Limits.", "text-plasma-gradient"],
              ]}
            />
            <Reveal delay={0.35}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300">
                ORELIX was built on a simple conviction:{" "}
                <span className="font-semibold text-white">your business deserves technology that works smarter.</span>{" "}
                We combine bespoke software engineering, modern web &amp; mobile craft, CRM/ERP architecture, and applied AI to turn ambitious business visions into lasting digital advantage.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-4">
            <div className="relative mx-auto flex aspect-square max-w-[340px] items-center justify-center">
              <div aria-hidden="true" className="animate-slow-glow absolute inset-[18%] rounded-full bg-violet-600/20 blur-[70px]" />
              <div aria-hidden="true" className="animate-orbit absolute inset-0 rounded-full border border-dashed border-white/10" />
              <div aria-hidden="true" className="animate-orbit-fast-reverse absolute inset-[12%] rounded-full border border-violet-400/20" />
              <EmblemCore className="relative w-[58%]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PILLARS — EXPANDING PANELS ═══════════ */}
      <section className="relative pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="WHAT WE STAND FOR"
            title={
              <>
                Innovation. Progress. <span className="text-plasma-gradient">Your success.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-14">
            <ExpandingPanels items={PILLAR_PANELS} ariaLabel="ORELIX core values" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PRINCIPLES ═══════════ */}
      <section className="relative border-y border-white/[0.06] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="HOW WE WORK"
            align="center"
            title={
              <>
                Principles that guide <span className="text-plasma-gradient">every build.</span>
              </>
            }
          />
          <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title}>
                <SpotlightCard className="h-full p-8 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/30 to-indigo-600/10 text-violet-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-outline-faint text-5xl font-bold">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-8 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{text}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ═══════════ METRICS + PARTNER BAND ═══════════ */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="glow-border relative overflow-hidden rounded-[32px] bg-[#06060c] p-8 sm:p-12 lg:p-14">
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-600/25 blur-[100px]" />
              <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="font-extended text-[10px] tracking-[0.26em] text-violet-300">HOW WE PARTNER</p>
                  <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Dedicated to turning ideas into <span className="text-violet-gradient">dependable software.</span>
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    Whether you are launching a fresh startup product or modernizing a multi-branch operation with custom ERP and AI workflows, ORELIX collaborates directly with you from concept to launch—and beyond.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Magnetic>
                      <Link href="/contact" className="btn-plasma-sheen inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#07070d]">
                        Start a conversation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Magnetic>
                    <a
                      href={COMPANY.contact.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
                    >
                      Follow on Facebook <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-4 lg:col-span-6">
                  {[
                    { v: <AnimatedMetric target={5} />, l: "Core digital solution lines", grad: true },
                    { v: <AnimatedMetric target={24} suffix="h" />, l: "Direct partner response", grad: true },
                    { v: "End-to-End", l: "Design, build & support" },
                    { v: "Remote-first", l: "Serving Sri Lanka & worldwide" },
                  ].map((m) => (
                    <div key={m.l} className="flex flex-col-reverse rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-colors hover:border-violet-400/30">
                      <dt className="mt-2 text-xs text-zinc-400">{m.l}</dt>
                      <dd className={`font-display text-3xl font-bold ${m.grad ? "text-plasma-gradient" : "text-white"}`}>{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
