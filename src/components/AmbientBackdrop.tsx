"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { withBasePath } from "@/lib/basePath";

interface AmbientBackdropProps {
  posterPath?: string;
  videoPath?: string;
}

/**
 * Full-bleed luxury obsidian hero backdrop:
 * - Displays Higgsfield-generated luxury obsidian-chrome poster immediately (fast LCP)
 * - Layers a subtle 60fps sweeping electric-violet plasma arc canvas echoing the ORELIX logo slash
 * - Supports drop-in `/hero-video.mp4` automatically via `withBasePath`
 * - Includes an accessible WCAG 2.2.2 Pause/Play motion toggle and respects `prefers-reduced-motion`
 */
export default function AmbientBackdrop({
  posterPath = "/hero-poster.png",
  videoPath = "/hero-video.mp4",
}: AmbientBackdropProps) {
  const prefersReduced = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const resolvedPoster = withBasePath(posterPath);
  const resolvedVideo = withBasePath(videoPath);

  const effectivePaused = Boolean(prefersReduced) || isPaused;

  useEffect(() => {
    if (videoRef.current) {
      if (effectivePaused) {
        videoRef.current.pause();
      } else if (hasVideo) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [effectivePaused, hasVideo]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      violet: boolean;
    }

    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        const count = Math.min(48, Math.max(24, Math.floor(width / 32)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.22,
            vy: -0.08 - Math.random() * 0.2,
            r: 0.8 + Math.random() * 1.5,
            alpha: 0.16 + Math.random() * 0.45,
            violet: Math.random() > 0.45,
          });
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    const drawFrame = (advance: boolean) => {
      if (advance) time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Draw signature ORELIX diagonal plasma light ribbons
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const sweep = Math.sin(time * 0.65) * 34;
      const startX = width * 0.25;
      const startY = height * 0.92 + sweep * 0.4;
      const cpX = width * 0.62;
      const cpY = height * 0.46 - sweep;
      const endX = width * 1.06;
      const endY = height * 0.08 + sweep * 0.5;

      // Christmas edition: a pine-green ribbon trailing beneath the red one
      const pineGrad = ctx.createLinearGradient(startX, startY, endX, endY);
      pineGrad.addColorStop(0, "rgba(21, 128, 61, 0)");
      pineGrad.addColorStop(0.4, "rgba(22, 163, 74, 0.28)");
      pineGrad.addColorStop(0.7, "rgba(74, 222, 128, 0.18)");
      pineGrad.addColorStop(1, "rgba(21, 128, 61, 0)");

      ctx.beginPath();
      ctx.moveTo(startX - 40, startY + 30);
      ctx.quadraticCurveTo(cpX - 20, cpY + 70 + sweep * 0.6, endX, endY + 60);
      ctx.strokeStyle = pineGrad;
      ctx.lineWidth = 22;
      ctx.filter = "blur(16px)";
      ctx.stroke();

      // Soft red-gold volumetric corona
      const glowGrad = ctx.createLinearGradient(startX, startY, endX, endY);
      glowGrad.addColorStop(0, "rgba(22, 163, 74, 0)");
      glowGrad.addColorStop(0.35, "rgba(220, 38, 38, 0.22)");
      glowGrad.addColorStop(0.6, "rgba(252, 211, 77, 0.3)");
      glowGrad.addColorStop(1, "rgba(220, 38, 38, 0)");

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(cpX, cpY, endX, endY);
      ctx.strokeStyle = glowGrad;
      ctx.lineWidth = 28;
      ctx.filter = "blur(18px)";
      ctx.stroke();

      // Razor-sharp core plasma filament matching the ORELIX logo slash
      const coreGrad = ctx.createLinearGradient(startX, startY, endX, endY);
      coreGrad.addColorStop(0, "rgba(220, 38, 38, 0)");
      coreGrad.addColorStop(0.45, "rgba(248, 113, 113, 0.55)");
      coreGrad.addColorStop(0.58, "rgba(255, 255, 255, 0.72)");
      coreGrad.addColorStop(0.75, "rgba(220, 38, 38, 0.35)");
      coreGrad.addColorStop(1, "rgba(220, 38, 38, 0)");

      ctx.filter = "blur(1px)";
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(cpX, cpY, endX, endY);
      ctx.strokeStyle = coreGrad;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.filter = "none";

      // Subtle floating chrome & violet micro-sparks
      for (const p of particles) {
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.violet
          ? `rgba(252, 211, 77, ${p.alpha})`
          : `rgba(244, 244, 250, ${p.alpha * 0.75})`;
        ctx.fill();
      }
      ctx.restore();
    };

    if (effectivePaused) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [effectivePaused]);

  return (
    <div
      data-hero-video-src={resolvedVideo}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Higgsfield-generated obsidian chrome backdrop artwork */}
      <img
        src={resolvedPoster}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover object-center opacity-55 mix-blend-screen hue-rotate-[100deg] saturate-[1.1]"
      />

      {/* Optional basePath-aware hero video layer when /hero-video.mp4 is present */}
      <video
        ref={videoRef}
        src={resolvedVideo}
        poster={resolvedPoster}
        autoPlay={!effectivePaused}
        loop
        muted
        playsInline
        aria-hidden="true"
        onCanPlay={() => setHasVideo(true)}
        onError={() => setHasVideo(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          hasVideo ? "opacity-65" : "opacity-0"
        }`}
      />

      {/* Real-time 60fps electric-violet plasma light ribbon canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-85"
      />

      {/* Precision grid & obsidian readability vignette */}
      <div className="bg-obsidian-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020205] via-[#020205]/82 to-[#020205]/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020205]/70 via-transparent to-[#020205]" />

      {/* Accessible WCAG 2.2.2 Pause / Play control for persistent motion */}
      {!prefersReduced && (
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={
            isPaused ? "Play ambient hero motion" : "Pause ambient hero motion"
          }
          className="pointer-events-auto absolute bottom-6 left-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05050a]/80 px-3 py-1.5 text-[11px] font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          {isPaused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play motion</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause motion</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
