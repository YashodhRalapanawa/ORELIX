"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Reveal } from "@/components/MotionPrimitives";
import { COMPANY, CORE_SERVICES } from "@/lib/company";

const PROJECT_STAGES = [
  "New Business Idea",
  "Business Automation",
  "System Modernization",
  "Enterprise Scale",
];

export default function ContactPage() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    CORE_SERVICES[0].shortTitle,
  ]);
  const [selectedStage, setSelectedStage] = useState<string>(PROJECT_STAGES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleScope(scope: string) {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((item) => item !== scope)
          : prev
        : [...prev, scope]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const compiledBrief = [
    `Hello ORELIX,`,
    `Name: ${name || "Prospective Client"}`,
    `Email: ${email || "N/A"}`,
    `Solutions: ${selectedScopes.join(", ")}`,
    `Stage: ${selectedStage}`,
    `Details: ${message}`,
  ].join("\n");

  const whatsappBriefHref = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(compiledBrief)}`;
  const emailBriefHref = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(`ORELIX Project Inquiry — ${selectedScopes.join(", ")}`)}&body=${encodeURIComponent(compiledBrief)}`;

  return (
    <div className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[460px] w-[580px] rounded-full bg-violet-600/15 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Direct Channels Column */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">
                CONNECT WITH ORELIX
              </p>
              <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-chrome-gradient sm:text-5xl">
                Let&apos;s build something amazing together.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-zinc-300">
                {COMPANY.hook} Reach out via WhatsApp, phone, email, or the
                project brief form and our team will get back to you promptly.
              </p>
            </div>

            <div className="space-y-3.5 border-t border-white/[0.08] pt-7">
              {/* WhatsApp Highlight Card */}
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-emerald-400/35 bg-emerald-500/[0.08] p-4 transition-colors hover:border-emerald-400/65 hover:bg-emerald-500/[0.14]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      WhatsApp Direct Chat
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {COMPANY.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-emerald-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Direct Call */}
              <a
                href={COMPANY.contact.phoneHref}
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-violet-400/45 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Call Directly
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {COMPANY.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-violet-300"
                  aria-hidden="true"
                />
              </a>

              {/* Direct Email */}
              <a
                href={COMPANY.contact.emailHref}
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-violet-400/45 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Email Us
                    </p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-white">
                      {COMPANY.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-violet-300"
                  aria-hidden="true"
                />
              </a>

              {/* Facebook Page */}
              <a
                href={COMPANY.contact.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-violet-400/45 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Follow Our Page
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Facebook &mdash; {COMPANY.contact.facebookName}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Right Interactive Inquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard className="p-8 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-violet-400/50 bg-violet-500/20 text-violet-200 shadow-[0_0_32px_rgba(124,58,237,0.45)]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display mt-6 text-2xl font-bold text-white">
                    Your Brief Is Ready
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
                    Send your pre-filled brief for{" "}
                    <span className="text-violet-300">
                      {selectedScopes.join(", ")}
                    </span>{" "}
                    directly to ORELIX on WhatsApp or Email for the fastest
                    response.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappBriefHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={emailBriefHref}
                      className="btn-plasma-sheen inline-flex items-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    Edit Brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      <Sparkles
                        className="h-3.5 w-3.5 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>Select Solutions Needed</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CORE_SERVICES.map((service) => {
                        const active = selectedScopes.includes(
                          service.shortTitle
                        );
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleScope(service.shortTitle)}
                            aria-pressed={active}
                            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                              active
                                ? "border border-violet-400/60 bg-violet-500/20 text-white shadow-[0_0_18px_rgba(124,58,237,0.3)]"
                                : "border border-white/10 bg-[#05050a] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                            }`}
                          >
                            {service.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Project Stage
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PROJECT_STAGES.map((stage) => {
                        const active = selectedStage === stage;
                        return (
                          <button
                            key={stage}
                            type="button"
                            onClick={() => setSelectedStage(stage)}
                            aria-pressed={active}
                            className={`rounded-xl px-3 py-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                              active
                                ? "border border-violet-400/60 bg-violet-500/20 text-white"
                                : "border border-white/10 bg-[#05050a] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                            }`}
                          >
                            {stage}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#040409] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@business.com"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#040409] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Tell Us About Your Vision
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your business idea, required features, or challenges you'd like to solve..."
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#040409] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-plasma-sheen inline-flex w-full items-center justify-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.45)] transition-[transform,box-shadow] duration-200 hover:scale-[1.01] hover:shadow-[0_0_44px_rgba(129,140,248,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                  >
                    <span>Prepare Project Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
