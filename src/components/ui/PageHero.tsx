import type { ReactNode } from "react";
import OrbitMark from "@/components/OrbitMark";

interface PageHeroProps {
  /** Each entry is set on its own line. */
  lines: string[];
  children?: ReactNode;
}

/**
 * Opening of every inner page: a wide display headline with a still echo of
 * the home page's orbit cropped at the right edge.
 */
export default function PageHero({ lines, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <OrbitMark
        id="orbit-page"
        sweep={false}
        className="pointer-events-none absolute -right-56 -top-24 w-[520px] opacity-25 md:-right-44 md:w-[600px] md:opacity-35"
      />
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
