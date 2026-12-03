import { Check, Headset, KeyRound, Layers, Lock, MessageCircle, ScrollText, ShieldCheck, Zap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

/* All dashboards, chats and charts below are illustrative UI, hidden from
   assistive tech; the real message lives in each card's heading + copy. */

function Eyebrow({ children, tone = "text-violet-300" }: { children: string; tone?: string }) {
  return <p className={`font-extended text-[9px] tracking-[0.26em] ${tone}`}>{children}</p>;
}

/** Big card: a mini live dashboard with an area chart and a floating toast. */
function DashboardMock() {
  const line = "M0,78 C28,70 44,74 70,58 S118,40 146,46 S196,30 222,22 S270,14 300,6";
  return (
    <div aria-hidden="true" className="relative mt-10">
      {/* floating toast */}
      <div className="animate-float absolute -top-5 right-3 z-10 flex items-center gap-2.5 rounded-xl border border-emerald-400/25 bg-[#071510]/90 px-3 py-2 shadow-[0_12px_30px_-10px_rgba(16,185,129,0.5)] backdrop-blur sm:right-6">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20">
          <Check className="h-3.5 w-3.5 text-emerald-300" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-white">New order synced</p>
          <p className="text-[10px] text-emerald-300/80">Stock updated automatically</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#030307]/90 shadow-[0_30px_60px_-30px_rgba(220,38,38,0.6)]">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
          </div>
          <span className="rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-zinc-500">your-business.app/dashboard</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            live
          </span>
        </div>

        <div className="grid grid-cols-[44px_1fr]">
          {/* sidebar */}
          <div className="flex flex-col items-center gap-3 border-r border-white/[0.06] py-4">
            <span className="h-6 w-6 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-5 w-5 rounded-md ${i === 0 ? "bg-white/15" : "bg-white/[0.05]"}`} />
            ))}
          </div>

          <div className="p-4 sm:p-5">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { k: "Revenue", v: "+32%", up: true },
                { k: "Orders", v: "1,284", up: true },
                { k: "Automated", v: "86%", up: false },
              ].map((m) => (
                <div key={m.k} className="rounded-xl border border-white/[0.05] bg-white/[0.03] p-3">
                  <p className="text-[10px] text-zinc-500">{m.k}</p>
                  <p className="font-display mt-1 flex items-baseline gap-1.5 text-base font-bold text-white sm:text-lg">
                    {m.v}
                    {m.up && <span className="text-[10px] font-semibold text-emerald-400">▲</span>}
                  </p>
                </div>
              ))}
            </div>

            {/* area chart */}
            <div className="relative mt-4 h-28 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3">
              <div className="absolute inset-x-3 top-1/3 border-t border-dashed border-white/[0.05]" />
              <div className="absolute inset-x-3 top-2/3 border-t border-dashed border-white/[0.05]" />
              <svg viewBox="0 0 300 90" preserveAspectRatio="none" className="relative h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="why-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#b91c1c" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="why-line" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#16a34a" />
                    <stop offset="100%" stopColor="#e9d5ff" />
                  </linearGradient>
                </defs>
                <path d={`${line} L300,90 L0,90 Z`} fill="url(#why-area)" />
                <path d={line} fill="none" stroke="url(#why-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="absolute right-3 top-3 flex h-2.5 w-2.5 -translate-y-[2px] translate-x-1/2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-violet-300" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(248,113,113,0.9)]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Six-week sprint track, four weeks shipped and a live demo this week. */
