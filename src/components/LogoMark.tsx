import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/basePath";

const EMBLEM = "/orelix-emblem-hd.png"; // 436×349, cut from the official logo artwork

interface LogoMarkProps {
  className?: string;
  /**
   * Home hero only: the emblem comes into focus on load, a light sweeps along
   * the comet every few seconds, and it floats over a slowly pulsing glow.
   * Without it, the emblem is a still decoration.
   */
  animated?: boolean;
}

/** The ORELIX emblem (chrome ring and violet comet) as a large decorative graphic. */
export default function LogoMark({ className = "", animated = false }: LogoMarkProps) {
  const src = withBasePath(EMBLEM);
  // The shine is masked by the emblem itself, so it only lights the logo's own pixels.
  const mask: CSSProperties = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
  };

  return (
    <div aria-hidden="true" className={`logo-mark ${animated ? "logo-mark-animated" : ""} ${className}`}>
      <div className="logo-mark-glow" />
      <div className="logo-mark-float">
        <div className="logo-mark-enter">
          <img src={src} alt="" width={436} height={349} decoding="async" className="logo-mark-img" />
          {animated && (
            <span className="logo-mark-shine" style={mask}>
              <span className="logo-mark-shine-band" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
