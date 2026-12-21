import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";
import ExpandingPanels, { type PanelItem } from "@/components/ExpandingPanels";
import HeroWatermark from "@/components/HeroWatermark";
import { KineticHeadline, Magnetic } from "@/components/Kinetic";
import { Reveal } from "@/components/MotionPrimitives";
import { INDUSTRIES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Custom software, apps, CRM/ERP and AI solutions for retail, restaurants, healthcare, education, logistics and real estate — built by ORELIX.",
};

const PANELS: PanelItem[] = INDUSTRIES.map((ind) => ({
  id: ind.id,
  number: ind.number,
  label: ind.title,
  title: ind.title,
  highlight: ind.highlight,
  eyebrow: ind.tag,
  description: ind.summary,
  bullets: ind.builds,
  chips: ind.solutions,
  href: "/contact",
  cta: "Discuss my project",
  icon: ind.id,
  accent: ind.accent,
}));

export default function IndustriesPage() {
  return (
    <div className="legacy-dark relative overflow-hidden">
      {/* ═══════════ HEADER ═══════════ */}
      <section className="relative pb-16 pt-36 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -top-28 left-1/3 h-[420px] w-[620px] rounded-full bg-indigo-600/20 blur-[140px]" />
          <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        </div>
        <HeroWatermark size="compact" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
              INDUSTRIES WE EMPOWER
            </p>
          </Reveal>
          <KineticHeadline
            delay={0.1}
            className="font-display mt-5 max-w-4xl text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
            lines={[
              ["Built for your industry.", "text-chrome-gradient"],
              ["Shaped for your business.", "text-plasma-gradient"],
            ]}
          />
          <Reveal delay={0.35}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300">
              Every sector has its own headaches. Here&apos;s how ORELIX turns them into smooth, automated systems that save time and grow revenue.
            </p>
            <nav aria-label="Jump to an industry" className="mt-9 flex flex-wrap gap-2">
              {INDUSTRIES.map((ind) => {
                const Icon = getIcon(ind.id);
                return (
                  <a
                    key={ind.id}
                    href={`#${ind.id}`}
                    className="liquid-glass group inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-semibold text-zinc-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full transition-transform group-hover:scale-110" style={{ background: ind.accent }}>
                      <Icon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    {ind.title}
                  </a>
                );
              })}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ EXPANDING PANELS ═══════════ */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-5 hidden items-center justify-end gap-2 text-xs text-zinc-500 lg:flex">
            <MousePointerClick className="h-4 w-4 text-violet-400" aria-hidden="true" />
            Hover an industry to see what we can build
          </Reveal>
          <Reveal delay={0.1}>
            <ExpandingPanels items={PANELS} ariaLabel="Industries overview" size="lg" deepLink />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ BEFORE / AFTER ═══════════ */}
      <BeforeAfter />

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
              Let&apos;s make your idea the <span className="text-plasma-gradient">next big thing.</span>
            </h2>
            <p className="mt-5 text-base text-zinc-400">Don&apos;t see your industry? If your business runs on people, data or customers, we can build for it. Book a free discovery call and get a clear plan.</p>
            <div className="mt-9">
              <Magnetic>
                <Link
                  href="/contact"
                  className="btn-plasma-sheen group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-7 pr-2.5 text-sm font-semibold text-[#07070d]"
                >
                  Book a free discovery call
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
