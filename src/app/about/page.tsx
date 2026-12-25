import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";
import ClosingCta from "@/components/ui/ClosingCta";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover ORELIX — Smart Solutions. Greater Possibilities. Built on Innovation, Progress, and Your Success.",
};

const PRINCIPLES = [
  {
    title: "Clarity first",
    text: "Plain-language plans, transparent pricing and weekly demos. You always know where your project stands.",
  },
  {
    title: "Built to fit",
    text: "We design around your real workflows rather than forcing your business into generic software.",
  },
  {
    title: "Partners, not vendors",
    text: "We stay beside you after launch, improving and scaling the system as your business grows.",
  },
];

const FACTS = [
  { value: "5", label: "Core service lines" },
  { value: "24h", label: "Reply time, from the people building your product" },
  { value: "End to end", label: "Design, build and support" },
  { value: "Remote-first", label: `Based in ${COMPANY.contact.location}, working worldwide` },
];

export default function AboutPage() {
  return (
    <>
      <PageHero label="About us" lines={["Innovating", "beyond limits."]}>
        <p>
          ORELIX was built on a simple conviction: your business deserves technology that works smarter. We combine
          custom software, web and mobile apps, CRM and ERP systems, and applied AI to turn ambitious ideas into
          systems you can rely on.
        </p>
      </PageHero>

      {/* ═══════════ VALUES: three words, set large ═══════════ */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="sr-only">What we stand for</h2>
          <div className="grid gap-14 lg:grid-cols-3 lg:gap-12">
            {COMPANY.pillars.map((p) => (
              <div key={p.title}>
                <p className="font-wide text-4xl font-medium tracking-tight text-chrome sm:text-5xl lg:text-4xl xl:text-[2.75rem]">{p.title}</p>
                <span aria-hidden="true" className="mt-6 block h-px w-16 bg-gradient-to-r from-comet to-flare" />
                <p className="mt-6 text-base leading-relaxed text-steel">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRINCIPLES ═══════════ */}
      <section className="border-t border-line bg-panel/50 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader title="How we work with you" />
          </div>
          <dl className="lg:col-span-7">
            {PRINCIPLES.map(({ title, text }) => (
              <div key={title} className="border-t border-line py-8 first:border-t-0 first:pt-0">
                <dt className="font-wide text-xl font-medium text-chrome">{title}</dt>
                <dd className="mt-3 text-base leading-relaxed text-steel">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════════ PARTNERSHIP ═══════════ */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <SectionHeader title="Turning ideas into dependable software" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">
              Whether you are launching a new product or modernizing a multi-branch business with custom ERP and AI
              workflows, we work directly with you from concept to launch, and beyond.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a conversation</ButtonLink>
              <ButtonLink href={COMPANY.contact.facebookHref} variant="secondary" external>
                Follow us on Facebook
              </ButtonLink>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:col-span-6">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse bg-void p-7">
                <dt className="mt-2 text-sm leading-snug text-steel">{f.label}</dt>
                <dd className="font-wide text-2xl font-medium text-chrome">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingCta
        title="Let's build something amazing together."
        text="Tell us where your business is today and where you want it to go."
      />
    </>
  );
}
