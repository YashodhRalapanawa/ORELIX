import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  emblemOnly?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-7",
  md: "h-8 sm:h-9",
  lg: "h-11 sm:h-12",
};

/**
 * Official ORELIX silver-chrome & electric-violet logo asset.
 * Uses `withBasePath` so the image resolves both locally at "/" and under
 * a GitHub Pages repository subpath.
 */
export default function BrandLogo({
  className = "",
  size = "md",
  emblemOnly = false,
}: BrandLogoProps) {
  const src = withBasePath(
    emblemOnly ? "/orelix-emblem.png" : "/orelix-logo.png"
  );

  return (
    <Link
      href="/"
      aria-label="ORELIX Home"
      className={`group relative inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 ${className}`}
    >
      <img
        src={src}
        alt="ORELIX"
        width={emblemOnly ? 204 : 730}
        height={emblemOnly ? 204 : 191}
        decoding="async"
        className={`${SIZE_CLASSES[size]} w-auto select-none object-contain hue-rotate-[100deg] saturate-[1.15] drop-shadow-[0_0_18px_rgba(220,38,38,0.32)] transition-transform duration-300 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_26px_rgba(251,191,36,0.55)]`}
      />
      {/* Christmas edition: a Santa hat perched on the emblem ring */}
      <svg
        viewBox="0 0 64 50"
        aria-hidden="true"
        className="pointer-events-none absolute -rotate-[16deg] drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:-rotate-[24deg]"
        style={emblemOnly ? { left: "14%", top: "-30%", width: "62%" } : { left: "0%", top: "-42%", width: "17%" }}
      >
        <path d="M5 38 C7 19 19 6 35 6 C48 6 56 14 58 28 L53 31 C50 23 46 19 40 21 C42 27 42 32 42 38 Z" fill="#dc2626" />
        <path d="M35 6 C48 6 56 14 58 28 L53 31 C50 23 46 19 40 21 C38 13 36 9 35 6 Z" fill="#991b1b" opacity="0.55" />
        <rect x="1" y="35" width="46" height="12" rx="6" fill="#ffffff" />
        <circle cx="56" cy="32" r="6.5" fill="#ffffff" />
      </svg>
    </Link>
  );
}
