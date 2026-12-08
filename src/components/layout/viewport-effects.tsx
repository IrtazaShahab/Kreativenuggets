"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One shared IntersectionObserver setup for the whole site (no scroll
 * listeners, no animation library):
 *
 * 1. Entrances — elements marked `data-reveal` (see ui/reveal.tsx) that are
 *    below the viewport after hydration are set to "pending" (hidden by CSS)
 *    and switched to "in" the first time they enter. Elements already on
 *    screen or above it are left visible, so nothing flashes.
 * 2. Motion zones — elements marked `data-motion-zone` get "off" while they
 *    are well outside the viewport, which pauses their decorative CSS
 *    animations (globals.css) so offscreen loops cost nothing.
 *
 * Re-scans after each client-side navigation. Both attributes are
 * client-only state; the elements carrying them set suppressHydrationWarning
 * because this can run before a streamed page segment has hydrated.
 */
export function ViewportEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const zones = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).dataset.motionZone = entry.isIntersecting ? "on" : "off";
        }
      },
      { rootMargin: "120px 0px" },
    );

    const scan = () => {
      if (!reduceMotion) {
        const viewportBottom = window.innerHeight;
        for (const el of document.querySelectorAll<HTMLElement>('[data-reveal=""]')) {
          if (el.getBoundingClientRect().top < viewportBottom) {
            el.dataset.reveal = "in";
          } else {
            el.dataset.reveal = "pending";
            reveal.observe(el);
          }
        }
      }
      for (const el of document.querySelectorAll<HTMLElement>("[data-motion-zone]")) zones.observe(el);
    };

    const frame = requestAnimationFrame(scan);
    return () => {
      cancelAnimationFrame(frame);
      reveal.disconnect();
      zones.disconnect();
      // Never leave content hidden if this effect is torn down.
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal="pending"]')) el.dataset.reveal = "in";
    };
  }, [pathname]);

  return null;
}
