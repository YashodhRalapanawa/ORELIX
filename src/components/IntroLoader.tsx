"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/basePath";
import { INTRO_SEEN_KEY } from "@/lib/intro";

/**
 * First-load brand intro: the ORELIX emblem rises out of a dark violet glow,
 * a light sweeps across it, the wordmark spaces in, then the whole overlay
 * fades away to reveal the page.
 *
 * Timing lives in CSS (globals.css, `.intro-*`), so the overlay always leaves
 * on its own even before React hydrates. A head script adds `intro-seen` to
 * <html> on later loads in the same session, which hides it straight away.
 */
export default function IntroLoader() {
  const [gone, setGone] = useState(false);
  const emblem = withBasePath("/orelix-emblem.png");

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* storage blocked: the intro simply plays again next load */
    }
    // unmount once the CSS exit animation has finished
    const t = window.setTimeout(() => setGone(true), 3200);
    return () => window.clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-glow" />

      <div className="intro-emblem-wrap">
        <img src={emblem} alt="" width={204} height={204} className="intro-emblem" />
        {/* light sweep, clipped to the emblem's own shape */}
        <span
          className="intro-shine"
          style={{ WebkitMaskImage: `url(${emblem})`, maskImage: `url(${emblem})` }}
        />
      </div>

      <p className="intro-wordmark font-extended">ORELIX</p>
      <span className="intro-bar" />
      <p className="intro-greeting">Season&apos;s Greetings</p>
    </div>
  );
}
