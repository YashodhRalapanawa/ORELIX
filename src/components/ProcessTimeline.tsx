"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/company";

/** Vertical timeline whose glowing rail fills as the visitor scrolls through it. */
export default function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <ol ref={ref} className="relative space-y-6 pl-12 sm:pl-16">
      {/* rail */}
      <div aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-white/10 sm:left-[23px]" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute bottom-4 left-[15px] top-4 w-px origin-top bg-gradient-to-b from-violet-400 via-indigo-400 to-fuchsia-400 shadow-[0_0_12px_rgba(167,139,250,0.9)] sm:left-[23px]"
      />

      {PROCESS_STEPS.map((step, i) => (
        <motion.li
          key={step.step}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="group relative"
        >
          <span
            aria-hidden="true"
            className="absolute -left-12 top-7 flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/50 bg-[#07070e] font-mono text-[11px] text-violet-200 shadow-[0_0_0_6px_#040409] transition-colors duration-500 group-hover:bg-violet-600 group-hover:text-white sm:-left-16 sm:h-12 sm:w-12 sm:text-xs"
          >
            {step.step}
          </span>

          <div className="obsidian-glass rounded-3xl border border-white/[0.08] p-7 transition-[border-color,transform] duration-500 group-hover:-translate-y-1 group-hover:border-violet-400/35 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{step.title}</h3>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                {step.duration}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">{step.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {step.points.map((p) => (
                <li
                  key={p}
                  className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-1.5 text-xs text-violet-100"
                >
                  <Check className="h-3 w-3 text-violet-300" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
