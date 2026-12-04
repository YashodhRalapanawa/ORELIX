"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, type Variants } from "framer-motion";
import { ArrowRight, Check, Clock, Code2, Compass, PenTool, Rocket, type LucideIcon } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/company";

/** Per-stage look, in step order. */
const STAGE_STYLE: { icon: LucideIcon; accent: string }[] = [
  { icon: Compass, accent: "#8b5cf6" },
  { icon: PenTool, accent: "#6366f1" },
  { icon: Code2, accent: "#d946ef" },
  { icon: Rocket, accent: "#10b981" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
  rest: { opacity: 0, x: 24 },
  active: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

/**
 * Vertical timeline: the glowing rail fills as the visitor scrolls, and each
 * stage's node lights up in its own accent colour as its card comes into view.
 */
export default function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <ol ref={ref} className="relative space-y-6 pl-12 sm:pl-16">
      {/* rail */}
      <div aria-hidden="true" className="absolute bottom-10 left-[15px] top-10 w-px bg-white/10 sm:left-[23px]" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute bottom-10 left-[15px] top-10 w-px origin-top bg-gradient-to-b from-violet-400 via-fuchsia-400 to-emerald-400 shadow-[0_0_14px_rgba(167,139,250,0.9)] sm:left-[23px]"
      />

      {PROCESS_STEPS.map((step, i) => {
        const { icon: Icon, accent } = STAGE_STYLE[i % STAGE_STYLE.length];
        const tint = (pct: number) => `color-mix(in srgb, ${accent} ${pct}%, transparent)`;

        return (
          <motion.li
            key={step.step}
            variants={itemVariants}
            initial="rest"
            whileInView="active"
            viewport={{ once: true, amount: 0.45 }}
            className="group relative"
          >
            {/* rail node: lights up in the stage colour once in view */}
            <motion.span
              aria-hidden="true"
              variants={{
                rest: { backgroundColor: "#07070e", borderColor: "rgba(255,255,255,0.15)", boxShadow: "0 0 0 6px #040409" },
                active: {
                  backgroundColor: accent,
                  borderColor: accent,
                  boxShadow: `0 0 0 6px #040409, 0 0 28px 2px ${tint(70)}`,
                  transition: { duration: 0.6, delay: 0.25 },
                },
              }}
              className="absolute -left-12 top-8 flex h-8 w-8 items-center justify-center rounded-full border text-white sm:-left-16 sm:h-12 sm:w-12"
            >
              <Icon className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={1.75} />
            </motion.span>

            <article
              className="obsidian-glass relative overflow-hidden rounded-3xl border border-white/[0.08] p-7 transition-[border-color,transform,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:border-white/20 group-hover:shadow-[0_30px_70px_-35px_var(--accent)] sm:p-8"
              style={{ ["--accent" as string]: accent }}
            >
              {/* accent hairline + glow + oversized step number */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-[opacity,transform] duration-700 group-hover:scale-125"
                style={{ background: tint(22) }}
              />
              <span
                aria-hidden="true"
                className="font-display text-outline-faint pointer-events-none absolute -bottom-7 right-5 select-none text-[7.5rem] font-bold leading-none transition-transform duration-700 group-hover:-translate-y-1"
              >
                {step.step}
              </span>

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-extended text-[9px] tracking-[0.28em]" style={{ color: accent }}>
                    STEP {step.step}
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                    <Clock className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-bold text-white sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">{step.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {step.points.map((p) => (
                    <li
                      key={p}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs text-zinc-100"
                      style={{ borderColor: tint(28), background: tint(10) }}
                    >
                      <Check className="h-3 w-3" style={{ color: accent }} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-3 border-t border-dashed border-white/[0.08] pt-5">
                  <span className="font-extended text-[8.5px] tracking-[0.24em] text-zinc-500">YOU RECEIVE</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">{step.deliverable}</span>
                </div>
              </div>
            </article>
          </motion.li>
        );
      })}
    </ol>
  );
}
