"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getIcon } from "@/lib/icons";
import { withBasePath } from "@/lib/basePath";

export interface PanelItem {
  id: string;
  number: string;
  /** Short label shown vertically while the panel is collapsed */
  label: string;
  title: string;
  /** Leading part of the title painted in the accent gradient */
  highlight?: string;
  eyebrow?: string;
  description: string;
  bullets?: string[];
  chips?: string[];
  metric?: string;
  href: string;
  cta: string;
  icon?: string;
  image?: string;
  accent: string;
}

interface ExpandingPanelsProps {
  items: PanelItem[];
  defaultIndex?: number;
  ariaLabel: string;
  /** Height of the horizontal (desktop) layout */
  size?: "md" | "lg";
  className?: string;
  /**
   * Give each panel `id={item.id}` and open the panel named in the URL hash
   * (e.g. /industries#retail), so in-page and cross-page links land on it.
   */
  deepLink?: boolean;
}

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function splitTitle(title: string, highlight?: string) {
  if (highlight && title.startsWith(highlight)) {
    return { lead: highlight, rest: title.slice(highlight.length) };
  }
  return { lead: "", rest: title };
}

/**
 * Hover-to-expand accordion panels.
 * Desktop (lg+): a horizontal strip; the hovered / focused panel grows to reveal
 * its story while siblings collapse into slim tabs with vertical labels.
 * Mobile & tablet: a vertical stack; tap a panel to open it.
 * Keyboard: Tab / Arrow keys move between panels and open them.
 */
