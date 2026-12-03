import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { COMPANY, CORE_SERVICES, NAV_ITEMS } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020205]">
      <div className="plasma-divider w-full" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-violet-700/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20">
        {/* Top CTA band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/[0.08] pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-extended text-[10px] tracking-[0.28em] text-violet-300">HAVE A BUSINESS IDEA?</p>
            <p className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Let&apos;s turn it into{" "}
              <span className="text-violet-gradient">smart technology.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-plasma-sheen group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#07070d] transition-shadow hover:shadow-[0_0_40px_rgba(167,139,250,0.5)]"
            >
              Start a Project
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <a
              href={COMPANY.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">{COMPANY.closingLine}</p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs text-zinc-400">Accepting new projects</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-zinc-500">EXPLORE</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-zinc-300 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-zinc-500">SOLUTIONS</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {CORE_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="group inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white">
                    <span className="h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-150" style={{ background: s.accent }} />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-zinc-500">CONTACT</h2>
            <a href={COMPANY.contact.emailHref} className="mt-5 flex items-center gap-2.5 text-sm text-zinc-300 transition-colors hover:text-white">
              <Mail className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
              <span className="break-all">{COMPANY.contact.email}</span>
            </a>
            <a href={COMPANY.contact.phoneHref} className="flex items-center gap-2.5 text-sm text-zinc-300 transition-colors hover:text-white">
              <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
              {COMPANY.contact.phoneDisplay}
            </a>
            <a
              href={COMPANY.contact.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
            >
              Facebook <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="pt-2 text-xs leading-relaxed text-zinc-500">Partnering with businesses across Sri Lanka &amp; worldwide.</p>
          </div>
        </div>
      </div>

      {/* Giant outlined wordmark */}
      <div aria-hidden="true" className="relative select-none overflow-hidden">
        <p className="font-display text-outline-faint text-center text-[25vw] font-bold leading-[0.78] tracking-tighter transition-colors duration-700 hover:text-white/[0.03]">
          ORELIX
        </p>
      </div>

      <div className="relative border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ORELIX. All rights reserved.</p>
          <p className="font-extended text-[9px] tracking-[0.24em] text-zinc-400">INNOVATION &bull; PROGRESS &bull; YOUR SUCCESS</p>
        </div>
      </div>
    </footer>
  );
}
