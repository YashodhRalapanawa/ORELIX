import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  emblemOnly?: boolean;
}

/** Heights for the full chrome logo (730×191) and the emblem alone. */
const SIZE = {
  sm: { logo: "h-7", emblem: "h-8 w-8" },
  md: { logo: "h-9", emblem: "h-9 w-9" },
  lg: { logo: "h-11", emblem: "h-11 w-11" },
};

/**
 * ORELIX logo for the dark Orbit design: the original chrome logo artwork,
 * which is made for dark backgrounds. Uses `withBasePath` so the image
 * resolves under a GitHub Pages subpath too.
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
      className={`inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare ${className}`}
    >
      {emblemOnly ? (
        <img
          src={withBasePath("/orelix-emblem.png")}
          alt=""
          width={204}
          height={204}
          decoding="async"
          className={`${s.emblem} select-none object-contain`}
        />
      ) : (
        <img
          src={withBasePath("/orelix-logo.png")}
          alt=""
          width={730}
          height={191}
          decoding="async"
          className={`${s.logo} w-auto select-none object-contain`}
        />
      )}
    </Link>
  );
}
