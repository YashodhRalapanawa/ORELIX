import type { ReactNode } from "react";
import LogoMark from "@/components/LogoMark";

interface PageHeroProps {
  /** Each entry is set on its own line. */
  lines: string[];
  children?: ReactNode;
}

/**
 * Opening of every inner page: a wide display headline with a faint, still ORELIX
 * emblem cropped at the right edge.
 */
export default function PageHero({ lines, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <LogoMark className="pointer-events-none absolute -right-28 top-16 w-[300px] opacity-25 md:-right-20 md:top-24 md:w-[460px] md:opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <h1 className="font-wide max-w-5xl text-[clamp(2.1rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-chrome">
          {lines.map((line, i) => (
            <span key={line} className="block text-balance">
              {line}
              {i < lines.length - 1 && " "}
            </span>
          ))}
        </h1>
        {children && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-steel md:text-xl">{children}</div>}
      </div>
    </section>
  );
}
