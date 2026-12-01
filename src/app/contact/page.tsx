"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Contact
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s build what&apos;s next.
          </h1>
          <p className="text-base leading-relaxed text-zinc-300">
            Tell us about your product goals, technical challenges, or upcoming
            roadmap. Our engineering leads respond within one business day.
          </p>

          <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <p className="font-semibold text-white">Direct Email</p>
              <p className="mt-1 text-violet-300">hello@orelix.dev</p>
            </div>
            <div>
              <p className="font-semibold text-white">Engagement Models</p>
              <p className="mt-1 text-zinc-400">
                Dedicated Product Squads &bull; Architecture Advisory &bull;
                End-to-End Delivery
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-[#0e0e16] p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
                  &#10003;
                </span>
                <h2 className="mt-4 text-2xl font-bold text-white">
                  Inquiry Received
                </h2>
                <p className="mt-2 text-sm text-zinc-300">
                  Thank you for reaching out to ORELIX. We have logged your
                  message in this static preview.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="scope"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Primary Area of Interest
                  </label>
                  <select
                    id="scope"
                    name="scope"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070c] px-4 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    <option>Custom Platform &amp; Web Engineering</option>
                    <option>AI Systems &amp; Automation</option>
                    <option>Cloud Architecture &amp; DevOps</option>
                    <option>Design System &amp; Product Advisory</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your goals, target timeline, and technical context..."
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070c] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.4)] transition hover:bg-violet-500"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
