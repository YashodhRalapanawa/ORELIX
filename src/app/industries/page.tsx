import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, MousePointerClick } from "lucide-react";
import ExpandingPanels, { type PanelItem } from "@/components/ExpandingPanels";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import { KineticHeadline, Magnetic } from "@/components/Kinetic";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY, INDUSTRIES } from "@/lib/company";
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
  href: `#${ind.id}`,
  cta: "See details",
  icon: ind.id,
  accent: ind.accent,
}));

export default function IndustriesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* ═══════════ HEADER ═══════════ */}
      <section className="relative pb-16 pt-36 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -top-28 left-1/3 h-[420px] w-[620px] rounded-full bg-indigo-600/20 blur-[140px]" />
          <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        </div>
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
            <ExpandingPanels items={PANELS} ariaLabel="Industries overview" size="lg" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ INDUSTRY CARDS ═══════════ */}
      <section className="relative border-t border-white/[0.06] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="SOLUTIONS BY SECTOR"
            title={
              <>
                Pick your industry. <span className="text-plasma-gradient">We&apos;ll handle the tech.</span>
              </>
            }
          />
          <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const Icon = getIcon(ind.id);
              return (
                <StaggerItem key={ind.id} className="h-full">
                  <article id={ind.id} className="h-full scroll-mt-32">
                    <SpotlightCard className="relative flex h-full flex-col overflow-hidden p-8">
                      <div aria-hidden="true" className="absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl" style={{ background: `color-mix(in srgb, ${ind.accent} 35%, transparent)` }} />
                      <div className="relative flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: ind.accent }}>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-display text-outline-faint text-5xl font-bold">{ind.number}</span>
                      </div>
                      <p className="relative mt-6 font-extended text-[9px] tracking-[0.26em] text-zinc-400">{ind.tag}</p>
                      <h2 className="font-display relative mt-2 text-2xl font-bold text-white">{ind.title}</h2>
                      <p className="relative mt-3 text-sm leading-relaxed text-zinc-400">{ind.summary}</p>
                      <ul className="relative mt-6 space-y-2.5 border-t border-white/[0.08] pt-6">
                        {ind.builds.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-200">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full" style={{ background: `color-mix(in srgb, ${ind.accent} 45%, transparent)` }}>
                              <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="relative mt-auto pt-7">
                        <div className="flex flex-wrap gap-1.5">
                          {ind.solutions.map((sol) => (
                            <span key={sol} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-zinc-300">
                              {sol}
                            </span>
                          ))}
                        </div>
                        <Link
                          href="/contact"
                          className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                        >
                          Discuss my project
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Don't see yours? */}
          <Reveal delay={0.1}>
            <div className="liquid-glass mt-6 flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Don&apos;t see your industry?</h3>
                <p className="mt-1 text-sm text-zinc-400">If your business runs on people, data or customers, we can build for it. Tell us how you work.</p>
              </div>
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Tell us on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
              Let&apos;s make your idea the <span className="text-plasma-gradient">next big thing.</span>
            </h2>
            <p className="mt-5 text-base text-zinc-400">Book a free discovery call and get a clear plan for your idea.</p>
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
