import type { ReactNode } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import LogoMark from "@/components/LogoMark";
import StarField from "@/components/sky/StarField";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { COMPANY } from "@/lib/company";

interface ClosingCtaProps {
  title: string;
  text: ReactNode;
  primaryLabel?: string;
}

/** The last section of each page: a sunset panel with one clear next step, plus WhatsApp. */
export default function ClosingCta({ title, text, primaryLabel = "Start a conversation" }: ClosingCtaProps) {
  return (
    <section className="px-3 pb-3 pt-12 md:px-3.5 md:pb-3.5">
      <div data-reveal className="relative isolate overflow-hidden rounded-[28px] px-6 py-24 md:px-[6.5%] md:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_110%,rgba(255,170,120,0.55),transparent_70%),linear-gradient(180deg,#151542,#3d2f7a_60%,#7a4392)]" />
          <StarField reach={0.6} shootingStars={false} />
        </div>
        <LogoMark className="pointer-events-none absolute -bottom-20 -right-16 w-[300px] opacity-40 md:-bottom-24 md:right-[2%] md:w-[min(42vw,540px)] md:opacity-60" />
        <div className="relative">
          <Eyebrow className="text-chrome/75 before:bg-chrome/60">Let&apos;s talk</Eyebrow>
          <h2 className="mt-6 max-w-3xl text-balance text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.02] text-chrome">
            {title}
          </h2>
          <p className="mt-6 max-w-lg text-lg text-chrome/80">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">{primaryLabel}</ButtonLink>
            <ButtonLink href={COMPANY.contact.whatsappHref} variant="secondary" external>
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
