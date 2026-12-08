import type { CSSProperties, ReactNode } from "react";

/**
 * Subtle entrance (handoff §2.4), as a server component.
 *
 * Renders a plain element marked `data-reveal`. The page HTML is fully
 * visible; after hydration, `ViewportEffects` hides only the marked elements
 * that are still below the viewport and fades each one in, once, when it
 * scrolls into view. The fade is a CSS opacity/transform transition, so it
 * runs on the compositor. Without JavaScript, or with reduced motion,
 * content simply stays visible.
 *
 * Prefer one Reveal per section block over one per card.
 */
export function Reveal({
  children,
  delay = 0,
  y,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  /** Starting offset in px (default 16). */
  y?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const style: CSSProperties | undefined =
    delay || y !== undefined
      ? ({
          ...(delay ? { "--reveal-delay": `${delay}s` } : {}),
          ...(y !== undefined ? { "--reveal-y": `${y}px` } : {}),
        } as CSSProperties)
      : undefined;

  // `data-reveal` is client-only state set by ViewportEffects, possibly before
  // this element hydrates; the difference is intentional, so React is told
  // not to report it (it never patches the attribute back).
  return (
    <Comp data-reveal="" suppressHydrationWarning className={className} style={style}>
      {children}
    </Comp>
  );
}
