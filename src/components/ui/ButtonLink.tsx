import Link from "next/link";
import type { ReactNode } from "react";

const VARIANTS = {
  /** Bright white pill: the one main action in a view */
  primary: "bg-chrome text-void hover:-translate-y-0.5 hover:bg-white focus-visible:outline-flare",
  /** Quiet glass outline for the secondary action */
  secondary: "border border-white/25 text-chrome hover:bg-white/10 focus-visible:outline-flare",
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
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-[transform,background-color,color] focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANTS[variant]} ${className}`;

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
