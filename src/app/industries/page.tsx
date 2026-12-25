import type { Metadata } from "next";
import { Check } from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";
import ClosingCta from "@/components/ui/ClosingCta";
import PageHero from "@/components/ui/PageHero";
import { INDUSTRIES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Custom software, apps, CRM/ERP and AI solutions for retail, restaurants, healthcare, education, logistics and real estate — built by ORELIX.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero label="Industries" lines={["Built for your industry.", "Shaped for your business."]}>
        <p>
          Every sector has its own headaches. Here&apos;s how we turn them into smooth, automated systems that save
          time and grow revenue.
        </p>
        <nav aria-label="Jump to an industry" className="mt-9 flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-full border border-white/25 bg-white/[0.06] px-4 py-2 text-sm font-medium text-chrome backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {ind.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* ═══════════ EACH INDUSTRY ═══════════ */}
      <div className="mx-auto grid max-w-7xl gap-x-16 px-6 lg:grid-cols-2">
        {INDUSTRIES.map((ind) => {
          const Icon = getIcon(ind.id);
          return (
            <section
              key={ind.id}
              id={ind.id}
              aria-labelledby={`${ind.id}-title`}
              className="scroll-mt-28 border-t border-line py-14 md:py-16"
            >
              <Icon className="h-7 w-7 text-flare" strokeWidth={1.6} aria-hidden="true" />
              <h2
                id={`${ind.id}-title`}
                className="font-wide mt-6 text-2xl font-medium leading-tight tracking-tight text-chrome sm:text-3xl"
              >
                {ind.title}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-steel sm:text-base">{ind.summary}</p>
              <h3 className="mt-8 text-sm font-semibold text-chrome">What we can build for you</h3>
              <ul className="mt-4 space-y-3">
                {ind.builds.map((b) => (
                  <li key={b} className="flex gap-3.5 text-[15px] text-chrome">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-flare" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-flare">{ind.solutions.join(", ")}</p>
            </section>
          );
        })}
      </div>

      <BeforeAfter />

      <ClosingCta
        title="Don't see your industry?"
        text="If your business runs on people, data or customers, we can build for it. Book a free discovery call and get a clear plan."
        primaryLabel="Book a free discovery call"
      />
    </>
  );
}
