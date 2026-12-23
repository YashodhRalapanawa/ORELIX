/**
 * The ORELIX emblem redrawn as a large hero graphic: a chrome ring with a
 * violet comet travelling along a tilted orbit. The comet sweeps in once on
 * page load (see .orbit-comet in globals.css) and then rests. Pass
 * `sweep={false}` for a still version, so the motion stays a home-page moment.
 */
export default function OrbitMark({
  className = "",
  id = "orbit",
  sweep = true,
}: {
  className?: string;
  id?: string;
  sweep?: boolean;
}) {
  const cometClass = sweep ? "orbit-comet" : "orbit-comet orbit-comet-still";
  const orbit = "M 40 300 A 270 92 0 1 0 560 300 A 270 92 0 1 0 40 300";
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true" className={className} fill="none">
      <defs>
        <linearGradient id={`${id}-chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#8e93ad" stopOpacity="0.55" />
          <stop offset="0.7" stopColor="#d9dbe8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#4a4f6e" stopOpacity="0.4" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Chrome ring */}
      <circle cx="300" cy="300" r="188" stroke={`url(#${id}-chrome)`} strokeWidth="30" />
      <circle cx="300" cy="300" r="203" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />

      {/* Tilted orbit path and the comet riding it */}
      <g transform="rotate(-34 300 300)">
        <path d={orbit} stroke="#b9b0ff" strokeOpacity="0.16" strokeWidth="1" />
        <path
          d={orbit}
          pathLength={1}
          className={cometClass}
          stroke="#6d5bff"
          strokeWidth="18"
          strokeLinecap="round"
          filter={`url(#${id}-glow)`}
        />
        <path
          d={orbit}
          pathLength={1}
          className={cometClass}
          stroke="#d8d2ff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
