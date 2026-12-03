import EmblemCore from "@/components/EmblemCore";
import { CORE_SERVICES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

/**
 * Orbital hero visual: the ORELIX emblem at the core with the five service
 * disciplines circling it on slow counter-rotating rings (CSS only).
 */
export default function HeroOrbit() {
  const n = CORE_SERVICES.length;

  return (
    <div
      className="@container relative mx-auto aspect-square w-full max-w-[min(500px,78vw)]">
      {/* glow core */}
      <div aria-hidden="true" className="animate-slow-glow absolute inset-[22%] rounded-full bg-violet-600/20 blur-[70px]" />

      {/* static rings */}
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-white/[0.07]" />
      <div aria-hidden="true" className="absolute inset-[16%] rounded-full border border-dashed border-white/[0.09]" />
      <div aria-hidden="true" className="absolute inset-[32%] rounded-full border border-violet-400/20 shadow-[inset_0_0_40px_rgba(124,58,237,0.25)]" />

      {/* sweeping arc highlight */}
      <div aria-hidden="true" className="animate-orbit-fast absolute inset-[16%] rounded-full">
        <div className="absolute inset-0 rounded-full [background:conic-gradient(from_0deg,transparent_0deg,rgba(167,139,250,0.55)_40deg,transparent_80deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-1px))]" />
      </div>

      {/* outer ring: service chips */}
      <div className="animate-orbit absolute inset-0">
        {CORE_SERVICES.map((s, i) => {
          const angle = (360 / n) * i - 90;
          const Icon = getIcon(s.id);
          return (
            <div
              key={s.id}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(50cqw) rotate(${-angle}deg)`,
              }}
            >
              <div className="animate-orbit-reverse">
                <div className="liquid-glass flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-3 text-[11px] font-semibold text-white sm:text-xs">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7"
                    style={{ background: s.accent }}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline">{s.shortTitle}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* inner ring: orbiting sparks */}
      <div aria-hidden="true" className="animate-orbit-fast-reverse absolute inset-[16%]">
        {[0, 120, 240].map((a) => (
          <span
            key={a}
            className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_14px_4px_rgba(167,139,250,0.7)]"
            style={{
              transform: `translate(-50%, -50%) rotate(${a}deg) translateX(34cqw)`,
            }}
          />
        ))}
      </div>

      {/* real ORELIX emblem */}
      <div className="absolute inset-[30%] flex items-center justify-center">
        <EmblemCore className="w-full" />
      </div>
    </div>
  );
}
