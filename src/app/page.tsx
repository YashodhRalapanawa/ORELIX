import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Handshake,
  LayoutTemplate,
  Mail,
  MessageCircle,
  MonitorPlay,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/home/FaqAccordion";
import { Reveal } from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES, INDUSTRIES, PROCESS_STEPS } from "@/lib/company";
import { getIcon } from "@/lib/icons";

const STATS = [
  { value: "5", label: "Core services" },
  { value: "100%", label: "Tailored to your business" },
  { value: "24h", label: "Response time" },
];

const GETTING_STARTED = [
  { title: "Tell us your idea", text: "A free call to understand your business and goals." },
  { title: "Get a clear proposal", text: "Fixed scope, timeline and price before any build starts." },
  { title: "See progress every week", text: "Live demos so you always know what's being built." },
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
    text: "Role-based access, audit logs and encrypted data from day one, not added as an afterthought.",
  },
  {
    icon: Clock,
    title: "24h response",
    text: "Talk directly to the people building your product, and get answers within a day.",
  },
  {
    icon: TrendingUp,
    title: "Grows with you",
    text: "Architectures that handle one branch or one hundred as your business expands.",
  },
  {
    icon: Handshake,
    title: "Long-term support",
    text: "Maintenance, upgrades and priority help after launch, as your technology partner.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50/70 to-white pb-20 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Accepting new projects
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Smart Solutions.
              <br />
              <span className="text-brand-600">Greater Possibilities.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              {COMPANY.hook} We build custom software, web &amp; mobile apps, CRM &amp; ERP systems and AI
              solutions for growing businesses.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">
                Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore Services
              </ButtonLink>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="text-sm text-slate-500">{s.label}</dt>
                  <dd className="order-first text-3xl font-bold tracking-tight text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)] sm:p-8">
              <p className="text-sm font-semibold text-brand-600">How to get started</p>
              <h2 className="mt-2 text-xl font-bold text-ink">From first call to working software</h2>
              <ol className="mt-6 space-y-5">
                {GETTING_STARTED.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{step.title}</p>
                      <p className="mt-0.5 text-[15px] text-slate-600">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 grid gap-2 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <a
                  href={COMPANY.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={COMPANY.contact.emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  Email us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <SectionHeader
              eyebrow="Our services"
              title="Five services, one integrated partner"
              description="From bespoke software to intelligent automation, every solution is built to work together, never in isolation."
              action={
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:text-brand-800"
                >
                  View all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((s) => {
              const Icon = getIcon(s.id);
              return (
                <Reveal key={s.id} y={12}>
                  <Link
                    href={`/services#${s.id}`}
                    className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7 transition-[border-color,box-shadow] hover:border-brand-200 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.summary}</p>
                    <ul className="mt-5 space-y-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-700">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}

            {/* Fills the sixth grid slot with a direct prompt */}
            <Reveal y={12}>
              <div className="flex h-full flex-col justify-center rounded-xl bg-brand-700 p-7 text-white">
                <h3 className="text-lg font-semibold">Not sure what you need?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-100">
                  Tell us about your business and we&apos;ll recommend the right solution, free of charge.
                </p>
                <div className="mt-6">
                  <ButtonLink href="/contact" variant="inverse">
                    Get free advice
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY ORELIX ═══════════ */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <SectionHeader
              align="center"
              eyebrow="Why ORELIX"
              title="Why businesses trust us"
              description="Six reasons businesses trust us with the systems they run on every day."
            />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <Reveal key={title} y={12}>
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ INDUSTRIES ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <SectionHeader
              eyebrow="Industries"
              title="Whatever you run, we'll make it smarter"
              description="See what we can build for your industry, then let's shape it around your business."
              action={
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:text-brand-800"
                >
                  Explore all industries <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const Icon = getIcon(ind.id);
              return (
                <Reveal key={ind.id} y={12}>
                  <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-ink">{ind.title}</h3>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{ind.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                      {ind.solutions.map((sol) => (
                        <li key={sol} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                          {sol}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal y={12}>
            <SectionHeader
              align="center"
              eyebrow="How we work"
              title="From idea to launch, without the guesswork"
              description="A clear, four-stage process with weekly checkpoints, so you always know what is being built and why."
            />
          </Reveal>
          <Reveal y={12}>
            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((p) => (
                <li key={p.step} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                      {p.step}
                    </span>
                    <span className="text-sm font-medium text-slate-500">{p.duration}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.description}</p>
                  <p className="mt-auto border-t border-slate-100 pt-4 text-sm text-slate-700">
                    <span className="font-semibold text-ink">You get: </span>
                    {p.deliverable}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently asked questions"
              description="Everything you need to know before starting your project."
            />
            <p className="mt-6 text-[15px] text-slate-600">
              Still have a question?{" "}
              <Link href="/contact" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                Get in touch
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-brand-700 px-6 py-14 text-center sm:px-12 sm:py-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something great together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
              Get a free consultation on your next software system, app or AI solution.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact" variant="inverse">
                Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={COMPANY.contact.whatsappHref} variant="outline-inverse" external>
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
