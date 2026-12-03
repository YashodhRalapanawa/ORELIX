"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import ServicesMegaMenu from "@/components/ServicesMegaMenu";
import { COMPANY, NAV_ITEMS } from "@/lib/company";

function isRouteActive(pathname: string, href: string): boolean {
  const clean = (p: string) => (p !== "/" ? p.replace(/\/+$/, "") : "/");
  return clean(pathname) === clean(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change & on Escape
  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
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

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleCloseMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-violet-600 via-indigo-400 to-fuchsia-400"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-[background-color,box-shadow,border-color] duration-500 ${
            scrolled || megaOpen
              ? "liquid-glass bg-[#06060c]/70"
              : "border border-white/[0.06] bg-white/[0.02] backdrop-blur-md"
          }`}
        >
          <BrandLogo size="sm" />

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const isServices = item.href === "/services";
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={isServices ? openMega : undefined}
                  onMouseLeave={isServices ? scheduleCloseMega : undefined}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                        active ? "text-white" : "text-zinc-400 hover:text-white"
                      } ${isServices ? "pr-1.5" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="orelix-nav-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                    {isServices && (
                      <button
                        type="button"
                        aria-label="Show services menu"
                        aria-expanded={megaOpen}
                        aria-controls="services-mega-menu"
                        onClick={() => setMegaOpen((v) => !v)}
                        className="mr-1 rounded-full p-1 text-zinc-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="btn-plasma-sheen group hidden items-center gap-2 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-[#07070d] transition-[transform,box-shadow] duration-200 hover:shadow-[0_0_32px_rgba(167,139,250,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 md:inline-flex"
            >
              <span>Start a Project</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-100 transition-colors hover:border-violet-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          {/* Services mega menu */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                id="services-mega-menu"
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
                className="absolute left-1/2 top-[calc(100%+12px)] hidden w-[min(1120px,calc(100vw-2.5rem))] -translate-x-1/2 md:block"
              >
                <ServicesMegaMenu onNavigate={() => setMegaOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#030307]/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-violet-600/30 blur-[100px]" />
            <nav aria-label="Mobile navigation" className="relative flex flex-col">
              {NAV_ITEMS.map((item, i) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between border-b border-white/[0.08] py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                        <span className={`font-display text-3xl font-bold ${active ? "text-violet-gradient" : "text-white"}`}>
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:rotate-45 group-hover:text-white" aria-hidden="true" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <div className="relative mt-10 grid gap-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#07070d]"
              >
                Start a Project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-4 text-sm font-semibold text-emerald-200"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp {COMPANY.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
