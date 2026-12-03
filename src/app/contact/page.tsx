"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronLeft,
  Clock,
  Lightbulb,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { KineticHeadline } from "@/components/Kinetic";
import { Reveal } from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STAGES = [
  { label: "New Business Idea", hint: "Starting from scratch", icon: Lightbulb },
  { label: "Business Automation", hint: "Replace manual work", icon: Workflow },
  { label: "System Modernization", hint: "Upgrade what you have", icon: RefreshCw },
  { label: "Enterprise Scale", hint: "Multi-branch & complex", icon: Building2 },
];

const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"];

const STEPS = ["Solutions", "Stage", "Details", "Review"];

const NEXT_STEPS = [
  { t: "We review your brief", d: "Usually within 24 hours" },
  { t: "Free discovery call", d: "Goals, scope & budget" },
  { t: "Clear proposal", d: "Fixed scope, timeline & quote" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ───────────────────────── Small building blocks ───────────────────────── */

function FloatingField({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
  textarea,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  textarea?: boolean;
  optional?: boolean;
}) {
  const base =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition-[border-color,box-shadow,background-color] focus:border-violet-400/70 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(124,58,237,0.15)] focus:outline-none";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={4} required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} className={`${base} resize-none`} />
      ) : (
        <input id={id} type={type} required={required} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-zinc-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-500 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-violet-300"
      >
        {label}
        {optional && <span className="ml-1 text-zinc-600">(optional)</span>}
      </label>
    </div>
  );
}

function StepHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-6">
      <h3 className="font-display text-2xl font-bold text-white sm:text-[1.7rem]">{title}</h3>
      <p className="mt-1.5 text-sm text-zinc-400">{sub}</p>
    </div>
  );
}

