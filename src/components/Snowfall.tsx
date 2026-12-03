"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Christmas edition: soft snow drifting over the whole site.
 *
 * - Fixed, click-through canvas, so it never blocks the page.
 * - Renders nothing for visitors who ask for reduced motion.
 * - Stops drawing while the tab is hidden to save battery.
 */
export default function Snowfall() {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    interface Flake {
      x: number;
      y: number;
      r: number;
      speed: number;
      drift: number;
      phase: number;
      alpha: number;
      /** six-armed crystal instead of a soft dot */
      crystal: boolean;
      angle: number;
      spin: number;
    }

    let width = 0;
    let height = 0;
    let rafId = 0;
    let flakes: Flake[] = [];

    const makeFlake = (anywhere: boolean): Flake => {
      const crystal = Math.random() < 0.3;
      const r = crystal ? 3 + Math.random() * 4.5 : 0.6 + Math.random() * 2.2;
      return {
        crystal,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.02,
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10,
        r,
        speed: crystal ? 0.35 + Math.random() * 0.45 : 0.25 + r * 0.22,
        drift: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.5,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(110, Math.max(35, width / 14)));
      if (flakes.length < target) {
        for (let i = flakes.length; i < target; i++) flakes.push(makeFlake(true));
      } else {
        flakes = flakes.slice(0, target);
      }
    };

    const drawCrystal = (f: Flake) => {
      const arm = f.r;
      const branch = arm * 0.38;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.strokeStyle = `rgba(224, 236, 255, ${f.alpha})`;
      ctx.lineWidth = Math.max(0.8, arm / 6);
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(200, 225, 255, 0.7)";
      ctx.shadowBlur = 4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -arm);
        // two little branches per arm
        ctx.moveTo(0, -arm * 0.58);
        ctx.lineTo(-branch, -arm * 0.58 - branch);
        ctx.moveTo(0, -arm * 0.58);
        ctx.lineTo(branch, -arm * 0.58 - branch);
        ctx.rotate(Math.PI / 3);
      }
      ctx.stroke();
      ctx.restore();
    };

    let t = 0;
    const frame = () => {
      t += 0.01;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed;
        f.x += Math.sin(t * f.drift + f.phase) * 0.35;
        if (f.y > height + 10) Object.assign(f, makeFlake(false));
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        if (f.crystal) {
          f.angle += f.spin;
          drawCrystal(f);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
          ctx.shadowBlur = f.r * 2.5;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(rafId);
      if (!document.hidden) rafId = requestAnimationFrame(frame);
    };

    resize();
    rafId = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] h-full w-full opacity-80"
    />
  );
}
