"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const DURATION_MS = 1800;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Counts a display value such as "$5M+" or "1,200%+" up from zero the first
 * time it scrolls into view.
 *
 * - The server HTML contains the final value, so it shows without JavaScript.
 * - Skipped entirely under prefers-reduced-motion.
 * - Width is reserved by an invisible copy of the final value (no layout
 *   shift while digits change); screen readers get only the final value.
 * - Updates the text node directly, so no React re-renders per frame.
 */
export function CountUp({ value, delay = 0, className }: { value: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = /^(\D*)([\d,]+(?:\.\d+)?)(.*)$/.exec(value);
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    const grouped = digits.includes(",");
    const format = (n: number) => `${prefix}${grouped ? Math.round(n).toLocaleString("en-US") : Math.round(n)}${suffix}`;

    let frame = 0;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // once per page visit
        el.textContent = format(0);
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / DURATION_MS);
            el.textContent = t < 1 ? format(target * easeOutExpo(t)) : value;
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        }, delay * 1000);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, delay]);

  return (
    <span className={cn("grid", className)}>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span ref={ref} aria-hidden className="col-start-1 row-start-1">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
