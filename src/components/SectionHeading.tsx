import type { ReactNode } from "react";
import { Reveal } from "@/components/MotionPrimitives";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal>
      <div
        className={`flex flex-col gap-6 ${
          centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
        }`}
      >
        <div className={centered ? "max-w-3xl" : "max-w-2xl"}>
          <p className={`inline-flex items-center gap-2.5 font-extended text-[10px] tracking-[0.28em] text-violet-300`}>
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-violet-400" />
            {eyebrow}
          </p>
          <Tag className="font-display mt-4 text-[2.1rem] font-bold leading-[1.08] tracking-tight text-chrome-gradient sm:text-5xl lg:text-[3.4rem]">
            {title}
          </Tag>
          {description && (
            <p className={`mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
    </Reveal>
  );
}
