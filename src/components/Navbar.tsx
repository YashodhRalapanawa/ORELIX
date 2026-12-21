"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled || mobileOpen ? "border-slate-200 shadow-sm" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-[72px]">
        <BrandLogo size="sm" />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const isServices = item.href === "/services";
            const linkClass = `rounded-md px-3 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
              active ? "text-brand-700" : "text-slate-600 hover:text-ink"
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
                  className="rounded-md p-1 text-slate-500 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {servicesOpen && (
                  <div id="services-menu" className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3">
                    <ul className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                      {CORE_SERVICES.map((s) => {
                        const Icon = getIcon(s.id);
                        return (
                          <li key={s.id}>
                            <Link
                              href={`/services#${s.id}`}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-brand-600"
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-ink">{s.title}</span>
                                <span className="mt-0.5 line-clamp-1 block text-[13px] text-slate-500">{s.summary}</span>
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
            className="hidden rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 md:inline-flex"
          >
            Start a Project
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-ink transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-slate-200 bg-white px-6 pb-10 pt-4 md:hidden"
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
                  className={`border-b border-slate-100 py-4 text-lg font-medium ${active ? "text-brand-700" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-8 flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3.5 text-base font-semibold text-white hover:bg-brand-700"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
