"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Plus } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { COMPANY, FAQS } from "@/lib/company";
import { getIcon } from "@/lib/icons";

/**
 * FAQ section: topic chips + "talk to a human" card on the left,
 * glowing accordion cards on the right. Chips open & scroll to their question.
 */
export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  function jumpTo(i: number) {
    setOpen(i);
    const el = itemRefs.current[i];
    if (el && window.innerWidth < 1024) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
      {/* ═══════════ LEFT ═══════════ */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
              FAQ
            </p>
            <h2 className="font-display mt-4 text-[2.4rem] font-bold leading-[1.05] tracking-tight text-chrome-gradient sm:text-5xl lg:text-[3.4rem]">
              Questions? <br />
              <span className="text-plasma-gradient">We&apos;ve got answers.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
              Everything you need to know before starting your project. Pick a topic to jump straight in.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="FAQ topics">
              {FAQS.map((f, i) => {
                const Icon = getIcon(f.icon);
                const on = open === i;
                return (
                  <button
                    key={f.topic}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-xs font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                      on
                        ? "border-violet-400/60 bg-violet-500/15 text-white shadow-[0_8px_24px_-12px_rgba(124,58,237,0.9)]"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${on ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white" : "bg-white/[0.06]"}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {f.topic}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Talk to a human */}
          <Reveal delay={0.2}>
            <div className="relative mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-900/40 via-[#0b0b15] to-[#07070d] p-7">
              <div aria-hidden="true" className="animate-slow-glow absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-600/35 blur-3xl" />
              <div aria-hidden="true" className="bg-dot-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)]" />
              <div className="relative flex items-center gap-3">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_10px_28px_-8px_rgba(124,58,237,0.9)]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                    <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-300" />
                    <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#0b0b15] bg-emerald-400" />
                  </span>
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-white">Still have a question?</p>
                  <p className="text-xs text-zinc-400">Talk to a real person, usually within 24 hours.</p>
                </div>
              </div>
              <div className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
                <a
                  href={COMPANY.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,185,129,0.8)] transition-transform hover:scale-[1.03]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
                <a
                  href={COMPANY.contact.emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Email us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ═══════════ RIGHT: ACCORDION CARDS ═══════════ */}
      <Reveal delay={0.1} className="lg:col-span-7">
        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const Icon = getIcon(item.icon);
            const id = `faq-${i}`;
            return (
              <div
                key={item.q}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={`group relative overflow-hidden rounded-3xl border transition-[border-color,background-color,box-shadow] duration-500 ${
                  isOpen
                    ? "border-violet-400/40 bg-gradient-to-br from-violet-600/[0.14] via-[#0a0a14] to-[#07070d] shadow-[0_24px_60px_-30px_rgba(124,58,237,0.75)]"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.035]"
                }`}
              >
                {/* accent bar + glow */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 w-[3px] rounded-r-full bg-gradient-to-b from-violet-400 to-indigo-500 transition-all duration-500 ${isOpen ? "h-12 opacity-100" : "h-0 opacity-0"}`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-600/25 blur-3xl transition-opacity duration-700 ${isOpen ? "opacity-100" : "opacity-0"}`}
                />

                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    id={`${id}-trigger`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="relative flex w-full items-center gap-4 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-400 sm:gap-5 sm:px-6"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 ${
                        isOpen
                          ? "border-transparent bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_10px_26px_-8px_rgba(124,58,237,0.9)]"
                          : "border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-extended text-[8.5px] tracking-[0.24em] transition-colors ${isOpen ? "text-violet-300" : "text-zinc-500"}`}>
                        {String(i + 1).padStart(2, "0")} · {item.topic.toUpperCase()}
                      </span>
                      <span className={`font-display mt-1 block text-base font-semibold transition-colors sm:text-lg ${isOpen ? "text-white" : "text-zinc-200 group-hover:text-white"}`}>
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                        isOpen ? "rotate-[135deg] bg-white text-[#07070d]" : "border border-white/15 text-zinc-400 group-hover:border-white/30 group-hover:text-white"
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-trigger`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={`relative px-5 pb-6 transition-[opacity,transform] duration-500 sm:pl-[5.75rem] sm:pr-16 ${
                        isOpen ? "translate-y-0 opacity-100 delay-100" : "-translate-y-2 opacity-0"
                      }`}
                    >
                      <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">{item.a}</p>
                      <a
                        href={COMPANY.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="group/link mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white"
                      >
                        Still unsure? Ask us on WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:rotate-45" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
