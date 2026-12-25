import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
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

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">{children}</h2>;
}

const linkClass = "text-steel transition-colors hover:text-flare";

export default function Footer() {
  const { contact } = COMPANY;
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-5 sm:col-span-2 lg:col-span-4">
          <BrandLogo size="md" />
          <p className="max-w-sm text-[15px] leading-relaxed text-steel">{COMPANY.closingLine}</p>
          <a
            href={contact.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ORELIX on Facebook"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-steel transition-colors hover:border-comet hover:text-flare focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="lg:col-span-2">
          <ColumnTitle>Company</ColumnTitle>
          <ul className="mt-4 space-y-3 text-[15px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <ColumnTitle>Services</ColumnTitle>
          <ul className="mt-4 space-y-3 text-[15px]">
            {CORE_SERVICES.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <ColumnTitle>Contact</ColumnTitle>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <Link
                href="/contact#message-form"
                className={`inline-flex items-center gap-2.5 ${linkClass}`}
              >
                <Mail className="h-4 w-4 shrink-0 text-steel/70" aria-hidden="true" />
                {contact.email}
              </Link>
            </li>
            <li>
              <a href={contact.phoneHref} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <Phone className="h-4 w-4 shrink-0 text-steel/70" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5 text-steel">
              <MapPin className="h-4 w-4 shrink-0 text-steel/70" aria-hidden="true" />
              {contact.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} ORELIX. All rights reserved.</p>
          <p>{COMPANY.motto}</p>
        </div>
      </div>
    </footer>
  );
}
