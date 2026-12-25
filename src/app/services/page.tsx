import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import ClosingCta from "@/components/ui/ClosingCta";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import { COMPANY, CORE_SERVICES } from "@/lib/company";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ORELIX solutions: Custom Software Development, Web & Mobile Applications, CRM & ERP Systems, Business Management Systems, and AI & Digital Solutions.",
};

const ENGAGEMENT_MODELS = [
  {
    title: "Solution blueprint",
    cadence: "A fast consultation",
    description:
      "Turn your business idea into a clear plan: features, architecture, timeline and cost, before any development begins.",
    includes: ["Requirements workshop", "Technical architecture", "Timeline and fixed quote"],
  },
  {
    title: "End-to-end product build",
    cadence: "From concept to launch",
    description:
      "We design and build your software, app or CRM/ERP platform from start to finish, with a live demo every week.",
    includes: ["UX and UI design", "Full-stack engineering", "Testing, launch and training"],
    featured: true,
  },
  {
    title: "Dedicated tech partner",
    cadence: "An ongoing retainer",
    description:
      "New features, AI upgrades, maintenance and priority support, month after month, as your business grows.",
    includes: ["Priority support", "Monthly feature sprints", "Monitoring and upgrades"],
  },
];

const textLink =
  "rounded-sm text-[15px] font-semibold text-flare underline decoration-flare/40 underline-offset-[6px] transition-colors hover:decoration-flare focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare";

export default function ServicesPage() {
  return (
    <>
      <PageHero label="Services" lines={["Everything your business", "needs to run smarter."]}>
        <p>{COMPANY.hook}</p>
        <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap gap-2">
          {CORE_SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-white/25 bg-white/[0.06] px-4 py-2 text-sm font-medium text-chrome backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {s.shortTitle}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* ═══════════ EACH SERVICE IN DETAIL ═══════════ */}
      <div className="mx-auto max-w-7xl px-6">
        {CORE_SERVICES.map((s) => {
          const Icon = getIcon(s.id);
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="grid scroll-mt-28 gap-8 border-t border-line py-16 md:py-20 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <Icon className="h-7 w-7 text-flare" strokeWidth={1.6} aria-hidden="true" />
                <h2
                  id={`${s.id}-title`}
                  className="font-wide mt-6 text-3xl font-medium leading-[1.1] tracking-tight text-chrome sm:text-4xl"
                >
                  {s.title}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-steel">{s.summary}</p>
                <ul className="mt-8 space-y-4">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3.5 text-[15px] text-chrome sm:text-base">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-flare" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-steel">
                    <span className="text-chrome">Built with</span> {s.stack.join(", ")}
                  </p>
                  <Link href="/contact" className={textLink}>
                    Discuss this service
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ═══════════ WAYS TO WORK WITH US ═══════════ */}
      <section className="border-t border-line bg-panel/50 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            title="Three ways to work with us"
            description="Start with a plan, have us build the whole product, or keep us on as your long-term tech team."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((m) => (
              <div
                key={m.title}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  m.featured
                    ? "border-comet bg-void shadow-[0_0_0_1px_rgba(140,123,255,0.35),0_30px_80px_-40px_rgba(140,123,255,0.7)]"
                    : "border-line bg-void"
                }`}
              >
                {m.featured && (
                  <p className="absolute -top-3 left-8 rounded-full bg-chrome px-3 py-1 text-xs font-medium text-void">
                    Most chosen
                  </p>
                )}
                <p className="text-sm text-steel">{m.cadence}</p>
                <h3 className="font-wide mt-3 text-xl font-medium text-chrome">{m.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-steel">{m.description}</p>
                <ul className="mt-7 space-y-3 border-t border-line pt-6">
                  {m.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-3 text-[15px] text-chrome">
                      <Check className="h-4 w-4 shrink-0 text-flare" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-9 inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare ${
                    m.featured
                      ? "bg-chrome text-void hover:bg-white"
                      : "border border-line text-chrome hover:border-steel/60 hover:bg-white/[0.04]"
                  }`}
                >
                  Discuss this option
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Not sure which service fits?"
        text="Tell us about your business and we'll recommend the right solution, free of charge."
        primaryLabel="Get free advice"
      />
    </>
  );
}
