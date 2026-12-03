import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, MousePointerClick } from "lucide-react";
import ExpandingPanels, { type PanelItem } from "@/components/ExpandingPanels";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import { KineticHeadline, Magnetic } from "@/components/Kinetic";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ORELIX solutions: Custom Software Development, Web & Mobile Applications, CRM & ERP Systems, Business Management Systems, and AI & Digital Solutions.",
};

const PANELS: PanelItem[] = CORE_SERVICES.map((s) => ({
  id: s.id,
  number: s.number,
  label: s.title,
  title: s.title,
  highlight: s.highlight,
  eyebrow: s.tag,
  description: s.summary,
  bullets: s.deliverables,
  href: `#${s.id}`,
  cta: "See full details",
  icon: s.id,
  accent: s.accent,
}));

const ENGAGEMENT_MODELS = [
  {
    tier: "DISCOVERY",
    title: "Solution Blueprint",
    cadence: "Fast consultation",
    description:
      "Turn your business idea into a clear architecture, feature scope, timeline, and investment plan before development begins.",
    includes: ["Requirements workshop", "Technical architecture", "Timeline & fixed quote"],
  },
  {
    tier: "MOST POPULAR",
    title: "End-to-End Product Build",
    cadence: "Concept to launch",
    description:
      "Full design and engineering ownership for your custom software, web & mobile application, or CRM/ERP platform with weekly demos.",
    includes: ["UX/UI design", "Full-stack engineering", "QA, launch & training"],
    featured: true,
  },
  {
    tier: "LONG-TERM",
    title: "Dedicated Tech Partner",
    cadence: "Ongoing retainer",
    description:
      "Continuous feature expansion, AI automation upgrades, maintenance, and priority support as your business scales.",
    includes: ["Priority support", "Monthly feature sprints", "Monitoring & upgrades"],
  },
];

export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* ═══════════ HEADER ═══════════ */}
      <section className="relative pb-16 pt-36 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -top-32 right-0 h-[460px] w-[560px] rounded-full bg-violet-600/20 blur-[130px]" />
          <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
              OUR SOLUTIONS
            </p>
          </Reveal>
          <KineticHeadline
            delay={0.1}
            className="font-display mt-5 max-w-4xl text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
            lines={[
              ["Everything your business", "text-chrome-gradient"],
              ["needs to run smarter.", "text-plasma-gradient"],
            ]}
          />
          <Reveal delay={0.35}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300">
              {COMPANY.hook} Explore our five core disciplines below.
            </p>
            <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap gap-2">
              {CORE_SERVICES.map((s) => {
                const Icon = getIcon(s.id);
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="liquid-glass group inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-semibold text-zinc-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full transition-transform group-hover:scale-110" style={{ background: s.accent }}>
                      <Icon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    {s.shortTitle}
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
            Hover a panel to see what&apos;s included
          </Reveal>
          <Reveal delay={0.1}>
            <ExpandingPanels items={PANELS} ariaLabel="ORELIX services overview" size="lg" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ DETAILED SERVICE ROWS ═══════════ */}
      <section className="relative border-t border-white/[0.06] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="IN DETAIL"
            title={
              <>
                What we deliver, <span className="text-plasma-gradient">discipline by discipline.</span>
              </>
            }
          />
          <div className="mt-16 space-y-6">
            {CORE_SERVICES.map((s) => {
              const Icon = getIcon(s.id);
              return (
                <Reveal key={s.id}>
                  <article id={s.id} className="scroll-mt-32">
                    <SpotlightCard className="overflow-hidden">
                      <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
                        <div className="relative lg:col-span-5">
                          <div aria-hidden="true" className="absolute -left-10 -top-10 h-48 w-48 rounded-full blur-3xl" style={{ background: `color-mix(in srgb, ${s.accent} 30%, transparent)` }} />
                          <div className="relative flex items-center gap-4">
                            <span className="font-display text-outline text-6xl font-bold leading-none sm:text-7xl">{s.number}</span>
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-white" style={{ background: `color-mix(in srgb, ${s.accent} 35%, transparent)` }}>
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                          </div>
                          <p className="relative mt-6 font-extended text-[9px] tracking-[0.26em] text-zinc-400">{s.tag}</p>
                          <h2 className="font-display relative mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                            <span className="text-violet-gradient">{s.highlight}</span>
                            {s.title.slice(s.highlight.length)}
                          </h2>
                        </div>
                        <div className="lg:col-span-7">
                          <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">{s.summary}</p>
                          <ul className="mt-7 grid gap-3 sm:grid-cols-1">
                            {s.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm text-zinc-200">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: `color-mix(in srgb, ${s.accent} 40%, transparent)` }}>
                                  <Check className="h-3 w-3 text-white" aria-hidden="true" />
                                </span>
                                {d}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                              {s.stack.map((t) => (
                                <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <Link href="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white">
                              Discuss this solution
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ ENGAGEMENT MODELS ═══════════ */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="HOW WE ENGAGE"
            align="center"
            title={
              <>
                Flexible engagements, <span className="text-plasma-gradient">built around your goals.</span>
              </>
            }
          />
          <StaggerGroup className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((m) => (
              <StaggerItem key={m.title}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-[28px] p-8 sm:p-9 ${
                    m.featured
                      ? "glow-border bg-gradient-to-b from-violet-950/70 via-[#0a0a14] to-[#06060b] shadow-[0_30px_80px_-30px_rgba(124,58,237,0.6)] lg:-translate-y-4"
                      : "obsidian-glass border border-white/[0.08]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`font-extended text-[9px] tracking-[0.26em] ${m.featured ? "text-white" : "text-violet-300"}`}>{m.tier}</span>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-zinc-300">{m.cadence}</span>
                    </div>
                    <h3 className="font-display mt-6 text-2xl font-bold text-white sm:text-3xl">{m.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{m.description}</p>
                    <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                      {m.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-3 text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-violet-300" aria-hidden="true" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/contact"
                    className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                      m.featured
                        ? "btn-plasma-sheen bg-white text-[#07070d] hover:shadow-[0_0_36px_rgba(167,139,250,0.55)]"
                        : "border border-white/15 text-white hover:border-violet-400/60 hover:bg-white/[0.04]"
                    }`}
                  >
                    Discuss this option
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ═══════════ CTA STRIP ═══════════ */}
      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="liquid-glass flex flex-col items-start justify-between gap-6 rounded-[28px] p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">{COMPANY.motto.toUpperCase()}</p>
                <h3 className="font-display mt-2 max-w-xl text-2xl font-bold text-white">{COMPANY.closingLine}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="/contact" className="btn-plasma-sheen inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#07070d]">
                    Request a proposal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Magnetic>
                <a
                  href={COMPANY.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
