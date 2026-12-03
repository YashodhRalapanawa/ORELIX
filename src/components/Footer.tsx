import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { COMPANY, CORE_SERVICES } from "@/lib/company";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#020205]">
      <div className="plasma-divider w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo size="md" />
            <p className="font-extended text-[10px] tracking-[0.24em] text-violet-300">
              {COMPANY.tagline.toUpperCase()}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {COMPANY.closingLine}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href={COMPANY.contact.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <span>Follow on Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-violet-300">
              NAVIGATION
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-zinc-400">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Solutions */}
          <div className="lg:col-span-3">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-violet-300">
              OUR SOLUTIONS
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-zinc-400">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-violet-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-extended text-[10px] tracking-[0.26em] text-violet-300">
              DIRECT CONTACT
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY.contact.emailHref}
                className="group flex items-center gap-2.5 text-zinc-300 transition-colors hover:text-violet-300"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-violet-400"
                  aria-hidden="true"
                />
                <span className="break-all">{COMPANY.contact.email}</span>
              </a>
              <a
                href={COMPANY.contact.phoneHref}
                className="group flex items-center gap-2.5 text-zinc-300 transition-colors hover:text-violet-300"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-violet-400"
                  aria-hidden="true"
                />
                <span>{COMPANY.contact.phoneDisplay}</span>
              </a>
            </div>
            <p className="pt-1 text-xs leading-relaxed text-zinc-500">
              {COMPANY.motto} &mdash; Partnering with businesses across Sri
              Lanka &amp; worldwide.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ORELIX. All rights reserved.</p>
          <p className="font-extended text-[10px] tracking-[0.24em] text-zinc-400">
            INNOVATION &bull; PROGRESS &bull; YOUR SUCCESS
          </p>
        </div>
      </div>
    </footer>
  );
}
