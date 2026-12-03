import Link from "next/link";
import {
  ArrowUpRight,
  Headset,
  Layers,
  MessageCircle,
  MousePointerClick,
  ShieldCheck,
  Zap,
} from "lucide-react";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import ExpandingPanels, { type PanelItem } from "@/components/ExpandingPanels";
import FAQSection from "@/components/FAQ";
import HeroOrbit from "@/components/HeroOrbit";
import ProcessTimeline from "@/components/ProcessTimeline";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import TechMarquee from "@/components/TechMarquee";
import { KineticHeadline, Magnetic, RotatingWords } from "@/components/Kinetic";
import { AnimatedMetric, Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES, INDUSTRIES } from "@/lib/company";

const SERVICE_PANELS: PanelItem[] = CORE_SERVICES.map((s) => ({
  id: s.id,
  number: s.number,
  label: s.title,
  title: s.title,
  highlight: s.highlight,
  eyebrow: s.tag,
  description: s.summary,
  chips: s.stack,
  href: `/services#${s.id}`,
  cta: "Explore solution",
  icon: s.id,
  accent: s.accent,
}));

const INDUSTRY_PANELS: PanelItem[] = INDUSTRIES.map((ind) => ({
  id: ind.id,
  number: ind.number,
  label: ind.title,
  title: ind.title,
  highlight: ind.highlight,
  eyebrow: ind.tag,
  description: ind.summary,
  bullets: ind.builds,
  href: "/industries",
  cta: "See what we can build",
  icon: ind.id,
  accent: ind.accent,
}));

