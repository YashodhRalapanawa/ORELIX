import { withBasePath } from "@/lib/basePath";

/**
 * The real ORELIX emblem presented on a dark obsidian disc with a chrome
 * hairline ring and a slowly rotating violet light edge, so the logo mark
 * itself stays crisp and clearly visible (not washed out by a tinted bubble).
 */
export default function EmblemCore({ className = "" }: { className?: string }) {
  const emblem = withBasePath("/orelix-emblem.png");

  return (
    <div className={`relative aspect-square ${className}`}>
      {/* soft outer halo */}
      <div aria-hidden="true" className="animate-slow-glow absolute -inset-[18%] rounded-full bg-violet-600/25 blur-3xl" />

      {/* rotating light edge */}
      <div
        aria-hidden="true"
        className="animate-orbit-fast absolute -inset-[3px] rounded-full [background:conic-gradient(from_0deg,transparent_0deg,rgba(167,139,250,0.95)_50deg,rgba(255,255,255,0.9)_70deg,transparent_120deg,transparent_360deg)]"
      />

      {/* obsidian disc */}
      <div className="absolute inset-0 overflow-hidden rounded-full border border-white/15 bg-[radial-gradient(circle_at_32%_24%,#24243a_0%,#0c0c16_45%,#040408_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-12px_30px_rgba(124,58,237,0.25),0_20px_50px_-12px_rgba(0,0,0,0.9)]">
        {/* specular highlight */}
        <div aria-hidden="true" className="absolute inset-x-[18%] top-[6%] h-[30%] rounded-full bg-gradient-to-b from-white/15 to-transparent blur-md" />
      </div>

      {/* the real logo mark */}
      <div className="animate-float absolute inset-[13%] flex items-center justify-center">
        <img
          src={emblem}
          alt="ORELIX emblem"
          width={204}
          height={204}
          className="h-full w-full select-none object-contain drop-shadow-[0_6px_22px_rgba(124,58,237,0.55)]"
        />
      </div>
    </div>
  );
}
