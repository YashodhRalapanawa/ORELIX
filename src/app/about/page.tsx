import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Rocket, Sparkles, Trophy } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  AnimatedMetric,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { withBasePath } from "@/lib/basePath";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover ORELIX — Smart Solutions. Greater Possibilities. Built on Innovation, Progress, and Your Success.",
};

const PILLAR_ICONS = [Sparkles, Rocket, Trophy];

export default function AboutPage() {
  const emblemSrc = withBasePath("/orelix-emblem.png");

  return (
    <div className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
              ABOUT ORELIX
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-chrome-gradient sm:text-6xl">
              {COMPANY.motto}.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
              ORELIX was built on a simple conviction:{" "}
              <span className="text-white">
                your business deserves technology that works smarter.
              </span>{" "}
              We combine bespoke software engineering, modern web &amp; mobile
              craft, CRM/ERP architecture, and applied AI to turn ambitious
              business visions into lasting digital advantage.
            </p>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-4">
            <SpotlightCard className="flex flex-col items-center justify-center p-10 text-center">
              <img
                src={emblemSrc}
                alt="ORELIX Emblem"
                width={204}
                height={204}
                className="h-28 w-28 object-contain drop-shadow-[0_0_32px_rgba(124,58,237,0.55)]"
              />
              <p className="mt-6 font-extended text-[10px] tracking-[0.26em] text-violet-300">
                SMART SOLUTIONS
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                Greater Possibilities.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Brand Pillars: Innovation · Progress · Your Success */}
        <StaggerGroup className="mt-20 grid gap-6 md:grid-cols-3">
          {COMPANY.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? Sparkles;
            return (
              <StaggerItem key={pillar.title}>
                <SpotlightCard className="h-full p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-violet-500/10 text-violet-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display mt-6 text-xl font-bold text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Studio Metrics & Collaboration Band */}
        <Reveal delay={0.1}>
          <SpotlightCard className="mt-20 p-8 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-extended text-[10px] tracking-[0.26em] text-violet-300">
                  HOW WE PARTNER
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold text-white">
                  Dedicated to turning ideas into dependable software.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  Whether you are launching a fresh startup product or
                  modernizing a multi-branch operation with custom ERP and AI
                  workflows, ORELIX collaborates directly with you from concept
                  to launch—and beyond.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={COMPANY.contact.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 transition-colors hover:text-violet-300"
                  >
                    <span>Follow ORELIX on Facebook</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#040409] p-6">
                  <p className="font-display text-3xl font-bold text-plasma-gradient">
                    <AnimatedMetric target={5} />
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Core Digital Solution Lines
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#040409] p-6">
                  <p className="font-display text-3xl font-bold text-plasma-gradient">
                    <AnimatedMetric target={24} suffix="h" />
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Direct Partner Response
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#040409] p-6">
                  <p className="font-display text-3xl font-bold text-white">
                    End-to-End
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Design, Build &amp; Support
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#040409] p-6">
                  <p className="font-display text-3xl font-bold text-white">
                    Global
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Sri Lanka &amp; Worldwide Clients
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}
