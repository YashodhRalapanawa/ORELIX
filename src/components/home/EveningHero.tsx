import type { CSSProperties } from "react";
import Link from "next/link";
import EveningSky from "@/components/sky/EveningSky";
import LogoMark from "@/components/LogoMark";
import { withBasePath } from "@/lib/basePath";
import { COMPANY, CORE_SERVICES } from "@/lib/company";

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/**
 * Home page opening: a full-screen, rounded "film frame" holding an evening
 * sky, the ORELIX emblem rising like a moon, the wordmark set large, and a
 * small card for reaching the team directly.
 */
export default function EveningHero() {
  const { contact } = COMPANY;
  const wordmark = withBasePath("/orelix-logo.png");
  const wordmarkMask: CSSProperties = { WebkitMaskImage: `url(${wordmark})`, maskImage: `url(${wordmark})` };

  return (
    <section
      aria-label="Introduction"
      className="relative isolate m-3 h-[calc(100svh-24px)] min-h-[760px] overflow-hidden rounded-[28px] md:m-3.5 md:h-[calc(100svh-28px)] lg:min-h-[640px]"
    >
      <EveningSky />

      {/* Moonlight halo and the emblem itself */}
      <div className="sky-moonglow left-1/2 top-1/2 w-[90vw] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[calc(26%+min(20vw,270px)-min(26vw,350px))] lg:top-[58%] lg:w-[min(52vw,700px)] lg:translate-x-0" />
      <LogoMark
        animated
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(64vw,360px)] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[26%] lg:top-[58%] lg:w-[min(40vw,540px)] lg:translate-x-0 lg:-translate-y-[46%]"
      />

      {/* Frame lines and "+" marks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="frame-line-v anim-draw-v left-[6.5%]" />
        <div className="frame-line-v anim-draw-v hidden left-[69%] lg:block" />
        <div className="frame-line-v anim-draw-v right-[2.2%]" />
        <div className="frame-line-h anim-draw-h top-[13%]" />
        <div className="frame-line-h anim-draw-h hidden top-[56%] lg:block" />
        <span className="frame-plus anim-fade left-[6.5%] top-[13%]" style={delay(1.6)} />
        <span className="frame-plus anim-fade hidden left-[69%] top-[13%] lg:block" style={delay(1.6)} />
        <span className="frame-plus anim-fade hidden left-[69%] top-[56%] lg:block" style={delay(1.6)} />
      </div>

      {/* The wordmark, set large */}
      <div
        role="img"
        aria-label="ORELIX"
        className="absolute left-[7%] top-[15%] aspect-[730/191] w-[68vw] max-w-[700px] lg:left-[6.5%] lg:top-[21%] lg:w-[48vw]"
      >
        <span className="wordmark-shape anim-rise absolute inset-0" style={{ ...wordmarkMask, ...delay(0.4) }} />
      </div>

      {/* Services down the right */}
      <ul className="absolute left-[72%] top-[21%] hidden gap-2.5 text-[15px] text-chrome/75 lg:grid">
        {CORE_SERVICES.map((s, i) => (
          <li key={s.id} className="anim-slide" style={delay(1 + i * 0.1)}>
            <Link
              href={`/services#${s.id}`}
              className="group relative inline-block transition-[color,padding] duration-300 hover:pl-5 hover:text-chrome focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 h-px w-0 bg-chrome transition-[width] duration-300 group-hover:w-3"
              />
              {s.shortTitle}
            </Link>
          </li>
        ))}
      </ul>

      {/* Headline, bottom left */}
      <div className="absolute bottom-[150px] left-[7%] right-[7%] max-w-[560px] lg:bottom-[9%] lg:left-[6.5%] lg:right-auto">
        <p className="anim-fade mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/75" style={delay(1.2)}>
          (We are ORELIX)
        </p>
        <h1 className="text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.04] text-chrome">
          {["We build software", "that makes business"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span className="anim-line-up block" style={delay(1.1 + i * 0.1)}>
                {line}
              </span>
            </span>
          ))}
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="anim-line-up block" style={delay(1.3)}>
              feel{" "}
              <span className="bg-gradient-to-r from-white to-flare bg-clip-text text-transparent">effortless.</span>
            </span>
          </span>
        </h1>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="anim-fade absolute bottom-[8%] left-1/2 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/75 lg:flex"
        style={delay(1.6)}
      >
        <i className="anim-drip block h-[38px] w-px bg-gradient-to-b from-chrome to-transparent" />
        Scroll
      </div>

      {/* Reach the team directly */}
      <div
        className="anim-rise absolute bottom-3 left-3 right-3 flex items-center gap-3.5 rounded-[18px] border border-white/[0.12] bg-[#0a1228]/55 p-3 pr-3.5 backdrop-blur-xl lg:bottom-[5%] lg:left-auto lg:right-[2.2%]"
        style={delay(1.6)}
      >
        <div className="relative grid h-[76px] w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-dusk to-[#11204a]">
          <img src={withBasePath("/orelix-emblem.png")} alt="" width={204} height={204} className="w-[80%]" />
          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-[#11204a] bg-[#2fd17a]"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-chrome">Talk to the ORELIX team</p>
          <p className="mb-2.5 mt-0.5 text-xs text-chrome/75">{contact.location.split(",")[0]} · replies within 24h</p>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 px-3 py-1.5 text-chrome transition-colors hover:bg-white/20"
            >
              WhatsApp
            </a>
            <Link
              href="/contact#message-form"
              className="rounded-full bg-white/10 px-3 py-1.5 text-chrome transition-colors hover:bg-white/20"
            >
              Email
            </Link>
            <a href={contact.phoneHref} className="rounded-full bg-white/10 px-3 py-1.5 text-chrome transition-colors hover:bg-white/20">
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
