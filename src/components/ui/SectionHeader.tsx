import type { ReactNode } from "react";

interface SectionHeaderProps {
  /** Small mono label above the title, e.g. "What we do". */
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  action?: ReactNode;
}

/** A small mono label with a lead-in line, as used above section titles. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-steel before:h-px before:w-7 before:bg-steel ${className}`}
    >
      {children}
    </p>
  );
}

/**
 * Section heading for the evening design: a large, tight title (wrap the
 * quieter half in <Dim>), an optional label above and link to the right.
 */
export default function SectionHeader({ label, title, description, as: Tag = "h2", action }: SectionHeaderProps) {
  return (
    <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-4xl">
        {label && <Eyebrow className="mb-6">{label}</Eyebrow>}
        <Tag className="text-balance text-[clamp(2rem,4.2vw,3.6rem)] font-medium leading-[1.03] text-chrome">
          {title}
        </Tag>
        {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** The quieter second half of a section title. */
export function Dim({ children }: { children: ReactNode }) {
  return <span className="text-chrome/40">{children}</span>;
}