function HoverHint({ text = "Hover a panel to explore" }: { text?: string }) {
  return (
    <p className="hidden items-center gap-2 text-xs text-zinc-500 lg:inline-flex">
      <MousePointerClick className="h-4 w-4 text-violet-400" aria-hidden="true" />
      {text}
    </p>
  );
}

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pt-36">
        <AmbientBackdrop posterPath="/hero-poster.png" videoPath="/hero-video.mp4" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-violet-700/25 blur-[120px]" />
          <div className="animate-aurora-slow absolute -right-32 bottom-0 h-[420px] w-[520px] rounded-full bg-indigo-600/20 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal y={14}>
                <div className="liquid-glass inline-flex items-center gap-3 rounded-full py-1.5 pl-3 pr-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs text-zinc-200">Accepting new projects</span>
                  <span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
                  <span className="hidden font-extended text-[9px] tracking-[0.24em] text-violet-200 sm:inline">{COMPANY.motto.toUpperCase()}</span>
                </div>
              </Reveal>

              <KineticHeadline
                delay={0.15}
                className="font-display mt-7 text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.2rem]"
                lines={[
                  ["Smart Solutions.", "text-chrome-gradient"],
                  ["Greater Possibilities.", "text-plasma-gradient"],
                ]}
              />

              <Reveal delay={0.45} y={16}>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {COMPANY.hook}
                </p>
                <p className="font-display mt-4 text-lg font-semibold text-white sm:text-xl">
                  We build{" "}
                  <RotatingWords
                    className="text-violet-gradient"
                    words={["custom software.", "web & mobile apps.", "CRM & ERP systems.", "business suites.", "AI automation."]}
                  />
                </p>
              </Reveal>

              <Reveal delay={0.55} y={16}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Link
                      href="/contact"
                      className="btn-plasma-sheen group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-7 pr-2.5 text-sm font-semibold text-[#07070d] shadow-[0_0_40px_-6px_rgba(167,139,250,0.6)] transition-shadow hover:shadow-[0_0_56px_-4px_rgba(167,139,250,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                    >
                      Start Your Project
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <Link
                      href="/services"
                      className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-[1.05rem] text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                    >
                      Explore Services
                    </Link>
                  </Magnetic>
                </div>
              </Reveal>

              <Reveal delay={0.65} y={16}>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-7">
                  {[
                    { node: <AnimatedMetric target={5} suffix="+" />, label: "Core solution pillars" },
                    { node: <AnimatedMetric target={100} suffix="%" />, label: "Tailored to you" },
                    { node: <AnimatedMetric target={24} suffix="h" />, label: "Response time" },
                  ].map((m) => (
                    <div key={m.label}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{m.node}</dd>
                      <dd className="mt-1 text-xs text-zinc-400">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.3} y={30}>
                <HeroOrbit />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* ═══════════ SERVICES — EXPANDING PANELS ═══════════ */}
      <section className="relative py-24 md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-20 h-[400px] w-[500px] rounded-full bg-violet-700/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="OUR SOLUTIONS"
            title={
              <>
                Five disciplines,
                <br />
                <span className="text-plasma-gradient">one integrated partner.</span>
              </>
            }
            description="From bespoke software to intelligent automation, every solution is engineered to work together, never in isolation."
            action={<HoverHint />}
          />
          <Reveal delay={0.1} className="mt-14">
            <ExpandingPanels items={SERVICE_PANELS} ariaLabel="ORELIX solutions" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ WHY ORELIX — BENTO ═══════════ */}
      <section className="relative border-y border-white/[0.06] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="WHY ORELIX"
            align="center"
            title={
              <>
                Technology that works <span className="text-plasma-gradient">smarter</span> for you.
              </>
            }
          />

          <StaggerGroup className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-5 md:grid-cols-6 lg:grid-cols-12">
            {/* Tailored — large */}
            <StaggerItem className="md:col-span-6 lg:col-span-7 lg:row-span-2">
              <SpotlightCard className="flex h-full flex-col justify-between overflow-hidden p-8 sm:p-10">
                <div>
                  <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">100% TAILORED</p>
                  <h3 className="font-display mt-4 max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Built around your business, not a template.
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
                    Every workflow, screen and report is shaped to how your team actually works, so the software fits on day one and grows with you.
                  </p>
                </div>
                {/* mini live dashboard */}
                <div aria-hidden="true" className="mt-10 rounded-2xl border border-white/10 bg-[#030307]/80 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="font-mono text-[10px] text-emerald-300">● live</span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {[
                      ["Revenue", "+32%"],
                      ["Orders", "1,284"],
                      ["Automation", "86%"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-[10px] text-zinc-500">{k}</p>
                        <p className="font-display mt-1 text-lg font-bold text-white">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex h-24 items-end gap-2">
                    {[40, 65, 50, 80, 60, 95, 70, 88, 75, 100, 82, 92].map((h, i) => (
                      <span
                        key={i}
                        className="animate-bar flex-1 rounded-t-md bg-gradient-to-t from-violet-700/60 to-indigo-400"
                        style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
                      />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>

            {/* Weekly demos */}
            <StaggerItem className="md:col-span-3 lg:col-span-5">
              <SpotlightCard className="flex h-full flex-col justify-between p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">TRANSPARENT</p>
                    <h3 className="font-display mt-3 text-2xl font-bold text-white">Weekly live demos</h3>
                  </div>
                  <Zap className="h-6 w-6 text-violet-300" aria-hidden="true" />
                </div>
                <div aria-hidden="true" className="mt-6 flex items-end gap-2">
                  {["W1", "W2", "W3", "W4", "W5", "W6"].map((w, i) => (
                    <div key={w} className="flex flex-1 flex-col items-center gap-2">
                      <span
                        className={`h-10 w-full rounded-lg ${i < 4 ? "bg-gradient-to-t from-violet-600 to-indigo-400" : "border border-dashed border-white/15"}`}
                      />
                      <span className="font-mono text-[10px] text-zinc-500">{w}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-zinc-400">See real progress every week, with no black boxes.</p>
              </SpotlightCard>
            </StaggerItem>

            {/* Secure */}
            <StaggerItem className="md:col-span-3 lg:col-span-5">
              <SpotlightCard className="relative flex h-full flex-col justify-between overflow-hidden p-8">
                <div aria-hidden="true" className="absolute -right-8 -top-8 flex h-44 w-44 items-center justify-center">
                  <span className="animate-ping-soft absolute h-24 w-24 rounded-full border border-violet-400/40" />
                  <span className="absolute h-32 w-32 rounded-full border border-white/[0.06]" />
                  <span className="absolute h-44 w-44 rounded-full border border-white/[0.04]" />
                  <ShieldCheck className="h-12 w-12 text-violet-300" strokeWidth={1.25} />
                </div>
                <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">PROTECTED</p>
                <div className="mt-16">
                  <h3 className="font-display text-2xl font-bold text-white">Secure by design</h3>
                  <p className="mt-2 text-sm text-zinc-400">Role-based access, audit logs and encrypted data from day one.</p>
                </div>
              </SpotlightCard>
            </StaggerItem>

            {[
              { icon: MessageCircle, k: "DIRECT", t: "24h response", d: "Talk directly to the people building your product." },
              { icon: Layers, k: "SCALABLE", t: "Grows with you", d: "Architectures that handle one branch or one hundred." },
              { icon: Headset, k: "PARTNERSHIP", t: "Long-term support", d: "Maintenance, upgrades and priority help after launch." },
            ].map(({ icon: Icon, k, t, d }) => (
              <StaggerItem key={t} className="md:col-span-2 lg:col-span-4">
                <SpotlightCard className="flex h-full flex-col justify-between p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/30 to-indigo-600/10 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="mt-8">
                    <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">{k}</p>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">{t}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{d}</p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ═══════════ INDUSTRIES — EXPANDING PANELS ═══════════ */}
      <section className="relative py-24 md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-32 h-[400px] w-[500px] rounded-full bg-indigo-700/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="INDUSTRIES WE EMPOWER"
            title={
              <>
                Whatever you run,
                <br />
                <span className="text-plasma-gradient">we&apos;ll make it smarter.</span>
              </>
            }
            description="See what we can build for your industry, then let's shape it around your business."
            action={
              <Link
                href="/industries"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
              >
                Explore all industries
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
              </Link>
            }
          />
          <Reveal delay={0.1} className="mt-14">
            <ExpandingPanels items={INDUSTRY_PANELS} ariaLabel="Industries ORELIX builds for" size="lg" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section className="relative border-t border-white/[0.06] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="HOW WE DELIVER"
                title={
                  <>
                    From idea to launch, <span className="text-plasma-gradient">without the guesswork.</span>
                  </>
                }
                description="A clear, four-stage process with weekly checkpoints, so you always know what is being built and why."
              />
              <Reveal delay={0.15}>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                >
                  Book a discovery call
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="relative py-24 md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[520px] rounded-full bg-violet-700/10 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <FAQSection />
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="relative pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="glow-border relative overflow-hidden rounded-[36px] bg-[#05050b] px-6 py-20 text-center sm:px-16 sm:py-28">
              <div aria-hidden="true" className="bg-obsidian-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
              <div aria-hidden="true" className="animate-slow-glow absolute left-1/2 top-1/2 h-72 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[110px]" />
              <div className="relative mx-auto max-w-3xl">
                <p className="font-extended text-[10px] tracking-[0.3em] text-violet-300">{COMPANY.motto.toUpperCase()}</p>
                <h2 className="font-display mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-chrome-gradient sm:text-6xl">
                  Let&apos;s build something <span className="text-plasma-gradient">amazing</span> together.
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-base text-zinc-300">
                  Get a free consultation on your next software system, app or AI solution.
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <Magnetic>
                    <Link
                      href="/contact"
                      className="btn-plasma-sheen group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-7 pr-2.5 text-sm font-semibold text-[#07070d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                    >
                      Start a Conversation
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <a
                      href={COMPANY.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-7 py-[1.05rem] text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
