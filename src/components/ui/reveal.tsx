"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Subtle entrance animation (handoff §2.4).
 *
 * The server can't know the visitor's motion preference, so this always renders
 * the same element (branching on useReducedMotion caused a hydration mismatch
 * that left content stuck at opacity 0). Reduced motion is handled by
 * MotionConfig reducedMotion="user" (no movement) plus the [data-reveal] rule in
 * globals.css, which shows the content immediately.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? m.li : m.div;

  return (
    <Comp
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}
