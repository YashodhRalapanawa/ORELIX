"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BellOff, BellRing } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import SantaSleigh from "@/components/SantaSleigh";
import {
  isAudioReady,
  playJingleBells,
  playJingleIntro,
  playSleighBells,
  setMuted,
  setPan,
  unlockAudio,
} from "@/lib/jingle";

const SOUND_KEY = "orelix-xmas-sound";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  max: number;
  star: boolean;
  hue: "gold" | "white" | "red";
}

interface Pass {
  dir: 1 | -1;
  start: number;
  duration: number;
  baseY: number;
  climb: number;
  amp: number;
  waves: number;
  index: number;
}

const SPARK_COLORS = {
  gold: "253, 214, 99",
  white: "255, 255, 255",
  red: "248, 113, 113",
};

/**
 * Christmas edition: Santa's sleigh flies across the screen every so often,
 * leaving a trail of gold sparkles, while the "Jingle Bells" chorus and
 * sleigh bells play and pan left↔right with him.
 *
 * - Browsers allow sound only after the visitor interacts with the page, so
 *   the song starts on the first click / key / tap (a greeting), then plays
 *   on every flight. The bell button mutes it (remembered in localStorage).
 * - Nothing moves or plays for visitors who prefer reduced motion.
 * - Click-through: the sleigh never blocks the page underneath.
 */
