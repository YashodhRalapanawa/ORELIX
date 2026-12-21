import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
}

/** Light-design section heading: small brand-coloured label, title and intro text. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  action,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <p className="text-sm font-semibold text-brand-600">{eyebrow}</p>
        <Tag className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</Tag>
        {description && <p className="mt-4 text-lg leading-relaxed text-slate-600">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
