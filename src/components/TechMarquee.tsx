"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const CAPABILITY_TAGS = [
  "CUSTOM SOFTWARE DEVELOPMENT",
  "WEB & MOBILE APPLICATIONS",
  "CRM & ERP SYSTEMS",
  "BUSINESS MANAGEMENT SYSTEMS",
  "AI & DIGITAL SOLUTIONS",
  "INNOVATING BEYOND LIMITS",
  "SMART SOLUTIONS · GREATER POSSIBILITIES",
  "INNOVATION · PROGRESS · YOUR SUCCESS",
];

export default function TechMarquee() {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="ORELIX core solutions and values"
      className="relative border-y border-white/[0.08] bg-[#040409] py-5"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6">
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            className={`animate-marquee flex w-max items-center gap-10 ${
              paused ? "marquee-paused" : ""
            }`}
          >
            {[...CAPABILITY_TAGS, ...CAPABILITY_TAGS].map((tag, index) => (
              <div
                key={`${tag}-${index}`}
                className="flex shrink-0 items-center gap-10"
              >
                <span className="font-extended text-[11px] tracking-[0.26em] text-zinc-400 transition-colors hover:text-violet-300">
                  {tag}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-gradient-to-tr from-violet-600 to-indigo-300 shadow-[0_0_10px_rgba(124,58,237,0.8)]"
                />
              </div>
            ))}
          </div>
        </div>

        {!prefersReduced && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? "Play marquee" : "Pause marquee"}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {paused ? (
              <Play className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
