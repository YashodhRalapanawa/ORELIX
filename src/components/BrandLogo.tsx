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
        className={`${SIZE_CLASSES[size]} w-auto select-none object-contain drop-shadow-[0_0_18px_rgba(124,58,237,0.32)] transition-transform duration-300 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_26px_rgba(129,140,248,0.55)]`}
      />
    </Link>
  );
}
