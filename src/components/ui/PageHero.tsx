import type { ReactNode } from "react";
import EveningSky from "@/components/sky/EveningSky";
import LogoMark from "@/components/LogoMark";

interface PageHeroProps {
  /** Each entry is set on its own line. */
  lines: string[];
  /** Small mono label above the headline, e.g. "Services". */
  label?: string;
  children?: ReactNode;
}

/**
 * Opening of every inner page: the same evening-sky frame as the home page,
 * shorter, with the emblem resting above the hills on the right.
 */
export default function PageHero({ lines, label, children }: PageHeroProps) {
  return (
    <section className="relative isolate m-3 overflow-hidden rounded-[28px] md:m-3.5">
      <EveningSky shootingStars={false} />
      <div aria-hidden="true" className="sky-moonglow -right-[12%] top-[62%] w-[min(70vw,640px)] -translate-y-1/2 md:right-[2%]" />
      <LogoMark className="pointer-events-none absolute -right-16 bottom-[14%] w-[260px] opacity-60 sm:opacity-80 md:right-[8%] md:w-[min(34vw,440px)] md:opacity-100" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="frame-line-v anim-draw-v left-6 md:left-[6.5%]" />
        <div className="frame-line-h anim-draw-h top-[96px] md:top-[110px]" />
        <span className="frame-plus anim-fade left-6 top-[96px] md:left-[6.5%] md:top-[110px]" style={{ animationDelay: "1.4s" }} />
      </div>

      <div className="relative px-6 pb-28 pt-40 md:px-[6.5%] md:pb-36 md:pt-52">
        {label && (
          <p className="anim-fade mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/75" style={{ animationDelay: "0.3s" }}>
            ({label})
          </p>
        )}
        <h1 className="anim-rise max-w-4xl text-[clamp(2.3rem,5vw,4.4rem)] font-medium leading-[1.03] text-chrome" style={{ animationDelay: "0.2s" }}>
          {lines.map((line, i) => (
            <span key={line} className="block text-balance">
              {line}
              {i < lines.length - 1 && " "}
            </span>
          ))}
        </h1>
        {children && (
          <div className="anim-rise mt-8 max-w-2xl text-lg leading-relaxed text-chrome/80 md:text-xl" style={{ animationDelay: "0.4s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
