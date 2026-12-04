import {
  ArrowRight,
  BarChart3,
  Check,
  FileCheck2,
  Layers,
  LifeBuoy,
  MessageCircle,
  PhoneCall,
  SlidersHorizontal,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

/** Everyday problems every sector shares, and what changes once they're solved. */
const BEFORE_AFTER = [
  {
    before: "Orders, bookings and stock tracked across notebooks and spreadsheets.",
    after: "One live system where every sale, booking and item updates itself.",
    icon: Layers,
  },
  {
    before: "Customer messages lost between WhatsApp, calls and social DMs.",
    after: "Every enquiry captured and followed up, even after hours.",
    icon: MessageCircle,
  },
  {
    before: "Hours every week typing up reports, invoices and reminders.",
    after: "Reports, invoices and reminders that go out automatically.",
    icon: Zap,
  },
  {
    before: "No clear picture of what's actually making you money.",
    after: "A real-time dashboard of sales, costs and top performers.",
    icon: BarChart3,
  },
  {
    before: "Growing means hiring more people for the same paperwork.",
    after: "Automation that handles repeat work, so your team can focus on growth.",
    icon: TrendingUp,
  },
];

/** Kept in line with the FAQ answers in lib/company.ts. */
const PROMISES = [
  { icon: PhoneCall, title: "Free discovery call", text: "Talk through your idea with no cost and no commitment." },
  { icon: FileCheck2, title: "Fixed-scope proposal", text: "A transparent quote with no surprises later." },
  { icon: SlidersHorizontal, title: "You stay in control", text: "Easy admin panels, team training and full documentation." },
  { icon: LifeBuoy, title: "Support after launch", text: "Maintenance, upgrades and priority help as you grow." },
];

/** Rose strike line that draws across the "today" text on row hover. */
const STRIKE =
  "bg-[linear-gradient(rgba(251,113,133,0.75),rgba(251,113,133,0.75))] bg-no-repeat bg-[length:0%_1.5px] bg-[position:0_60%] [box-decoration-break:clone] [-webkit-box-decoration-break:clone] transition-[background-size,color] duration-700 group-hover:bg-[length:100%_1.5px] group-hover:text-zinc-500";

export default function BeforeAfter() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#040409] py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_60%)]" />
        <div className="animate-aurora absolute -left-40 top-1/3 h-[380px] w-[480px] rounded-full bg-rose-600/[0.06] blur-[140px]" />
        <div className="animate-aurora-slow absolute -right-32 top-1/4 h-[460px] w-[560px] rounded-full bg-violet-700/15 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="SOUND FAMILIAR?"
          align="center"
          title={
            <>
              Less busywork. <span className="text-plasma-gradient">More business.</span>
            </>
          }
          description="Whatever your industry, the same problems hold businesses back. Here's what changes when your systems are built around the way you work."
        />

        {/* legend */}
        <Reveal delay={0.1}>
          <div aria-hidden="true" className="mt-10 flex items-center justify-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/[0.06] px-4 py-1.5 font-extended text-[9px] tracking-[0.24em] text-rose-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              TODAY
            </span>
            <span className="h-px w-10 bg-gradient-to-r from-rose-400/50 to-violet-400/70 sm:w-16" />
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 font-extended text-[9px] tracking-[0.24em] text-violet-100">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_8px_rgba(196,181,253,0.9)]" />
              WITH ORELIX
            </span>
          </div>
        </Reveal>

        {/* comparison rows */}
        <StaggerGroup className="mt-10 space-y-4">
          {BEFORE_AFTER.map(({ before, after, icon: Icon }, i) => (
            <StaggerItem key={after}>
              <div className="group relative grid overflow-hidden rounded-3xl border border-white/[0.07] bg-[#06060c] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-violet-400/30 hover:shadow-[0_30px_70px_-35px_rgba(124,58,237,0.7)] lg:grid-cols-[1fr_76px_1fr]">
                {/* TODAY */}
                <div className="relative flex items-center gap-4 bg-[linear-gradient(90deg,rgba(244,63,94,0.05),transparent_70%)] p-5 sm:p-6">
                  <span aria-hidden="true" className="hidden w-6 shrink-0 font-mono text-[11px] text-zinc-600 sm:block">
                    0{i + 1}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-400/15 bg-rose-500/[0.07] text-rose-300/70 transition-colors duration-500 group-hover:text-rose-300">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    <span className="sr-only">Today: </span>
                    <span className={STRIKE}>{before}</span>
                  </p>
                </div>

                {/* connector */}
                <div aria-hidden="true" className="relative flex h-10 items-center justify-center lg:h-auto">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-rose-400/20 via-white/10 to-violet-400/40 lg:inset-x-0" />
                  <span className="relative flex h-9 w-9 rotate-90 items-center justify-center rounded-full border border-violet-400/30 bg-[#0b0b16] text-violet-300 transition-all duration-500 group-hover:border-violet-300 group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-indigo-600 group-hover:text-white group-hover:shadow-[0_0_24px_2px_rgba(139,92,246,0.6)] lg:rotate-0">
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* WITH ORELIX */}
                <div className="btn-plasma-sheen relative flex items-center gap-4 bg-gradient-to-br from-violet-600/[0.16] via-indigo-600/[0.08] to-transparent p-5 sm:p-6">
                  <span className="pointer-events-none absolute inset-y-4 left-0 hidden w-px bg-gradient-to-b from-transparent via-violet-400/50 to-transparent lg:block" />
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.9)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-white sm:text-[15px]">
                    <span className="sr-only">With ORELIX: </span>
                    {after}
                  </p>
                  <Check
                    aria-hidden="true"
                    className="ml-auto hidden h-4 w-4 shrink-0 text-emerald-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block"
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* promises */}
        <Reveal delay={0.1}>
          <div className="mt-20">
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
              <p className="font-extended text-[9px] tracking-[0.28em] text-zinc-400">EVERY PROJECT COMES WITH</p>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-[border-color,transform,background-color] duration-500 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-emerald-500/[0.03]"
                >
                  <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/25 to-emerald-500/5 text-emerald-200 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20">
                      <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="relative mt-5 text-[15px] font-semibold text-white">{title}</p>
                  <p className="relative mt-1.5 text-xs leading-relaxed text-zinc-400">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
