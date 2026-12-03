import Link from "next/link";
import { ArrowRight, ArrowUp, Mail, Phone, Snowflake } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { COMPANY, CORE_SERVICES, NAV_ITEMS } from "@/lib/company";

/** lucide-react no longer ships brand marks, so the Facebook "f" is inline. */
function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Facebook", href: COMPANY.contact.facebookHref, icon: FacebookIcon, external: true, hover: "hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-sky-200" },
];

function ColumnTitle({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-2 font-extended text-[10px] tracking-[0.26em] text-zinc-400">
      <span aria-hidden="true" className="h-px w-4 bg-gradient-to-r from-violet-400 to-transparent" />
      {children}
    </h2>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020205]">
      <div className="plasma-divider w-full" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_55%)]" />
        <div className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-violet-700/15 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-20">
        {/* ── Link columns ── */}
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-6 sm:col-span-2 lg:col-span-4">
            <BrandLogo size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">{COMPANY.closingLine}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/[0.07] px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-100">Accepting new projects</span>
            </div>
            <ul className="flex gap-2.5">
              {SOCIALS.map(({ label, href, icon: Icon, external, hover }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${hover}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <ColumnTitle>EXPLORE</ColumnTitle>
            <ul className="mt-6 space-y-3.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white">
                    <ArrowRight
                      className="h-3.5 w-0 -translate-x-1 text-violet-300 opacity-0 transition-all duration-300 group-hover:w-3.5 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColumnTitle>SOLUTIONS</ColumnTitle>
            <ul className="mt-6 space-y-3.5 text-sm">
              {CORE_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="group inline-flex items-center gap-2.5 text-zinc-300 transition-all duration-300 hover:translate-x-0.5 hover:text-white">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_10px_currentColor]"
                      style={{ background: s.accent, color: s.accent }}
                    />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <ColumnTitle>CONTACT</ColumnTitle>
            <div className="mt-6 space-y-2.5">
              {[
                { href: COMPANY.contact.emailHref, icon: Mail, label: "Email", value: COMPANY.contact.email },
                { href: COMPANY.contact.phoneHref, icon: Phone, label: "Call", value: COMPANY.contact.phoneDisplay },
              ].map(({ href, icon: Icon, label, value }) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 transition-[border-color,background-color] duration-300 hover:border-violet-400/30 hover:bg-violet-500/[0.06]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/40 to-indigo-600/10 text-violet-200 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] text-zinc-500">{label}</span>
                    <span className="block truncate text-sm font-medium text-white">{value}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">Partnering with businesses across Sri Lanka &amp; worldwide.</p>
          </div>
        </div>
      </div>

      {/* ── Giant wordmark ── */}
      <div aria-hidden="true" className="group relative select-none overflow-hidden">
        <p className="font-display text-outline-faint bg-gradient-to-b from-white/[0.06] via-violet-400/[0.04] to-transparent bg-clip-text text-center text-[25vw] font-bold leading-[0.78] tracking-tighter transition-[background-color] duration-700 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]">
          ORELIX
        </p>
        <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-40 w-2/3 rounded-full bg-violet-600/10 blur-[90px]" />
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ORELIX. All rights reserved.</p>
          <p className="inline-flex items-center gap-2 font-extended text-[9px] tracking-[0.24em] text-zinc-300">
            <Snowflake className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            MERRY CHRISTMAS &amp; A HAPPY NEW YEAR
            <Snowflake className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-zinc-400 transition-colors hover:border-violet-400/40 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
