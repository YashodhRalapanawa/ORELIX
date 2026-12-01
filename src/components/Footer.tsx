import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060609]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div className="space-y-3">
            <BrandLogo />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Engineering resilient cloud platforms, AI-native software, and
              high-precision digital products for ambitious teams.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Navigation
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-zinc-300">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-violet-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:text-right">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Inquiries
            </h2>
            <p className="text-sm text-zinc-300">hello@orelix.dev</p>
            <p className="text-xs text-zinc-500">
              Remote-first software engineering studio
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ORELIX. All rights reserved.</p>
          <p className="text-zinc-400">
            Crafted with precision in silver &amp; violet.
          </p>
        </div>
      </div>
    </footer>
  );
}
