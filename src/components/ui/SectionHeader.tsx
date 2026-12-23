import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  action?: ReactNode;
}

/** Orbit-design section heading: wide display title, short intro, optional link on the right. */
export default function SectionHeader({ title, description, as: Tag = "h2", action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Tag className="font-wide text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-chrome sm:text-[2.6rem]">
          {title}
        </Tag>
        {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