function DemoTrack() {
  const weeks = ["W1", "W2", "W3", "W4", "W5", "W6"];
  const done = 4;
  return (
    <div aria-hidden="true" className="mt-7">
      <div className="relative">
        <div className="absolute left-3 right-3 top-3 h-px bg-white/10" />
        <div
          className="absolute left-3 top-3 h-px bg-gradient-to-r from-indigo-500 to-violet-300 shadow-[0_0_10px_rgba(248,113,113,0.9)]"
          style={{ width: `calc(${((done - 1) / (weeks.length - 1)) * 100}% - ${((done - 1) / (weeks.length - 1)) * 24}px)` }}
        />
        <div className="relative flex justify-between">
          {weeks.map((w, i) => (
            <div key={w} className="flex flex-col items-center gap-2">
              <span
                className={`relative flex h-6 w-6 items-center justify-center rounded-full ${
                  i < done - 1
                    ? "bg-gradient-to-br from-violet-600 to-indigo-500 text-white"
                    : i === done - 1
                      ? "bg-white text-violet-700 shadow-[0_0_18px_4px_rgba(248,113,113,0.6)]"
                      : "border border-dashed border-white/20 bg-[#07070d]"
                }`}
              >
                {i === done - 1 && <span className="animate-ping-soft absolute inset-0 rounded-full border border-violet-300" />}
                {i < done && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className={`font-mono text-[10px] ${i < done ? "text-zinc-300" : "text-zinc-600"}`}>{w}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
        <span className="flex items-center gap-2 text-[11px] text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]" />
          Live demo · this Friday
        </span>
        <span className="font-mono text-[10px] text-violet-300">4 / 6 shipped</span>
      </div>
    </div>
  );
}

/** Shield with orbiting rings + the safeguards as chips. */
function ShieldVisual() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 flex h-52 w-52 items-center justify-center">
      <span className="absolute h-52 w-52 rounded-full border border-white/[0.04]" />
      <span className="absolute h-36 w-36 rounded-full border border-dashed border-violet-400/20" />
      <span className="animate-orbit-fast absolute h-36 w-36 rounded-full">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-300 shadow-[0_0_12px_3px_rgba(248,113,113,0.8)]" />
      </span>
      <span className="animate-ping-soft absolute h-20 w-20 rounded-full border border-violet-400/40" />
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-600/40 to-indigo-700/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_40px_-6px_rgba(220,38,38,0.8)] transition-transform duration-500 group-hover:scale-110">
        <ShieldCheck className="h-9 w-9 text-violet-100" strokeWidth={1.4} />
      </span>
    </div>
  );
}

/** 24h response: a tiny chat thread. */
function ChatMock() {
  return (
    <div aria-hidden="true" className="mt-6 space-y-2">
      <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-white/[0.06] bg-white/[0.05] px-3 py-2 text-[11px] text-zinc-300">
        Can you build us a booking system?
      </div>
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-violet-600 to-indigo-600 px-3 py-2 text-[11px] text-white shadow-[0_8px_20px_-8px_rgba(220,38,38,0.8)]">
        Absolutely. Let&apos;s plan it together.
      </div>
      <div className="flex w-fit items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.04] px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-zinc-400 motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  );
}

/** Grows with you: one branch → a network. */
function GrowthMock() {
  const stages = [
    { label: "1 branch", n: 1 },
    { label: "10", n: 4 },
    { label: "100+", n: 9 },
  ];
  return (
    <div aria-hidden="true" className="mt-6 flex items-end justify-between gap-3">
      {stages.map((s, si) => (
        <div key={s.label} className="flex flex-1 flex-col items-center gap-2">
          <div
            className={`grid w-full place-content-center gap-1 rounded-xl border p-2.5 transition-colors duration-500 ${
              si === 2 ? "border-emerald-400/30 bg-emerald-500/10 group-hover:border-emerald-300/50" : "border-white/[0.06] bg-white/[0.02]"
            }`}
            style={{ gridTemplateColumns: `repeat(${Math.ceil(Math.sqrt(s.n))}, minmax(0, 1fr))`, height: `${46 + si * 18}px` }}
          >
            {Array.from({ length: s.n }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-[3px] bg-gradient-to-br from-indigo-300 to-violet-500" />
            ))}
          </div>
          <span className="font-mono text-[10px] text-zinc-500">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Long-term support: the journey after launch. */
function SupportMock() {
  const steps = ["Launch", "Maintain", "Upgrade", "Scale"];
  return (
    <div aria-hidden="true" className="relative mt-7">
      <div className="absolute left-2 right-2 top-[7px] h-px bg-gradient-to-r from-fuchsia-500 via-violet-400 to-indigo-400/30" />
      <div className="relative flex justify-between">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <span
              className={`h-3.5 w-3.5 rounded-full border-2 ${
                i === 0 ? "border-fuchsia-300 bg-fuchsia-500 shadow-[0_0_12px_rgba(245,158,11,0.9)]" : "border-violet-300/70 bg-[#07070d]"
              }`}
            />
            <span className="font-mono text-[10px] text-zinc-400">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SMALL_CARDS = [
  {
    icon: MessageCircle,
    eyebrow: "DIRECT",
    title: "24h response",
    text: "Talk directly to the people building your product.",
    accent: "from-violet-600/40 to-violet-600/5 text-violet-200",
    glow: "bg-violet-600/20",
    visual: <ChatMock />,
  },
  {
    icon: Layers,
    eyebrow: "SCALABLE",
    title: "Grows with you",
    text: "Architectures that handle one branch or one hundred.",
    accent: "from-emerald-600/40 to-emerald-600/5 text-emerald-200",
    glow: "bg-emerald-600/20",
    visual: <GrowthMock />,
  },
  {
    icon: Headset,
    eyebrow: "PARTNERSHIP",
    title: "Long-term support",
    text: "Maintenance, upgrades and priority help after launch.",
    accent: "from-fuchsia-600/40 to-fuchsia-600/5 text-fuchsia-200",
    glow: "bg-fuchsia-600/20",
    visual: <SupportMock />,
  },
];

export default function WhyOrelixBento() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#040409] py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-obsidian-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_60%)]" />
        <div className="animate-aurora absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]" />
        <div className="animate-aurora-slow absolute -bottom-40 right-0 h-[360px] w-[520px] rounded-full bg-emerald-700/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="WHY ORELIX"
          align="center"
          title={
            <>
              Technology that works <span className="text-plasma-gradient">smarter</span> for you.
            </>
          }
          description="Six reasons businesses trust us with the systems they run on every day."
        />

        <StaggerGroup className="mt-16 grid gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* ── Tailored: hero card ── */}
          <StaggerItem className="md:col-span-6 lg:col-span-7 lg:row-span-2">
            <SpotlightCard className="glow-border flex h-full flex-col justify-between rounded-3xl p-8 sm:p-10">
              {/* glow kept inside the card (no overflow-hidden here: it would clip the glow-border ring) */}
              <div aria-hidden="true" className="pointer-events-none absolute -inset-8 overflow-hidden rounded-3xl sm:-inset-10">
                <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3">
                  <Eyebrow>100% TAILORED</Eyebrow>
                  <span className="h-px flex-1 bg-gradient-to-r from-violet-400/40 to-transparent" />
                </div>
                <h3 className="font-display mt-5 max-w-md text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-[2.6rem]">
                  Built around <span className="text-plasma-gradient">your business</span>, not a template.
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  Every workflow, screen and report is shaped to how your team actually works, so the software fits on day one and grows with you.
                </p>
              </div>
              <DashboardMock />
            </SpotlightCard>
          </StaggerItem>

          {/* ── Weekly demos ── */}
          <StaggerItem className="md:col-span-3 lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-3xl p-8">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-emerald-600/20 blur-3xl" />
              <div className="relative flex items-start justify-between">
                <div>
                  <Eyebrow>TRANSPARENT</Eyebrow>
                  <h3 className="font-display mt-3 text-2xl font-bold text-white">Weekly live demos</h3>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-600/40 to-emerald-600/5 text-emerald-200 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="relative mt-2 text-sm text-zinc-400">See real progress every week, with no black boxes.</p>
              <DemoTrack />
            </SpotlightCard>
          </StaggerItem>

          {/* ── Secure ── */}
          <StaggerItem className="md:col-span-3 lg:col-span-5">
            <SpotlightCard className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-8">
              <ShieldVisual />
              <Eyebrow>PROTECTED</Eyebrow>
              <div className="relative mt-20">
                <h3 className="font-display text-2xl font-bold text-white">Secure by design</h3>
                <p className="mt-2 max-w-xs text-sm text-zinc-400">Your data is protected from day one, not added as an afterthought.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[
                    { icon: KeyRound, label: "Role-based access" },
                    { icon: ScrollText, label: "Audit logs" },
                    { icon: Lock, label: "Encrypted data" },
                  ].map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1 text-[11px] font-medium text-violet-100"
                    >
                      <Icon className="h-3 w-3 text-violet-300" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </StaggerItem>

          {/* ── Three small cards ── */}
          {SMALL_CARDS.map(({ icon: Icon, eyebrow, title, text, accent, glow, visual }) => (
            <StaggerItem key={title} className="md:col-span-2 lg:col-span-4">
              <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-3xl p-7">
                <div aria-hidden="true" className={`pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full blur-3xl ${glow}`} />
                <div className="relative flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <h3 className="font-display mt-1 text-xl font-bold text-white">{title}</h3>
                  </div>
                </div>
                <p className="relative mt-4 text-sm text-zinc-400">{text}</p>
                <div className="relative mt-auto">{visual}</div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
