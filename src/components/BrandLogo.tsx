import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  emblemOnly?: boolean;
}

const SIZE = {
  sm: { emblem: "h-8 w-8", text: "text-lg" },
  md: { emblem: "h-9 w-9", text: "text-xl" },
  lg: { emblem: "h-11 w-11", text: "text-2xl" },
};

/**
 * ORELIX logo for light backgrounds: the emblem image plus the wordmark set
 * in dark text (the full chrome logo PNG is too faint on white).
 * Uses `withBasePath` so the image resolves under a GitHub Pages subpath too.
 */
export default function BrandLogo({
  className = "",
  size = "md",
  emblemOnly = false,
}: BrandLogoProps) {
  const s = SIZE[size];
  return (
    <Link
      href="/"
      aria-label="ORELIX home"
      className={`inline-flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 ${className}`}
    >
      <img
        src={withBasePath("/orelix-emblem.png")}
        alt=""
        width={204}
        height={204}
        decoding="async"
        className={`${s.emblem} select-none object-contain`}
      />
      {!emblemOnly && (
        <span className={`${s.text} font-bold tracking-[0.14em] text-ink`}>ORELIX</span>
      )}
    </Link>
  );
}
