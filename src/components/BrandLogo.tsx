import Link from "next/link";

interface BrandLogoProps {
  className?: string;
}

/**
 * Renders the ORELIX silver-violet wordmark placeholder.
 * When an official logo asset is added to public/, it can be referenced via
 * `withBasePath('/logo.svg')` or `withBasePath('/logo.png')`.
 */
export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="ORELIX Home"
      className={`group inline-flex items-center gap-2.5 focus:outline-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/40 bg-gradient-to-br from-zinc-200/15 via-violet-500/20 to-violet-700/30 shadow-[0_0_20px_rgba(139,92,246,0.28)] transition-transform duration-200 group-hover:scale-105"
      >
        <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-tr from-violet-400 to-zinc-100" />
      </span>
      <span className="bg-gradient-to-r from-white via-zinc-200 to-violet-400 bg-clip-text text-xl font-extrabold tracking-[0.22em] text-transparent">
        ORELIX
      </span>
    </Link>
  );
}
