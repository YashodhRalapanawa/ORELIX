"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import { CORE_SERVICES, NAV_ITEMS } from "@/lib/company";
import { getIcon } from "@/lib/icons";

function isRouteActive(pathname: string, href: string): boolean {
  const clean = (p: string) => (p !== "/" ? p.replace(/\/+$/, "") : "/");
  return clean(pathname) === clean(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change and on Escape
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <header className="fixed inset-x-3 top-3 z-50 md:inset-x-3.5 md:top-3.5">
      {/* Floats transparently over the sky; turns to frosted glass once you scroll */}
      <div
        className={`relative flex h-16 items-center justify-between rounded-2xl border px-4 transition-[background-color,border-color,backdrop-filter] duration-300 md:h-[72px] md:px-6 ${
          scrolled || mobileOpen ? "border-white/10 bg-void/70 backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <Link
          href="/"
          aria-label="ORELIX home"
          className="inline-flex items-center gap-2.5 rounded-md text-[15px] font-semibold tracking-[0.04em] text-chrome focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare"
        >
          <img src={withBasePath("/orelix-emblem.png")} alt="" width={204} height={204} className="h-7 w-7 object-contain" />
          ORELIX
        </Link>

        {/* Desktop navigation: a frosted pill, the current page in white */}
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.08] p-1 backdrop-blur-md md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const isServices = item.href === "/services";
            const linkClass = `rounded-full px-4 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare ${
              active ? "bg-chrome font-medium text-void" : "text-chrome/75 hover:text-chrome"
            }`;

            if (!isServices) {
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={linkClass}>
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.href}
                className="relative flex items-center"
                onMouseEnter={openServices}
                onMouseLeave={scheduleCloseServices}
              >
                <Link href={item.href} aria-current={active ? "page" : undefined} className={`${linkClass} pr-1`}>
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label="Show services"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                  className="rounded-full p-1 pr-2 text-chrome/75 hover:text-chrome focus-visible:outline-2 focus-visible:outline-flare"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {servicesOpen && (
                  <div id="services-menu" className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3">
                    <ul className="rounded-2xl border border-white/10 bg-void/90 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                      {CORE_SERVICES.map((s) => {
                        const Icon = getIcon(s.id);
                        return (
                          <li key={s.id}>
                            <Link
                              href={`/services#${s.id}`}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-flare"
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-comet/15 text-flare">
                                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-chrome">{s.title}</span>
                                <span className="mt-0.5 line-clamp-1 block text-[13px] text-steel">{s.summary}</span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-chrome py-2.5 pl-3.5 pr-4 text-[13px] font-medium text-void transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare md:inline-flex"
          >
            <span aria-hidden="true" className="anim-ping h-[7px] w-[7px] rounded-full bg-[#2fd17a]" />
            Let&apos;s talk
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-chrome backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-void/95 px-6 pb-8 pt-2 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-line py-4 text-lg font-medium ${active ? "text-flare" : "text-chrome"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-8 flex items-center justify-center rounded-full bg-chrome px-6 py-3.5 text-base font-medium text-void hover:bg-white"
          >
            Let&apos;s talk
          </Link>
        </div>
      )}
    </header>
  );
}
