import Link from "next/link";
import { Clock, Handshake, LayoutTemplate, MonitorPlay, ShieldCheck, TrendingUp } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/home/FaqAccordion";
import LogoMark from "@/components/LogoMark";
import ClosingCta from "@/components/ui/ClosingCta";
import { CORE_SERVICES, INDUSTRIES, PROCESS_STEPS } from "@/lib/company";

const GETTING_STARTED = [
  { title: "Tell us your idea", text: "A free call to understand your business and goals." },
  { title: "Get a clear proposal", text: "Fixed scope, timeline and price before any build starts." },
  { title: "See progress every week", text: "Live demos, so you always know what's being built." },
];

const REASONS = [
  {
    icon: LayoutTemplate,
    title: "Built around your business",
    text: "Every workflow, screen and report is shaped to how your team actually works, not a template.",
  },
  {
    icon: MonitorPlay,
    title: "Weekly live demos",
    text: "See real progress every week, with no black boxes and no surprises at the end.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    text: "Role-based access, audit logs and encrypted data from day one.",
  },
  {
    icon: Clock,
    title: "Replies within 24 hours",
    text: "Talk directly to the people building your product.",
  },
  {
    icon: TrendingUp,
    title: "Grows with you",
    text: "Systems that handle one branch or one hundred as your business expands.",
  },
  {
    icon: Handshake,
    title: "Support after launch",
    text: "Maintenance, upgrades and priority help, for as long as you need us.",
  },
];

const container = "mx-auto max-w-7xl px-6";
const textLink =
  "rounded-sm text-[15px] font-semibold text-flare underline decoration-flare/40 underline-offset-[6px] transition-colors hover:decoration-flare focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare";

export default function HomePage() {
  return (
    <>
      {/* ═══════════ HERO: the ORELIX emblem, animated ═══════════ */}
      <section className="relative overflow-hidden pt-28 md:pt-40">
        <div className={`${container} relative`}>
          {/* Above the headline on phones; to the right of the text from lg up */}
          <LogoMark
            animated
            className="pointer-events-none mb-8 w-44 sm:w-56 lg:absolute lg:right-6 lg:top-44 lg:mb-0 lg:w-[400px] xl:top-36 xl:w-[460px]"
          />
          <h1 className="font-wide max-w-5xl text-[clamp(2.25rem,5.6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-chrome">
            Smart solutions.
            <br />
            Greater possibilities.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-steel md:text-xl">
            Custom software, web and mobile apps, CRM and ERP systems, and AI tools for growing businesses.
            Bring us the idea; we&apos;ll build the system that runs it.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">Start your project</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See what we build
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-steel">We reply within 24 hours, by WhatsApp or email.</p>
        </div>

        {/* How to get started: a real sequence, so it is numbered */}
        <div className={`${container} relative mt-24 md:mt-32`}>
          <ol className="grid border-t border-line md:grid-cols-3">
            {GETTING_STARTED.map((step, i) => (
              <li
                key={step.title}
                className="border-b border-line py-7 md:border-b-0 md:py-9 md:pr-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-10"
              >
                <p className="font-wide text-sm font-medium text-comet">{i + 1}</p>
                <p className="mt-3 text-lg font-semibold text-chrome">{step.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════ SERVICES: an index, not a card grid ═══════════ */}
      <section className="border-t border-line py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            title="Five ways we help your business run better"
            action={
              <Link href="/services" className={textLink}>
                All services in detail
              </Link>
            }
          />
          <ul className="mt-14 border-t border-line">
            {CORE_SERVICES.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="group relative grid gap-4 border-b border-line py-9 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare md:grid-cols-12 md:gap-8"
                >
                  <h3 className="font-wide text-2xl font-semibold leading-tight text-chrome transition-colors group-hover:text-flare md:col-span-5 lg:text-[1.75rem]">
                    {s.title}
                  </h3>
                  <p className="max-w-xl text-[15px] leading-relaxed text-steel md:col-span-5 md:text-base">
                    {s.summary}
                  </p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-steel/80 md:col-span-2 md:flex-col md:items-end md:text-right">
                    {s.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {/* Comet underline traces the row on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 h-px w-0 bg-gradient-to-r from-comet to-flare transition-[width] duration-500 ease-out group-hover:w-full"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-steel">
              <span className="text-chrome">Not sure what you need?</span> Tell us about your business and
              we&apos;ll recommend the right solution, free.
            </p>
            <ButtonLink href="/contact" variant="secondary">
              Get free advice
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY ORELIX ═══════════ */}
      <section className="border-t border-line bg-panel/50 py-24 md:py-32">
        <div className={container}>
          <SectionHeader title="Why businesses trust us" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-void p-8">
                <Icon className="h-6 w-6 text-flare" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-6 text-lg font-semibold text-chrome">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ INDUSTRIES ═══════════ */}
      <section className="border-t border-line py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            title="Whatever you run, we'll make it smarter"
            action={
              <Link href="/industries" className={textLink}>
                Explore industries
              </Link>
            }
          />
          <div className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <article key={ind.id} className="border-t border-line py-8">
                <h3 className="font-wide text-lg font-semibold text-chrome">{ind.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel">{ind.summary}</p>
                <p className="mt-4 text-sm text-flare">{ind.solutions.join(", ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS: a timeline, since it is a sequence ═══════════ */}
      <section className="border-t border-line bg-panel/50 py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            title="From idea to launch, without the guesswork"
            description="Four stages with weekly check-ins, so you always know what is being built and why."
          />
          <ol className="relative mt-16 grid gap-12 border-l border-line pl-8 lg:grid-cols-4 lg:gap-10 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-10">
            {PROCESS_STEPS.map((p, i) => (
              <li key={p.step} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-comet lg:-top-[47px] lg:left-0 ${
                    i === 0 ? "bg-comet shadow-[0_0_16px_4px_rgba(109,91,255,0.55)]" : "bg-void"
                  }`}
                />
                <p className="text-sm text-steel">
                  <span className="font-wide font-medium text-comet">{p.step}</span>
                  <span className="ml-3">{p.duration}</span>
                </p>
                <h3 className="mt-4 font-wide text-xl font-semibold text-chrome">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel">{p.description}</p>
                <p className="mt-5 text-sm text-chrome">
                  <span className="text-steel">You get: </span>
                  {p.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="border-t border-line py-24 md:py-32">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <SectionHeader title="Questions, answered" />
            <p className="mt-6 text-[15px] text-steel">
              Something else on your mind?{" "}
              <Link href="/contact" className={textLink}>
                Ask us directly
              </Link>
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      <ClosingCta
        title="Let's build something amazing together."
        text="Get a free consultation on your next software system, app or AI solution."
      />
    </>
  );
}