export default function ExpandingPanels({
  items,
  defaultIndex = 0,
  ariaLabel,
  size = "md",
  className = "",
  deepLink = false,
}: ExpandingPanelsProps) {
  const [active, setActive] = useState(defaultIndex);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!deepLink) return;
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const index = items.findIndex((item) => item.id === id);
      if (index >= 0) setActive(index);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [deepLink, items]);

  const grow = items.length >= 6 ? 5.4 : items.length === 5 ? 4.6 : items.length === 3 ? 2.6 : 3.4;
  const heightClass = size === "lg" ? "lg:h-[620px]" : "lg:h-[560px]";

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % items.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      triggerRefs.current[next]?.focus();
    }
  }

  return (
    <div
      role="list"
      aria-label={ariaLabel}
      className={`flex flex-col gap-3 lg:flex-row lg:gap-2.5 ${heightClass} ${className}`}
    >
      {items.map((item, index) => {
        const open = index === active;
        const Icon = getIcon(item.icon);
        const { lead, rest } = splitTitle(item.title, item.highlight);
        const bodyId = `panel-body-${item.id}`;

        return (
          <div
            role="listitem"
            key={item.id}
            id={deepLink ? item.id : undefined}
            data-state={open ? "open" : "closed"}
            onMouseEnter={() => setActive(index)}
            style={{
              flexGrow: open ? grow : 1,
              ["--accent" as string]: item.accent,
            }}
            className={`group/panel relative isolate min-h-[84px] scroll-mt-32 overflow-hidden rounded-[26px] border bg-[#05050a] transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} lg:min-h-0 lg:min-w-0 lg:basis-0 ${
              open
                ? "border-white/15 shadow-[0_30px_80px_-30px_var(--accent)]"
                : "border-white/[0.07] hover:border-white/15"
            }`}
          >
            {/* ── Background layers ── */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: `linear-gradient(180deg, color-mix(in srgb, ${item.accent} 22%, transparent) 0%, rgba(7,7,13,0.6) 45%, #040409 100%)`,
              }}
            />
            {item.image && (
              <img
                src={withBasePath(item.image)}
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover transition-[opacity,transform] duration-1000 ${EASE} ${
                  open ? "scale-100 opacity-60" : "scale-110 opacity-20 grayscale"
                }`}
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-64 w-[140%] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-700 ${
                open ? "opacity-70" : "opacity-25"
              }`}
              style={{ background: `radial-gradient(closest-side, ${item.accent}, transparent)` }}
            />
            {item.image && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#030307] via-[#030307]/70 to-[#030307]/20"
              />
            )}
            {/* Accent hairline on the active panel */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-6 top-0 h-px transition-opacity duration-500 ${
                open ? "opacity-100" : "opacity-0"
              }`}
              style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, #fff, ${item.accent}, transparent)` }}
            />

            {/* Large line-art icon watermark */}
            {!item.image && (
              <Icon
                aria-hidden="true"
                strokeWidth={0.75}
                className={`pointer-events-none absolute text-white transition-all duration-700 ${EASE} ${
                  open
                    ? "right-4 top-20 h-28 w-28 opacity-[0.1] lg:opacity-[0.14] lg:right-10 lg:top-10 lg:h-52 lg:w-52"
                    : "right-5 top-5 h-12 w-12 opacity-0 lg:opacity-[0.12] lg:left-1/2 lg:right-auto lg:top-[34%] lg:h-20 lg:w-20 lg:-translate-x-1/2"
                }`}
              />
            )}

            {/* ── Trigger: whole panel is the hit area while collapsed ── */}
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-300 ${
                open ? "pointer-events-none" : ""
              }`}
            >
              <span className="sr-only">
                {item.number} — {item.title}
              </span>
            </button>

            {/* ── Mobile / tablet header row ── */}
            <div className="relative flex items-center gap-4 px-5 py-5 lg:hidden">
              <span className="font-display text-outline text-3xl font-bold leading-none">
                {item.number}
              </span>
              <span className="font-display flex-1 text-base font-semibold text-white">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-transform duration-500 ${
                  open ? "rotate-45 bg-white/10" : ""
                }`}
              >
                <span className="relative block h-3 w-3">
                  <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current" />
                </span>
              </span>
            </div>

            {/* ── Desktop collapsed: rotated outline number + vertical label ── */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 hidden flex-col items-center justify-between py-8 transition-opacity duration-300 lg:flex ${
                open ? "opacity-0" : "opacity-100 delay-200"
              }`}
            >
              <span className="font-display text-outline rotate-90 text-[2.6rem] font-bold leading-none">
                {item.number}
              </span>
              <span className="text-vertical font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-200">
                {item.label}
              </span>
            </div>

            {/* ── Desktop open: big number top-left ── */}
            <span
              aria-hidden="true"
              className={`font-display text-outline pointer-events-none absolute left-10 top-8 hidden text-6xl font-bold leading-none transition-[opacity,transform] duration-500 lg:block ${
                open ? "translate-y-0 opacity-100 delay-200" : "-translate-y-3 opacity-0"
              }`}
            >
              {item.number}
            </span>

            {/* ── Body: grid-rows trick on mobile, pinned panel on desktop ── */}
            <div
              id={bodyId}
              className={`grid transition-[grid-template-rows] duration-500 ${EASE} lg:absolute lg:inset-0 lg:grid-rows-[1fr] ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`relative z-20 flex flex-col px-5 pb-6 transition-[opacity,transform,visibility] duration-500 lg:h-full lg:w-[30rem] lg:justify-end lg:px-10 lg:pb-10 xl:w-[34rem] ${
                    open
                      ? "visible translate-y-0 opacity-100 lg:delay-300"
                      : "invisible translate-y-4 opacity-0"
                  }`}
                >
                  {(item.eyebrow || item.metric) && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {item.eyebrow && (
                        <span className="font-extended text-[9px] tracking-[0.26em] text-zinc-300">
                          {item.eyebrow}
                        </span>
                      )}
                      {item.metric && (
                        <span
                          className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white"
                          style={{
                            borderColor: `color-mix(in srgb, ${item.accent} 60%, transparent)`,
                            background: `color-mix(in srgb, ${item.accent} 22%, transparent)`,
                          }}
                        >
                          {item.metric}
                        </span>
                      )}
                    </div>
                  )}

                  <h3 className="font-display mt-3 hidden text-3xl font-bold leading-tight tracking-tight text-white lg:block xl:text-[2.1rem]">
                    {lead && <span className="text-violet-gradient">{lead}</span>}
                    {rest}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300 lg:text-[15px]">
                    {item.description}
                  </p>

                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2 text-[13px] text-zinc-300">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span
                            className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                            style={{ background: `color-mix(in srgb, ${item.accent} 35%, transparent)` }}
                          >
                            <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.chips && item.chips.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.chips.map((c) => (
                        <span
                          key={c}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10.5px] text-zinc-300 backdrop-blur-sm"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    className="group/cta mt-6 inline-flex w-fit items-center gap-3 rounded-full text-sm font-semibold text-violet-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                  >
                    <span>{item.cta}</span>
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-[0_0_24px_-4px_var(--accent)] transition-transform duration-300 group-hover/cta:rotate-45"
                      style={{ background: item.accent }}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
