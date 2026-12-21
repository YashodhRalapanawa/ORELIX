import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  FileCheck2,
  FileSearch,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import HeroWatermark from "@/components/HeroWatermark";
import { KineticHeadline } from "@/components/Kinetic";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to ORELIX in Colombo, Sri Lanka. WhatsApp, call or email us about your business idea and get a clear plan, free of charge.",
};

/** Same promises the site makes elsewhere (FAQ, "We reply within 24 hours"). */
const TRUST = [
  { icon: Sparkles, label: "Free consultation" },
  { icon: Clock, label: "Reply within 24 hours" },
  { icon: ShieldCheck, label: "No obligation" },
];

const NEXT_STEPS = [
  { icon: FileSearch, title: "We read your message", text: "And reply within 24 hours." },
  { icon: PhoneCall, title: "Free discovery call", text: "We talk through goals, scope and budget." },
  { icon: FileCheck2, title: "Clear proposal", text: "Fixed scope, timeline and quote. No surprises." },
];

export default function ContactPage() {
  const c = COMPANY.contact;

  return (
    <div className="legacy-dark relative overflow-hidden">
      <section className="relative pb-24 pt-36 md:pb-32 md:pt-44">
        {/* same backdrop as the About page header */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -top-24 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
          <div className="bg-obsidian-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        </div>
        {/* logo watermark, kept to the header area like on About / Industries */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] md:h-[640px]">
          <HeroWatermark size="compact" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* ═══════════ HEADER ═══════════ */}
          <div className="mx-auto max-w-3xl text-center">
            <Reveal y={12}>
              <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
                CONTACT US
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-violet-400" />
              </p>
            </Reveal>
            <KineticHeadline
              delay={0.1}
              className="font-display mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
              lines={[
                ["Let's talk about", "text-chrome-gradient"],
                ["your next project.", "text-plasma-gradient"],
              ]}
            />
            <Reveal delay={0.3}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Have an idea or a problem to solve? Reach us the way that suits you, or send a quick message below.
              </p>
              <ul className="mt-7 flex flex-wrap justify-center gap-2">
                {TRUST.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    <Icon className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* ═══════════ CONTACT OPTIONS + FORM ═══════════ */}
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            {/* Left: ways to reach us */}
            <StaggerGroup className="flex flex-col gap-4 lg:col-span-5">
              {/* WhatsApp: the fastest way */}
              <StaggerItem>
                <a
                  href={c.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/[0.16] via-emerald-500/[0.05] to-transparent p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_12px_30px_-10px_rgba(16,185,129,0.9)]">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                    <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                      <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-300" />
                      <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#06100c] bg-emerald-300" />
                    </span>
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg font-bold text-white">WhatsApp</span>
                      <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-extended text-[7.5px] tracking-[0.2em] text-emerald-200">FASTEST REPLY</span>
                    </span>
                    <span className="mt-1 block text-sm text-emerald-100/80">Chat with us directly · {c.phoneDisplay}</span>
                  </span>
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 text-emerald-200 transition-all duration-300 group-hover:rotate-45 group-hover:bg-emerald-400 group-hover:text-[#03140c]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </StaggerItem>

              {/* Email + Call */}
              <StaggerItem>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { href: c.emailHref, icon: Mail, title: "Email us", value: c.email },
                    { href: c.phoneHref, icon: Phone, title: "Call us", value: c.phoneDisplay },
                  ].map(({ href, icon: Icon, title, value }) => (
                    <a
                      key={title}
                      href={href}
                      className="obsidian-glass group flex min-w-0 flex-col gap-5 rounded-3xl border border-white/[0.08] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                    >
                      <span className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/40 to-indigo-600/10 text-violet-200 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:rotate-45 group-hover:text-violet-300" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-zinc-500">{title}</span>
                        <span className="mt-1 block truncate text-[15px] font-semibold text-white">{value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </StaggerItem>

              {/* Location */}
              <StaggerItem>
                <a
                  href={c.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="obsidian-glass group relative block overflow-hidden rounded-3xl border border-white/[0.08] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                >
                  {/* stylised map */}
                  <div aria-hidden="true" className="relative h-36 overflow-hidden border-b border-white/[0.06] bg-[#06060d]">
                    <div className="bg-obsidian-grid absolute inset-0 opacity-80 [background-size:28px_28px]" />
                    <svg viewBox="0 0 400 144" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                      <path d="M-10 110 C 80 90, 120 120, 200 80 S 330 40, 410 60" fill="none" stroke="rgba(167,139,250,0.25)" strokeWidth="2" />
                      <path d="M60 -10 C 90 50, 150 60, 170 160" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                      <path d="M250 -10 C 240 50, 300 90, 280 160" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                    </svg>
                    <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-indigo-500/[0.12] to-transparent" />
                    <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                      <span className="relative flex h-10 w-10 items-center justify-center">
                        <span className="animate-ping-soft absolute inset-0 rounded-full bg-violet-500/40" />
                        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_0_30px_rgba(124,58,237,0.7)] transition-transform duration-300 group-hover:-translate-y-1">
                          <MapPin className="h-5 w-5" />
                        </span>
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <p className="text-xs text-zinc-500">Based in</p>
                      <p className="mt-1 text-[15px] font-semibold text-white">{c.location}</p>
                      <p className="mt-1 text-xs text-zinc-400">Working with clients across Sri Lanka &amp; worldwide · {c.timezone}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-violet-300 transition-colors group-hover:text-white">
                      Map <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            </StaggerGroup>

            {/* Right: quick message */}
            <Reveal delay={0.15} className="lg:col-span-7">
              <div className="glow-border relative h-full rounded-[32px] bg-[#08080f]/95 shadow-[0_40px_100px_-40px_rgba(124,58,237,0.45)]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                  <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
                </div>
                <div className="relative p-6 sm:p-9">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.9)]">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">Send us a message</h2>
                      <p className="text-sm text-zinc-400">Takes less than a minute.</p>
                    </div>
                  </div>
                  <div className="mt-7">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ═══════════ WHAT HAPPENS NEXT ═══════════ */}
          <Reveal delay={0.1}>
            <div className="mt-20">
              <div className="flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <p className="font-extended text-[9px] tracking-[0.28em] text-zinc-400">WHAT HAPPENS NEXT</p>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>
              <ol className="mt-8 grid gap-4 md:grid-cols-3">
                {NEXT_STEPS.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="group relative flex items-start gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-violet-400/30">
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-200 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] text-violet-300">STEP 0{i + 1}</p>
                      <p className="mt-1 text-[15px] font-semibold text-white">{title}</p>
                      <p className="mt-1 text-sm text-zinc-400">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