function SummaryRow({ label, children, onEdit }: { label: string; children: ReactNode; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="font-extended text-[8.5px] tracking-[0.24em] text-zinc-500">{label}</p>
        <div className="mt-1.5 text-sm text-white">{children}</div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-violet-300 transition-colors hover:bg-white/[0.06] hover:text-white"
      >
        <Pencil className="h-3 w-3" aria-hidden="true" /> Edit
      </button>
    </div>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function ContactPage() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [scopes, setScopes] = useState<string[]>([]);
  const [stage, setStage] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const valid = [
    scopes.length > 0,
    stage !== "",
    name.trim() !== "" && EMAIL_RE.test(email.trim()) && message.trim() !== "",
    true,
  ];

  function go(to: number) {
    setDir(to > step ? 1 : -1);
    setStep(to);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3 && valid[step]) go(step + 1);
  }

  function toggleScope(scope: string) {
    setScopes((prev) => (prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]));
  }

  const brief = [
    `Hello ORELIX,`,
    `Name: ${name || "Prospective Client"}`,
    `Email: ${email || "N/A"}`,
    phone ? `Phone: ${phone}` : null,
    `Solutions: ${scopes.join(", ")}`,
    `Stage: ${stage}`,
    timeline ? `Timeline: ${timeline}` : null,
    `Details: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappBriefHref = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(brief)}`;
  const emailBriefHref = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(`ORELIX Project Inquiry — ${scopes.join(", ")}`)}&body=${encodeURIComponent(brief)}`;

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="relative overflow-hidden pb-28 pt-36 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute -top-32 right-[10%] h-[480px] w-[620px] rounded-full bg-violet-600/[0.18] blur-[150px]" />
        <div className="animate-aurora-slow absolute bottom-0 left-[-10%] h-[400px] w-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ═══════════ LEFT ═══════════ */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal y={12}>
                <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
                  <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
                  LET&apos;S TALK
                </p>
              </Reveal>
              <KineticHeadline
                delay={0.1}
                className="font-display mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl"
                lines={[
                  ["Let's build", "text-chrome-gradient"],
                  ["something amazing.", "text-plasma-gradient"],
                ]}
              />
              <Reveal delay={0.3}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
                  Tell us about your idea in under a minute. We&apos;ll turn it into a clear plan, free of charge.
                </p>
              </Reveal>

              {/* Contact card */}
              <Reveal delay={0.4}>
                <div className="liquid-glass mt-10 overflow-hidden rounded-[28px]">
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-gradient-to-r from-emerald-500/[0.14] to-transparent p-5 transition-colors hover:from-emerald-500/25"
                  >
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.8)]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                        <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-300" />
                        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#0b0b12] bg-emerald-300" />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-white">Chat on WhatsApp</span>
                      <span className="block text-xs text-emerald-200/80">Fastest reply · {COMPANY.contact.phoneDisplay}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                  </a>
                  <div className="grid grid-cols-2 divide-x divide-white/[0.07] border-t border-white/[0.07]">
                    <a href={COMPANY.contact.phoneHref} className="group flex items-center gap-3 p-5 transition-colors hover:bg-white/[0.04]">
                      <Phone className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-[11px] text-zinc-500">Call us</span>
                        <span className="block truncate text-sm font-medium text-white">{COMPANY.contact.phoneDisplay}</span>
                      </span>
                    </a>
                    <a href={COMPANY.contact.emailHref} className="group flex items-center gap-3 p-5 transition-colors hover:bg-white/[0.04]">
                      <Mail className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-[11px] text-zinc-500">Email us</span>
                        <span className="block truncate text-sm font-medium text-white">{COMPANY.contact.email}</span>
                      </span>
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* What happens next */}
              <Reveal delay={0.5}>
                <div className="mt-10">
                  <p className="flex items-center gap-2 font-extended text-[9px] tracking-[0.26em] text-zinc-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> WHAT HAPPENS NEXT
                  </p>
                  <ol className="relative mt-6 space-y-6 pl-8">
                    <span aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-violet-400/70 via-violet-400/25 to-transparent" />
                    {NEXT_STEPS.map((s, i) => (
                      <li key={s.t} className="relative">
                        <span className="absolute -left-8 top-0.5 flex h-[19px] w-[19px] items-center justify-center rounded-full border border-violet-400/50 bg-[#0a0a12] font-mono text-[9px] text-violet-200">
                          {i + 1}
                        </span>
                        <p className="text-sm font-semibold text-white">{s.t}</p>
                        <p className="mt-0.5 text-xs text-zinc-500">{s.d}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ═══════════ RIGHT: WIZARD ═══════════ */}
          <Reveal delay={0.2} className="lg:col-span-7">
            <div className="glow-border relative rounded-[32px] bg-[#08080f]/95 shadow-[0_40px_100px_-40px_rgba(124,58,237,0.45)] backdrop-blur-xl">
              {/* Header + progress */}
              <div className="border-b border-white/[0.07] px-6 pb-5 pt-6 sm:px-9 sm:pt-8">
                <div className="flex items-center justify-between">
                  <p className="font-extended text-[9px] tracking-[0.26em] text-violet-300">PROJECT BRIEF</p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    Step <span className="text-white">{step + 1}</span> / {STEPS.length}
                  </p>
                </div>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-fuchsia-400"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                </div>
                <ol className="mt-4 grid grid-cols-4 gap-2">
                  {STEPS.map((label, i) => {
                    const done = i < step;
                    const current = i === step;
                    const reachable = i <= step || valid.slice(0, i).every(Boolean);
                    return (
                      <li key={label}>
                        <button
                          type="button"
                          disabled={!reachable}
                          onClick={() => go(i)}
                          aria-current={current ? "step" : undefined}
                          className={`flex w-full items-center gap-1.5 text-left text-[11px] font-medium transition-colors disabled:cursor-not-allowed ${
                            current ? "text-white" : done ? "text-violet-300 hover:text-white" : "text-zinc-600"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] ${
                              done ? "bg-violet-500 text-white" : current ? "border border-white/60" : "border border-white/15"
                            }`}
                          >
                            {done ? <Check className="h-2.5 w-2.5" aria-hidden="true" /> : i + 1}
                          </span>
                          <span className={current ? "truncate" : "hidden truncate sm:inline"}>{label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Animated step body */}
                <div className="relative min-h-[430px] overflow-hidden px-6 py-8 sm:px-9">
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: dir * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: dir * -40 }}
                      transition={{ duration: 0.32, ease: EASE }}
                    >
                      {step === 0 && (
                        <fieldset>
                          <legend className="sr-only">Which solutions do you need?</legend>
                          <StepHeading title="What can we build for you?" sub="Pick one or more. You can change this later." />
                          <div className="grid gap-3 sm:grid-cols-2">
                            {CORE_SERVICES.map((s) => {
                              const on = scopes.includes(s.shortTitle);
                              const Icon = getIcon(s.id);
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  onClick={() => toggleScope(s.shortTitle)}
                                  aria-pressed={on}
                                  className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                                    on ? "border-transparent text-white" : "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:bg-white/[0.04]"
                                  }`}
                                  style={
                                    on
                                      ? {
                                          background: `linear-gradient(135deg, color-mix(in srgb, ${s.accent} 28%, transparent), color-mix(in srgb, ${s.accent} 8%, transparent))`,
                                          boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${s.accent} 70%, transparent), 0 12px 32px -16px ${s.accent}`,
                                        }
                                      : undefined
                                  }
                                >
                                  <span
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-105"
                                    style={{ background: on ? s.accent : "rgba(255,255,255,0.06)" }}
                                  >
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold">{s.shortTitle}</span>
                                    <span className="mt-0.5 block font-extended text-[8px] tracking-[0.2em] text-zinc-500">{s.tag}</span>
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                      on ? "scale-100 border-white bg-white text-[#07070d]" : "scale-90 border-white/20"
                                    }`}
                                  >
                                    {on && <Check className="h-3 w-3" aria-hidden="true" />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>
                      )}

                      {step === 1 && (
                        <div className="space-y-8">
                          <fieldset>
                            <legend className="sr-only">Where is your project today?</legend>
                            <StepHeading title="Where are you today?" sub="This helps us plan the right approach." />
                            <div className="grid gap-3 sm:grid-cols-2">
                              {STAGES.map(({ label, hint, icon: Icon }) => {
                                const on = stage === label;
                                return (
                                  <button
                                    key={label}
                                    type="button"
                                    onClick={() => setStage(label)}
                                    aria-pressed={on}
                                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                                      on
                                        ? "border-violet-400/70 bg-violet-500/15 text-white shadow-[0_12px_32px_-16px_rgba(124,58,237,0.9)]"
                                        : "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:bg-white/[0.04]"
                                    }`}
                                  >
                                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white" : "bg-white/[0.06] text-zinc-400"}`}>
                                      <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span>
                                      <span className="block text-sm font-semibold">{label}</span>
                                      <span className="mt-0.5 block text-xs text-zinc-500">{hint}</span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </fieldset>
                          <fieldset>
                            <legend className="text-sm font-semibold text-white">
                              Ideal timeline <span className="font-normal text-zinc-500">(optional)</span>
                            </legend>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {TIMELINES.map((t) => {
                                const on = timeline === t;
                                return (
                                  <button
                                    key={t}
                                    type="button"
                                    onClick={() => setTimeline(on ? "" : t)}
                                    aria-pressed={on}
                                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                                      on ? "border-white bg-white text-[#07070d]" : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-white"
                                    }`}
                                  >
                                    {t}
                                  </button>
                                );
                              })}
                            </div>
                          </fieldset>
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <StepHeading title="Tell us about you" sub="So we know who to reply to, and what you have in mind." />
                          <div className="grid gap-3 sm:grid-cols-2">
                            <FloatingField id="name" label="Full name" value={name} onChange={setName} required autoComplete="name" />
                            <FloatingField id="email" label="Email address" type="email" value={email} onChange={setEmail} required autoComplete="email" />
                          </div>
                          <div className="mt-3">
                            <FloatingField id="phone" label="Phone / WhatsApp" type="tel" value={phone} onChange={setPhone} autoComplete="tel" optional />
                          </div>
                          <div className="mt-3">
                            <FloatingField id="message" label="Your idea or challenge" value={message} onChange={setMessage} required textarea />
                          </div>
                          <p className="mt-3 text-xs text-zinc-500">Tip: mention key features, your users, and any systems you already use.</p>
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <div className="flex items-center gap-4">
                            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                              <span className="animate-ping-soft absolute inset-0 rounded-full bg-violet-500/40" />
                              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_0_30px_rgba(124,58,237,0.6)]">
                                <Check className="h-5 w-5" aria-hidden="true" />
                              </span>
                            </span>
                            <div>
                              <h3 className="font-display text-2xl font-bold text-white">Your brief is ready</h3>
                              <p className="text-sm text-zinc-400">Check the details, then send it in one tap.</p>
                            </div>
                          </div>

                          <div className="mt-6 divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5">
                            <SummaryRow label="SOLUTIONS" onEdit={() => go(0)}>
                              <div className="flex flex-wrap gap-1.5">
                                {scopes.map((sc) => (
                                  <span key={sc} className="rounded-full bg-violet-500/15 px-2.5 py-1 text-xs text-violet-100">{sc}</span>
                                ))}
                              </div>
                            </SummaryRow>
                            <SummaryRow label="STAGE & TIMELINE" onEdit={() => go(1)}>
                              {stage}
                              {timeline && <span className="text-zinc-400"> · {timeline}</span>}
                            </SummaryRow>
                            <SummaryRow label="CONTACT" onEdit={() => go(2)}>
                              {name} <span className="text-zinc-400">· {email}{phone && ` · ${phone}`}</span>
                            </SummaryRow>
                            <SummaryRow label="YOUR IDEA" onEdit={() => go(2)}>
                              <p className="line-clamp-3 text-zinc-300">{message}</p>
                            </SummaryRow>
                          </div>

                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <a
                              href={whatsappBriefHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(16,185,129,0.8)] transition-transform hover:scale-[1.02]"
                            >
                              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send via WhatsApp
                            </a>
                            <a
                              href={emailBriefHref}
                              className="btn-plasma-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#07070d] transition-transform hover:scale-[1.02]"
                            >
                              <Mail className="h-4 w-4" aria-hidden="true" /> Send via Email
                            </a>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer nav */}
                <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-5 sm:px-9">
                  <button
                    type="button"
                    onClick={() => go(Math.max(0, step - 1))}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-zinc-400 transition-all hover:bg-white/[0.05] hover:text-white ${
                      step === 0 ? "pointer-events-none opacity-0" : ""
                    }`}
                    tabIndex={step === 0 ? -1 : 0}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back
                  </button>

                  {step < 3 ? (
                    <button
                      type="submit"
                      disabled={!valid[step]}
                      className="btn-plasma-sheen group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-[#07070d] shadow-[0_0_36px_-8px_rgba(167,139,250,0.7)] transition-all hover:shadow-[0_0_46px_-6px_rgba(167,139,250,0.9)] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500 disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                    >
                      {step === 2 ? "Review brief" : "Continue"}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-enabled:group-hover:translate-x-0.5 group-disabled:from-white/10 group-disabled:to-white/5 group-disabled:text-zinc-500">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <p className="text-xs text-zinc-500">We reply within 24 hours.</p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
