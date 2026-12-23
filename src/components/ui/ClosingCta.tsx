import type { ReactNode } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import OrbitMark from "@/components/OrbitMark";
import { COMPANY } from "@/lib/company";

interface ClosingCtaProps {
  title: string;
  text: ReactNode;
  primaryLabel?: string;
}

/** The last section of each page: one clear next step, plus WhatsApp. */
export default function ClosingCta({ title, text, primaryLabel = "Start a conversation" }: ClosingCtaProps) {
  return (
    <section className="relative overflow-hidden border-t border-line py-28 md:py-36">
      <OrbitMark
        id="orbit-cta"
        sweep={false}
        className="pointer-events-none absolute -bottom-48 -right-32 w-[520px] opacity-25 md:w-[640px]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <h2 className="font-wide max-w-3xl text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-chrome">
          {title}
        </h2>
        <p className="mt-6 max-w-lg text-lg text-steel">{text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/contact">{primaryLabel}</ButtonLink>
          <ButtonLink href={COMPANY.contact.whatsappHref} variant="secondary" external>
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
