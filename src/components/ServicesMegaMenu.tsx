"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { COMPANY, CORE_SERVICES, INDUSTRIES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Services mega menu: hover / focus a service on the left and a rich,
 * accent-tinted live preview morphs in on the right. Industry shortcuts and
 * quick contact actions sit in the bottom bar.
 */
export default function ServicesMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = useState(0);
  const s = CORE_SERVICES[active];
  const ActiveIcon = getIcon(s.id);

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#08080f] shadow-[0_40px_100px_-30px_rgba(0,0,0,1),0_0_0_1px_rgba(255,255,255,0.02),inset_0_1px_0_rgba(255,255,255,0.08)]">
      {/* Ambient glow that follows the active service colour */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-32 h-80 w-80 rounded-full opacity-40 blur-[110px] transition-[background-color] duration-700"
        style={{ backgroundColor: s.accent }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      <div className="relative grid grid-cols-12 gap-2 p-2.5">
        {/* ── Service list ── */}
        <div className="col-span-5 flex flex-col p-1.5">
          <p className="px-3.5 pb-2 pt-2 font-extended text-[8.5px] tracking-[0.3em] text-zinc-500">OUR SOLUTIONS</p>
          <ul className="flex flex-col gap-0.5">
            {CORE_SERVICES.map((svc, i) => {
              const Icon = getIcon(svc.id);
              const on = i === active;
              return (
                <li key={svc.id}>
                  <Link
                    href={`/services#${svc.id}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={onNavigate}
                    className="group relative flex items-center gap-3.5 rounded-2xl px-3.5 py-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-400"
                  >
                    {on && (
                      <motion.span
                        layoutId="mega-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.055]"
                        style={{ boxShadow: `inset 3px 0 0 ${svc.accent}, 0 10px 30px -18px ${svc.accent}` }}
                      />
                    )}
                    <span className="relative w-5 font-mono text-[10px] text-zinc-500">{svc.number}</span>
                    <span
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                        on ? "scale-105 border-white/20 text-white" : "border-white/[0.08] bg-white/[0.04] text-zinc-400"
                      }`}
                      style={on ? { background: `linear-gradient(135deg, ${svc.accent}, color-mix(in srgb, ${svc.accent} 45%, #000))`, boxShadow: `0 8px 24px -8px ${svc.accent}` } : undefined}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span className={`block truncate text-sm font-semibold transition-colors ${on ? "text-white" : "text-zinc-300"}`}>
                        {svc.title}
                      </span>
                      <span className="mt-0.5 block font-extended text-[8px] tracking-[0.22em] text-zinc-500">{svc.tag}</span>
                    </span>
                    <ArrowRight
                      className={`relative h-4 w-4 shrink-0 transition-all duration-300 ${on ? "translate-x-0 text-white opacity-100" : "-translate-x-2 opacity-0"}`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ── Live preview ── */}
        <div className="relative col-span-7 h-[392px] overflow-hidden rounded-[22px] border border-white/10 bg-[#05050a]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="absolute inset-0"
            >
              {/* backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${s.accent} 45%, transparent) 0%, transparent 55%), radial-gradient(80% 70% at 0% 100%, color-mix(in srgb, ${s.accent} 22%, transparent) 0%, transparent 60%), #06060c`,
                }}
              />
              <div aria-hidden="true" className="bg-dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]" />
              <span aria-hidden="true" className="font-display text-outline absolute right-6 top-3 text-[7.5rem] font-bold leading-none opacity-40">
                {s.number}
              </span>
              <motion.span
                aria-hidden="true"
                initial={{ rotate: -12, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
                className="absolute -bottom-6 -right-4 text-white/[0.07]"
              >
                <ActiveIcon className="h-56 w-56" strokeWidth={0.6} />
              </motion.span>
            </motion.div>
          </AnimatePresence>

          <div className="relative flex h-full flex-col justify-between p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-extended text-[8.5px] tracking-[0.24em] text-white"
                  style={{ borderColor: `color-mix(in srgb, ${s.accent} 55%, transparent)`, background: `color-mix(in srgb, ${s.accent} 18%, transparent)` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.accent, boxShadow: `0 0 10px ${s.accent}` }} />
                  {s.tag}
                </span>
                <h3 className="font-display mt-4 max-w-sm text-[1.7rem] font-bold leading-[1.1] tracking-tight text-white">
                  <span
                    style={{
                      backgroundImage: `linear-gradient(100deg, #ffffff 0%, color-mix(in srgb, ${s.accent} 55%, #ffffff) 100%)`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {s.highlight}
                  </span>
                  {s.title.slice(s.highlight.length)}
                </h3>
                <p className="mt-3 max-w-md text-[13px] leading-relaxed text-zinc-300">{s.summary}</p>
                <ul className="mt-5 space-y-2">
                  {s.deliverables.map((d, i) => (
                    <motion.li
                      key={d}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.08 + i * 0.05, ease: EASE }}
                      className="flex items-start gap-2.5 text-[12.5px] text-zinc-200"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full" style={{ background: s.accent }}>
                        <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                      </span>
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {s.stack.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-sm">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href="/contact"
                  onClick={onNavigate}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/[0.12]"
                >
                  Free consultation
                </Link>
                <Link
                  href={`/services#${s.id}`}
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#07070d] transition-shadow hover:shadow-[0_0_30px_-4px_rgba(255,255,255,0.5)]"
                >
                  Explore
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:rotate-45"
                    style={{ background: s.accent }}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.015] px-5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 font-extended text-[8.5px] tracking-[0.26em] text-zinc-500">INDUSTRIES</span>
          <div className="flex flex-wrap gap-1.5">
            {INDUSTRIES.map((ind) => {
              const Icon = getIcon(ind.id);
              return (
                <Link
                  key={ind.id}
                  href={`/industries#${ind.id}`}
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1 pl-1 pr-2.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110"
                    style={{ background: `color-mix(in srgb, ${ind.accent} 70%, transparent)` }}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {ind.highlight}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-2 text-[11px] text-zinc-400 lg:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Accepting new projects
          </span>
          <a
            href={COMPANY.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(16,185,129,0.7)] transition-transform hover:scale-105"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
