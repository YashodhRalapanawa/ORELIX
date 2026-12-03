/**
 * Christmas edition: Santa in his sleigh pulled by three galloping reindeer,
 * drawn as an inline SVG facing right. Leg gallop, bobbing and the lead
 * reindeer's glowing nose are CSS animations (globals.css, `.xmas-*`).
 */

const BROWN = "#9a6233";
const BROWN_DARK = "#7a4a22";
const BROWN_HEAD = "#a86c39";
const ANTLER = "#ead9b6";
const GOLD = "#fbbf24";
const RED = "#dc2626";

function Reindeer({ x, y, delay, lead = false }: { x: number; y: number; delay: number; lead?: boolean }) {
  const legStyle = { animationDelay: `${delay}s` };
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="xmas-bob" style={legStyle}>
        {/* far legs (darker, behind the body) */}
        <line className="xmas-leg xmas-leg-b" style={legStyle} x1="20" y1="44" x2="17" y2="64" stroke={BROWN_DARK} strokeWidth="3.4" strokeLinecap="round" />
        <line className="xmas-leg xmas-leg-a" style={legStyle} x1="48" y1="44" x2="51" y2="64" stroke={BROWN_DARK} strokeWidth="3.4" strokeLinecap="round" />

        {/* tail + body */}
        <ellipse cx="12" cy="35" rx="4.5" ry="3.2" fill="#f5e9d8" />
        <ellipse cx="34" cy="40" rx="22" ry="10" fill={BROWN} />
        <ellipse cx="36" cy="45" rx="15" ry="4.5" fill="#c8955f" opacity="0.55" />

        {/* near legs */}
        <line className="xmas-leg xmas-leg-a" style={legStyle} x1="24" y1="45" x2="21" y2="66" stroke={BROWN} strokeWidth="3.6" strokeLinecap="round" />
        <line className="xmas-leg xmas-leg-b" style={legStyle} x1="44" y1="45" x2="47" y2="66" stroke={BROWN} strokeWidth="3.6" strokeLinecap="round" />

        {/* neck + head */}
        <path d="M46 35 Q54 30 56 19 L64 21 Q62 34 53 43 Z" fill={BROWN} />
        <ellipse cx="63" cy="17" rx="9" ry="6.5" fill={BROWN_HEAD} transform="rotate(-14 63 17)" />
        <ellipse cx="71" cy="20" rx="5" ry="3.8" fill={BROWN_HEAD} />
        <ellipse cx="57" cy="10" rx="4.2" ry="2" fill={BROWN_DARK} transform="rotate(-32 57 10)" />
        <circle cx="64" cy="14.5" r="1.3" fill="#1c1917" />

        {/* antlers */}
        <path
          d="M59 9 Q55 1 48 -1 M55 4 Q51 4 49 7 M63 8 Q65 -1 71 -3 M66 2 Q70 3 72 6"
          stroke={ANTLER}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* nose: the lead reindeer's glows */}
        {lead ? (
          <>
            <circle className="xmas-nose-glow" cx="75.5" cy="19.5" r="6" fill="#ff4d4d" opacity="0.35" />
            <circle cx="75.5" cy="19.5" r="2.6" fill="#ff3b3b" />
          </>
        ) : (
          <circle cx="75.5" cy="19.5" r="2.1" fill="#3b2412" />
        )}

        {/* collar with a gold bell */}
        <path d="M49 33 Q55 39 52 44" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="52.5" cy="45" r="2.6" fill={GOLD} />
      </g>
    </g>
  );
}

export default function SantaSleigh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -6 386 126" className={className} aria-hidden="true" focusable="false">
      {/* reins from Santa's hand to every collar */}
      <path d="M101 61 Q150 54 202 75 M202 75 Q240 64 277 71 M277 71 Q315 60 352 67" stroke={GOLD} strokeWidth="1.3" fill="none" opacity="0.9" />

      <Reindeer x={150} y={30} delay={0} />
      <Reindeer x={225} y={26} delay={-0.17} />
      <Reindeer x={300} y={22} delay={-0.34} lead />

      {/* gift sack */}
      <path d="M20 72 Q14 46 32 38 Q37 32 43 38 Q58 46 54 72 Z" fill="#7f1d1d" />
      <path d="M33 39 Q38 42 43 39" stroke={GOLD} strokeWidth="2" fill="none" strokeLinecap="round" />
      <g transform="rotate(-12 32 34)">
        <rect x="25" y="27" width="13" height="12" rx="1.5" fill="#16a34a" />
        <path d="M31.5 27 V39 M25 33 H38" stroke={GOLD} strokeWidth="1.6" />
      </g>
      <g transform="rotate(10 45 30)">
        <rect x="40" y="24" width="11" height="10" rx="1.5" fill={GOLD} />
        <path d="M45.5 24 V34 M40 29 H51" stroke={RED} strokeWidth="1.5" />
      </g>

      {/* Santa */}
      <ellipse cx="73" cy="62" rx="16" ry="15" fill={RED} />
      <path d="M80 56 Q92 58 99 61" stroke={RED} strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="94" cy="59.5" r="3.6" fill="#ffffff" />
      <circle cx="101" cy="61.5" r="3.6" fill="#1f2937" />
      <circle cx="76" cy="40" r="9" fill="#f8c9a0" />
      <path d="M66 40 Q65 57 77 59 Q89 57 86.5 40 Q81 46 76 46 Q71 46 66 40 Z" fill="#ffffff" />
      <ellipse cx="79" cy="44.5" rx="5.5" ry="2.2" fill="#f1f5f9" />
      <circle cx="83" cy="41" r="1.9" fill="#ee9e7e" />
      <circle cx="79.5" cy="37" r="1.1" fill="#1c1917" />
      <path d="M67 34 Q70 18 85 16 Q98 17 103 30 Q95 23 88 27 L87 34 Z" fill={RED} />
      <path d="M66.5 35 Q77 30 88.5 34" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="103" cy="31" r="3.6" fill="#ffffff" />

      {/* sleigh body */}
      <path
        d="M10 50 Q1 50 4 62 L8 86 Q10 96 24 96 L98 96 Q114 96 120 80 Q124 68 132 64 Q139 61 137 55 Q128 52 122 61 Q114 72 100 72 L28 72 Q24 56 10 50 Z"
        fill="#c81e1e"
      />
      <path d="M8 86 Q10 96 24 96 L98 96 Q114 96 120 80" fill="none" stroke="#7f1d1d" strokeWidth="3" opacity="0.6" />
      <path d="M10 50 Q24 56 28 72 L100 72 Q114 72 122 61 Q128 52 137 55" stroke={GOLD} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M36 85 q8 -7 16 0 t16 0 t16 0" stroke={GOLD} strokeWidth="1.6" fill="none" opacity="0.85" strokeLinecap="round" />
      <circle cx="18" cy="68" r="3" fill={GOLD} />

      {/* runner */}
      <path d="M30 96 V106 M86 96 V106" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 106 L106 106 Q124 106 126 94 Q127 86 119 86 Q113 87 115 93" stroke={GOLD} strokeWidth="3.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
