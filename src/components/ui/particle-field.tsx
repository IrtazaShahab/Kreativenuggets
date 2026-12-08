"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; gold: boolean };

/** Line opacity is quantised into this many buckets so each frame needs only a few stroke() calls. */
const ALPHA_BUCKETS = 6;
/** The loop draws at most this often (ms); particle speed is scaled to match. */
const FRAME_MS = 1000 / 30;

/**
 * Decorative drifting particles joined by faint connecting lines (hero background).
 *
 * Lightweight by design: plain canvas, no dependencies, at most ~60 particles,
 * device-pixel-ratio capped at 2, lines batched by opacity, at most 30 fps.
 * The loop runs only on wide screens (≥1024px), starts once the browser is
 * idle after load, and pauses when the canvas is off-screen or the tab is
 * hidden. Phones, tablets and prefers-reduced-motion get a single static frame.
 */
export function ParticleField({ className, density = 0.000055 }: { className?: string; density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1024px)");
    const LINK = 140;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let last = 0;
    let inView = true;
    let ready = false;

    const lineBuckets: { white: number[]; gold: number[] }[] = Array.from({ length: ALPHA_BUCKETS }, () => ({
      white: [],
      gold: [],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const b of lineBuckets) {
        b.white.length = 0;
        b.gold.length = 0;
      }
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= LINK * LINK) continue;
          const strength = 1 - Math.sqrt(d2) / LINK;
          const bucket = lineBuckets[Math.min(ALPHA_BUCKETS - 1, Math.floor(strength * ALPHA_BUCKETS))];
          (a.gold && b.gold ? bucket.gold : bucket.white).push(a.x, a.y, b.x, b.y);
        }
      }
      ctx.lineWidth = 1;
      lineBuckets.forEach((b, k) => {
        const strength = (k + 0.5) / ALPHA_BUCKETS;
        for (const [coords, style] of [
          [b.white, `rgba(255,255,255,${strength * 0.12})`],
          [b.gold, `rgba(244,197,66,${strength * 0.35})`],
        ] as const) {
          if (!coords.length) continue;
          ctx.strokeStyle = style;
          ctx.beginPath();
          for (let i = 0; i < coords.length; i += 4) {
            ctx.moveTo(coords[i], coords[i + 1]);
            ctx.lineTo(coords[i + 2], coords[i + 3]);
          }
          ctx.stroke();
        }
      });
      for (const gold of [false, true]) {
        ctx.fillStyle = gold ? "rgba(244,197,66,0.75)" : "rgba(255,255,255,0.35)";
        ctx.beginPath();
        for (const p of particles) {
          if (p.gold !== gold) continue;
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(60, Math.max(16, width * height * density)));
      // Speeds are per 30 fps frame (the original 60 fps speed × 2).
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.3 + 0.6,
        gold: Math.random() < 0.14,
      }));
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }
      draw();
    };

    const start = () => {
      if (!ready || reduceMotion || !wide.matches || frame || !inView || document.hidden) return;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    intersection.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const onWideChange = () => (wide.matches ? start() : stop());
    wide.addEventListener("change", onWideChange);

    // Begin the loop only once the page has settled, keeping hydration fast.
    const begin = () => {
      ready = true;
      start();
    };
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(begin, { timeout: 2500 }) : window.setTimeout(begin, 1200);

    return () => {
      stop();
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      wide.removeEventListener("change", onWideChange);
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
