"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  speed: number;
  phase: number;
}

interface StarFieldProps {
  className?: string;
  /** How much of the height (from the top) holds stars; the bright horizon below stays clear. */
  reach?: number;
  /** Shooting stars streak across now and then. */
  shootingStars?: boolean;
}

/**
 * Twinkling stars drawn on a canvas: dense high up, thinning towards the warm
 * horizon, with an occasional shooting star. Visitors who ask for less motion
 * get the same sky, standing still. Drawing pauses while it's off screen.
 */
export default function StarField({ className = "", reach = 0.78, shootingStars = true }: StarFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 2600);
      stars = Array.from({ length: count }, () => {
        const y = Math.pow(Math.random(), 1.8) * h * reach;
        const big = Math.random() < 0.08;
        return {
          x: Math.random() * w,
          y,
          r: big ? Math.random() * 1.3 + 1 : Math.random() * 0.9 + 0.25,
          a: (1 - y / (h * reach)) * 0.9 + 0.1,
          speed: Math.random() * 2 + 0.6,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const drawStar = (s: Star, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r > 1.1) {
        // a small four-point sparkle on the brightest stars
        ctx.globalAlpha = alpha * 0.35;
        ctx.fillRect(s.x - s.r * 3, s.y - 0.4, s.r * 6, 0.8);
        ctx.fillRect(s.x - 0.4, s.y - s.r * 3, 0.8, s.r * 6);
      }
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const s of stars) drawStar(s, still ? s.a : s.a * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase)));

      if (!still && shootingStars) {
        if (!shoot && Math.random() < 0.004) {
          shoot = {
            x: Math.random() * w * 0.6 + w * 0.1,
            y: Math.random() * h * 0.25,
            vx: 7 + Math.random() * 4,
            vy: 2.5 + Math.random() * 2,
            life: 0,
          };
        }
        if (shoot) {
          shoot.life += 1;
          shoot.x += shoot.vx;
          shoot.y += shoot.vy;
          const tailX = shoot.x - shoot.vx * 14;
          const tailY = shoot.y - shoot.vy * 14;
          const fade = Math.max(0, 1 - shoot.life / 55);
          const g = ctx.createLinearGradient(shoot.x, shoot.y, tailX, tailY);
          g.addColorStop(0, `rgba(255,255,255,${fade})`);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shoot.x, shoot.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          if (shoot.life > 55) shoot = null;
        }
      }
    };

    const loop = (ms: number) => {
      draw(ms);
      if (visible) frame = requestAnimationFrame(loop);
    };

    build();
    if (still) draw(0);
    else frame = requestAnimationFrame(loop);

    const onResize = () => {
      build();
      if (still) draw(0);
    };
    window.addEventListener("resize", onResize);

    // Stop drawing while the sky is scrolled out of view
    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (!still && visible && !wasVisible) frame = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [reach, shootingStars]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