export default function ChristmasSky() {
  const prefersReduced = useReducedMotion();
  const [soundOn, setSoundOn] = useState(true);
  const [flying, setFlying] = useState(false);
  const soundRef = useRef(true);
  /** performance.now() until which a song is already playing (no overlaps) */
  const busyUntil = useRef(0);
  const greeted = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sleighRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  // restore the visitor's sound preference
  useEffect(() => {
    try {
      if (localStorage.getItem(SOUND_KEY) === "off") {
        setSoundOn(false);
        soundRef.current = false;
      }
    } catch {
      /* storage blocked: keep the default */
    }
  }, []);

  // unlock audio on the first interaction (browser autoplay rules)
  useEffect(() => {
    if (prefersReduced) return;
    const unlock = async () => {
      if (!soundRef.current || greeted.current) return;
      const ok = await unlockAudio();
      if (!ok || greeted.current || !soundRef.current) return;
      greeted.current = true;
      // the visitor just interacted: greet them with Jingle Bells right away,
      // unless Santa is already mid-song
      if (performance.now() < busyUntil.current) return;
      setPan(0);
      const secs = playJingleIntro();
      playSleighBells(secs, 0.19, 0.7);
      busyUntil.current = performance.now() + secs * 1000;
    };
    const opts = { passive: true } as const;
    const events = ["pointerdown", "keydown", "touchend", "click"] as const;
    events.forEach((e) => window.addEventListener(e, unlock, opts));
    return () => events.forEach((e) => window.removeEventListener(e, unlock));
  }, [prefersReduced]);

  const toggleSound = useCallback(() => {
    const next = !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    try {
      localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (next) {
      setMuted(false);
      // play the song so the visitor hears what they switched on
      void unlockAudio().then((ok) => {
        if (!ok || !soundRef.current) return;
        greeted.current = true;
        if (performance.now() < busyUntil.current) return;
        setPan(0);
        const secs = playJingleIntro();
        playSleighBells(secs, 0.19, 0.7);
        busyUntil.current = performance.now() + secs * 1000;
      });
    } else {
      setMuted(true);
    }
  }, []);

  // flight + sparkle trail loop
  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    const sleigh = sleighRef.current;
    const flip = flipRef.current;
    if (!canvas || !sleigh || !flip) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = 0;
    let vh = 0;
    let rafId = 0;
    let sparks: Spark[] = [];
    let pass: Pass | null = null;
    let passCount = 0;
    let last = performance.now();
    // first flight once the intro overlay has gone
    const introSeen = document.documentElement.classList.contains("intro-seen");
    let nextAt = last + (introSeen ? 2500 : 4200);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const hide = () => {
      sleigh.style.transform = "translate3d(-200vw, 0, 0)";
    };

    const startPass = (now: number) => {
      const dir: 1 | -1 = passCount % 2 === 0 ? 1 : -1;
      pass = {
        dir,
        start: now,
        // roughly constant speed whatever the screen width
        // slow enough for the whole "Jingle Bells" chorus to play during the flight
        duration: Math.min(16000, Math.max(12500, vw * 6.2)),
        baseY: vh * (0.1 + Math.random() * 0.32),
        climb: (Math.random() - 0.5) * vh * 0.16,
        amp: 14 + Math.random() * 22,
        waves: 1.2 + Math.random() * 1.3,
        index: passCount,
      };
      passCount += 1;
      flip.style.transform = dir === 1 ? "none" : "scaleX(-1)";
      setFlying(true);

      // Jingle Bells (full chorus, 64 beats) with sleigh bells on every flight,
      // timed to fit the flight; skipped if the greeting is still playing
      if (soundRef.current && isAudioReady() && now >= busyUntil.current) {
        const secs = pass.duration / 1000;
        const beat = Math.min(0.2, Math.max(0.15, (secs * 0.94) / 64));
        const songSecs = playJingleBells(beat);
        playSleighBells(songSecs, beat, 0.75);
        busyUntil.current = now + songSecs * 1000;
      }
    };

    const position = (p: Pass, t: number, w: number) => {
      // enters fully off-screen on one side, leaves fully off the other
      const travel = vw + w;
      const x = p.dir === 1 ? -w + t * travel : vw - t * travel;
      const y = p.baseY + p.climb * (t - 0.5) + Math.sin(t * Math.PI * 2 * p.waves) * p.amp;
      return { x, y };
    };

    const spawn = (x: number, y: number, dir: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        sparks.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 8,
          vx: -dir * (0.2 + Math.random() * 0.6),
          vy: 0.15 + Math.random() * 0.5,
          size: 0.8 + Math.random() * 2.4,
          life: 0,
          max: 50 + Math.random() * 60,
          star: Math.random() < 0.35,
          hue: r < 0.62 ? "gold" : r < 0.9 ? "white" : "red",
        });
      }
    };

    const drawStar = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - s * 2.4);
      ctx.quadraticCurveTo(x, y, x + s * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y + s * 2.4);
      ctx.quadraticCurveTo(x, y, x - s * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y - s * 2.4);
      ctx.fill();
    };

    const frame = (now: number) => {
      // returning to a hidden tab: shift the clock instead of skipping ahead
      const gap = now - last;
      if (gap > 250) {
        if (pass) pass.start += gap;
        nextAt += gap;
      }
      last = now;

      if (!pass && now >= nextAt) startPass(now);

      if (pass) {
        const w = sleigh.offsetWidth;
        const h = sleigh.offsetHeight;
        const t = (now - pass.start) / pass.duration;
        if (t >= 1) {
          pass = null;
          hide();
          setFlying(false);
          nextAt = now + 9000 + Math.random() * 9000;
        } else {
          const { x, y } = position(pass, t, w);
          const ahead = position(pass, Math.min(1, t + 0.004), w);
          // nose follows the flight path (works for both directions)
          const dx = ahead.x - x || 0.001;
          const tilt = Math.max(-14, Math.min(14, (Math.atan((ahead.y - y) / dx) * 180) / Math.PI));
          sleigh.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;

          // sparkle trail from the back of the sleigh
          const rearX = pass.dir === 1 ? x + w * 0.06 : x + w * 0.94;
          spawn(rearX, y + h * 0.8, pass.dir, 2);
          if (Math.random() < 0.4) spawn(rearX, y + h * 0.55, pass.dir, 1);

          setPan((((x + w / 2) / vw) * 2 - 1) * 0.6);
        }
      }

      ctx.clearRect(0, 0, vw, vh);
      if (sparks.length) {
        const next: Spark[] = [];
        for (const s of sparks) {
          s.life += 1;
          if (s.life > s.max) continue;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.985;
          const fade = 1 - s.life / s.max;
          const twinkle = 0.65 + 0.35 * Math.sin(s.life * 0.45 + s.x);
          ctx.fillStyle = `rgba(${SPARK_COLORS[s.hue]}, ${fade * twinkle})`;
          if (s.star) {
            drawStar(s.x, s.y, s.size * fade + 0.4);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * (0.4 + fade * 0.6), 0, Math.PI * 2);
            ctx.fill();
          }
          next.push(s);
        }
        sparks = next;
      }

      rafId = requestAnimationFrame(frame);
    };

    resize();
    hide();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[66] h-full w-full"
      />
      <div
        ref={sleighRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[66] will-change-transform"
        style={{ transform: "translate3d(-200vw, 0, 0)" }}
      >
        <div ref={flipRef}>
          <SantaSleigh className="h-auto w-[clamp(190px,24vw,330px)] drop-shadow-[0_0_14px_rgba(251,191,36,0.35)]" />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? "Turn off jingle bells sound" : "Turn on jingle bells sound"}
        title={soundOn ? "Jingle bells: on" : "Jingle bells: off"}
        className="liquid-glass group fixed bottom-[5.5rem] right-[1.6rem] z-40 flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 sm:bottom-[6.6rem] sm:right-[2.1rem]"
      >
        {soundOn ? (
          <BellRing className={`h-5 w-5 text-fuchsia-300 ${flying ? "xmas-bell-ring" : ""}`} aria-hidden="true" />
        ) : (
          <BellOff className="h-5 w-5 text-zinc-400" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
