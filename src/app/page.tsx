import Link from "next/link";
import { ArrowRight, Clock, Handshake, LayoutTemplate, MonitorPlay, ShieldCheck, TrendingUp } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader, { Dim } from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/home/FaqAccordion";
import EveningHero from "@/components/home/EveningHero";
import ClosingCta from "@/components/ui/ClosingCta";
import { CORE_SERVICES, INDUSTRIES, PROCESS_STEPS } from "@/lib/company";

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
      <EveningHero />

      {/* ═══════════ SERVICES: large rows that light up on hover ═══════════ */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            label="What we do"
            title={
              <>
                Software for the way <Dim>your business really works.</Dim> Nothing off the shelf.
              </>
            }
          />
          <ul className="mt-16 border-t border-line">
            {CORE_SERVICES.map((s) => (
              <li key={s.id} data-reveal>
                <Link
                  href={`/services#${s.id}`}
                  className="group relative isolate grid grid-cols-[44px_1fr_44px] items-center gap-x-4 gap-y-3 border-b border-line py-8 transition-[padding] duration-300 hover:pl-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare md:grid-cols-[80px_1.2fr_1fr_48px] md:gap-8"
                >
                  {/* soft sunset wash on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-r from-comet/20 via-ember/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-steel">{s.number}</span>
                  <h3 className="text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-tight text-chrome">{s.title}</h3>
                  <p className="col-start-2 text-[15px] leading-relaxed text-steel md:col-start-auto">{s.summary}</p>
                  <span
                    aria-hidden="true"
                    className="col-start-3 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-line text-chrome transition-[background-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:bg-chrome group-hover:text-void md:col-start-auto md:row-start-auto"
                  >
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
      <section className="py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            label="Why ORELIX"
            title={
              <>
                Why businesses <Dim>trust us.</Dim>
              </>
            }
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <div key={title} data-reveal className="group relative bg-void p-8 transition-colors duration-300 hover:bg-panel">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 w-0 bg-gradient-to-r from-flare to-ember transition-[width] duration-500 group-hover:w-full"
                />
                <Icon className="h-6 w-6 text-flare" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-8 text-xl font-medium text-chrome">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ INDUSTRIES ═══════════ */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            label="Industries"
            title={
              <>
                Whatever you run, <Dim>we&apos;ll make it smarter.</Dim>
              </>
            }
            action={
              <Link href="/industries" className={textLink}>
                Explore industries
              </Link>
            }
          />
          <div className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <article key={ind.id} data-reveal className="border-t border-line py-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-steel">{ind.number}</p>
                <h3 className="mt-4 text-xl font-medium text-chrome">{ind.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel">{ind.summary}</p>
                <p className="mt-4 text-sm text-flare">{ind.solutions.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <SectionHeader
            label="How we work"
            title={
              <>
                Clear price. Weekly demos. <Dim>No surprises.</Dim>
              </>
            }
            description="Four stages with weekly check-ins, so you always know what is being built and why."
          />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((p) => (
              <li key={p.step} data-reveal className="group relative bg-void p-8 transition-colors duration-300 hover:bg-panel">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 w-0 bg-gradient-to-r from-flare to-ember transition-[width] duration-500 group-hover:w-full"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
                  Step {p.step} · {p.duration}
                </p>
                <h3 className="mt-10 text-2xl font-medium text-chrome">{p.title}</h3>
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
      <section className="py-24 md:py-32">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <SectionHeader label="FAQ" title="Questions, answered" />
            <p className="mt-6 text-[15px] text-steel">
              Something else on your mind?{" "}
              <Link href="/contact" className={textLink}>
                Ask us directly
              </Link>
            </p>
          </div>
          <div data-reveal className="lg:col-span-8">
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
