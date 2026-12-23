import Link from "next/link";
import type { ReactNode } from "react";

const VARIANTS = {
  /** Solid comet violet: the one main action in a view */
  primary: "bg-comet text-white hover:bg-[#5a47f0] focus-visible:outline-flare",
  /** Quiet outline for the secondary action */
  secondary: "border border-line text-chrome hover:border-steel/60 hover:bg-white/[0.04] focus-visible:outline-flare",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  external?: boolean;
  className?: string;
}

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonLinkProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANTS[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
