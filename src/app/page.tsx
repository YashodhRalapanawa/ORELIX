import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Building2,
  Code2,
  LineChart,
  MessageCircle,
  Smartphone,
  Zap,
} from "lucide-react";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import SpotlightCard from "@/components/SpotlightCard";
import TechMarquee from "@/components/TechMarquee";
import {
  AnimatedMetric,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { withBasePath } from "@/lib/basePath";
import { COMPANY, CORE_SERVICES } from "@/lib/company";

const SERVICE_ICONS = {
  "custom-software": Code2,
  "web-mobile": Smartphone,
  "crm-erp": LineChart,
  "business-management": Building2,
  "ai-digital": Bot,
} as const;

const BENTO_SPANS = [
  "md:col-span-6",
  "md:col-span-6",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

const FEATURED_WORK = [
  {
    client: "AETHERGRID",
    category: "CRM & ERP Architecture",
    title: "Real-Time Operations & Telemetry Core",
    metric: "-68% Latency",
    image: "/work-cloud.png",
  },
  {
    client: "VORTEX NEURAL",
    category: "AI & Digital Solutions",
    title: "Citation-Backed Multi-Modal Intelligence Suite",
    metric: "85% Automated",
    image: "/work-ai.png",
  },
  {
    client: "KINETIX CORE",
    category: "Business Management System",
    title: "Enterprise Ledger & Multi-Branch Control Hub",
    metric: "3× Faster Ops",
    image: "/work-fintech.png",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Vision & Discovery",
    description:
      "We map your business idea, operational bottlenecks, and growth roadmap into a crisp, risk-free technical blueprint.",
  },
  {
    step: "02",
    title: "Custom Engineering",
    description:
      "Tailored software, web & mobile apps, CRM/ERP modules, and AI automation built in transparent weekly milestones.",
  },
  {
    step: "03",
    title: "Luxury Polish & QA",
    description:
      "Rigorous testing, responsive precision, and fluid interaction craft so every screen elevates your brand.",
  },
  {
    step: "04",
    title: "Launch & Growth",
    description:
      "Smooth rollout, team onboarding, and long-term technical stewardship built around your ongoing success.",
  },
];

export default function HomePage() {
  const emblemSrc = withBasePath("/orelix-emblem.png");

  return (
    <div className="relative overflow-hidden">
      {/* CINEMATIC FULL-BLEED HERO */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden pb-24 pt-16 md:pb-32 md:pt-24">
        <AmbientBackdrop
          posterPath="/hero-poster.png"
          videoPath="/hero-video.mp4"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <Reveal delay={0.04} y={18}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-500/[0.08] px-4 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
                  <span className="font-extended text-[10px] tracking-[0.26em] text-violet-200">
                    {COMPANY.motto.toUpperCase()}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.12} y={24}>
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                  <span className="text-chrome-gradient">Smart Solutions.</span>
                  <br />
                  <span className="text-plasma-gradient">
                    Greater Possibilities.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.2} y={20}>
                <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {COMPANY.hook} From custom software and mobile apps to CRM,
                  ERP, and AI-powered systems, ORELIX engineers technology that
                  works smarter for your business.
                </p>
              </Reveal>

              <Reveal delay={0.28} y={18}>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-plasma-sheen group inline-flex items-center gap-2.5 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_36px_rgba(124,58,237,0.48)] transition-[transform,box-shadow] duration-200 hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(129,140,248,0.68)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                  >
                    <span>Start Your Project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-200 backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </Reveal>

              {/* Animated Executive Metrics Bar */}
              <Reveal delay={0.36} y={18}>
                <div className="grid grid-cols-3 gap-6 border-t border-white/[0.1] pt-8 sm:max-w-lg">
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                      <AnimatedMetric target={5} suffix="+" />
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Core Solution Pillars
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                      <AnimatedMetric target={99.9} decimals={1} suffix="%" />
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      System Reliability
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                      <AnimatedMetric target={100} suffix="%" />
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Tailored to Business
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Luxury Emblem & Studio Core Monolith */}
            <div className="lg:col-span-5">
              <Reveal delay={0.22} y={28}>
                <SpotlightCard className="p-7 sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                      <span className="font-extended text-[10px] tracking-[0.22em] text-zinc-300">
                        ORELIX STUDIO
                      </span>
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      ACCEPTING PROJECTS
                    </span>
                  </div>

                  {/* Floating Official Emblem Showcase */}
                  <div className="relative my-7 flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#030307] px-6 py-10">
                    <div
                      aria-hidden="true"
                      className="animate-slow-glow pointer-events-none absolute h-36 w-36 rounded-full bg-violet-600/25 blur-3xl"
                    />
                    <img
                      src={emblemSrc}
                      alt="ORELIX Emblem"
                      width={204}
                      height={204}
                      className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_0_28px_rgba(124,58,237,0.55)] sm:h-28 sm:w-28"
                    />
                    <p className="mt-5 font-extended text-[10px] tracking-[0.26em] text-zinc-400">
                      INNOVATION &bull; PROGRESS &bull; SUCCESS
                    </p>
                  </div>

                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-2.5">
                      <span className="text-zinc-400">solutions.suite</span>
                      <span className="text-violet-300">WEB / MOBILE / AI</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-2.5">
                      <span className="text-zinc-400">enterprise.core</span>
                      <span className="text-emerald-300">CRM &amp; ERP READY</span>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES MARQUEE */}
      <TechMarquee />

      {/* OUR SOLUTIONS — 5-PILLAR LUXURY BENTO GRID */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
                  OUR SOLUTIONS
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
                  Technology engineered to make your business work smarter.
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
              >
                <span>Explore All 5 Solutions</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-12">
            {CORE_SERVICES.map((service, index) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
              return (
                <StaggerItem
                  key={service.id}
                  className={BENTO_SPANS[index] ?? "md:col-span-4"}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-wider text-violet-300/90">
                          {service.tag}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-violet-500/10 text-violet-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="font-display mt-6 text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {service.summary}
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white"
                    >
                      <span>View deliverables</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <div className="plasma-divider mx-auto max-w-7xl" aria-hidden="true" />

      {/* SELECTED WORK SHOWCASE */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
                  SELECTED ENGAGEMENTS
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
                  Flagship systems delivered at scale.
                </h2>
              </div>
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-7 lg:grid-cols-3">
            {FEATURED_WORK.map((project) => (
              <StaggerItem key={project.title}>
                <Link
                  href="/work"
                  className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                >
                  <SpotlightCard className="flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#04040a]">
                      <img
                        src={withBasePath(project.image)}
                        alt={`${project.client} — ${project.title}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05050b] via-transparent to-transparent opacity-80" />
                      <span className="absolute right-4 top-4 rounded-full border border-violet-400/40 bg-[#05050c]/80 px-3 py-1 font-mono text-[11px] font-semibold text-violet-200 backdrop-blur-md">
                        {project.metric}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <p className="font-extended text-[10px] tracking-[0.22em] text-zinc-400">
                          {project.client} &bull; {project.category}
                        </p>
                        <h3 className="font-display mt-3 text-xl font-bold text-white transition-colors group-hover:text-violet-200">
                          {project.title}
                        </h3>
                      </div>
                      <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                        <span>Inspect Architecture</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ENGINEERING PROCESS TIMELINE */}
      <section className="relative border-t border-white/[0.08] bg-[#040409] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
                HOW WE DELIVER
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
                Turning your business vision into reality.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="obsidian-glass relative h-full rounded-2xl border border-white/[0.08] p-7">
                  <span className="font-extended text-xs tracking-[0.25em] text-violet-400">
                    /{item.step}
                  </span>
                  <h3 className="font-display mt-5 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* EXECUTIVE CTA BANNER */}
      <section className="relative py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SpotlightCard className="overflow-hidden p-10 text-center sm:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[110px]"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-200">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{COMPANY.motto}</span>
                </div>
                <h2 className="font-display mt-6 text-3xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
                  Your business deserves technology that works smarter.
                </h2>
                <p className="mt-4 text-base text-zinc-300">
                  Let&apos;s build something amazing together. Reach out today
                  for a tailored consultation on your next software system, app,
                  or AI solution.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-plasma-sheen inline-flex items-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 px-8 py-4 text-sm font-semibold text-white shadow-[0_0_38px_rgba(124,58,237,0.5)] transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-7 py-4 text-sm font-semibold text-emerald-200 transition-colors hover:border-emerald-400/65 hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
