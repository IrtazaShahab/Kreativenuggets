"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import type { Tool, ToolCategory, ToolCategoryId } from "@/types/content";
import { cn } from "@/lib/utils";

type Filter = "all" | ToolCategoryId;

/** Loop speed: seconds per tile (≈30px/s), so every category glides at the same pace. */
const SECONDS_PER_TILE = 5;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Tool logo strip with category filter buttons.
 *
 * - Category buttons are ordinary toggle buttons (aria-pressed); "All tools"
 *   is the default.
 * - When the selected tiles are wider than the content area they glide slowly
 *   left → right in a seamless CSS transform loop (the list is rendered
 *   twice; the copy is aria-hidden and inert, and contains nothing
 *   focusable). When they fit, they are centred and still.
 * - The loop pauses on hover, on keyboard focus inside the strip, when it is
 *   offscreen, and via the visible Pause/Play button.
 * - With reduced motion the tiles form a static, wrapping list.
 * - Vertical touch scrolling passes through (touch-action: pan-y); the strip
 *   is clipped, so it never widens the page.
 */
export function ToolMarquee({
  tools,
  categories,
  className,
}: {
  tools: Tool[];
  categories: ToolCategory[];
  className?: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [userPaused, setUserPaused] = useState(false);
  // The server render assumes the full list overflows (it does up to ~2,500px wide).
  const [overflowing, setOverflowing] = useState(true);
  const [inView, setInView] = useState(true);
  const [failedLogos, setFailedLogos] = useState<ReadonlySet<string>>(() => new Set());
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const visible = filter === "all" ? tools : tools.filter((t) => t.category === filter);
  const animate = overflowing && !reducedMotion;
  const running = animate && inView && !userPaused;
  const activeLabel = filter === "all" ? "All tools" : categories.find((c) => c.id === filter)?.label;

  // Does the selected set fit inside the content column? Computed from tile
  // and gap sizes, so wrapping or the loop's own layout can't skew it.
  useLayoutEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list) return;
    const measure = () => {
      const tile = list.firstElementChild as HTMLElement | null;
      if (!tile) return;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const content = visible.length * tile.offsetWidth + (visible.length - 1) * gap;
      const styles = getComputedStyle(container);
      const available = container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      setOverflowing(content > available + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [filter, visible.length]);

  // Stop the loop while the strip is offscreen.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px 0px",
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const onLogoError = (name: string) =>
    setFailedLogos((prev) => (prev.has(name) ? prev : new Set(prev).add(name)));

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All tools", count: tools.length },
    ...categories.map((c) => ({ id: c.id, label: c.label, count: tools.filter((t) => t.category === c.id).length })),
  ];

  return (
    <div className={cn("group/strip", className)}>
      <div ref={containerRef} className="container-page">
        <div role="group" aria-label="Filter tools by category" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                  active
                    ? "border-gold bg-gold text-teal"
                    : "border-white/15 bg-white/[0.04] text-white/80 hover:border-white/40 hover:text-white",
                )}
              >
                {f.label}
                <span
                  aria-hidden
                  className={cn(
                    "rounded-full px-1.5 text-[0.6875rem] font-semibold tabular-nums",
                    active ? "bg-teal/10 text-teal" : "bg-white/10 text-white/70",
                  )}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "tool" : "tools"}
        {filter === "all" ? "" : ` in ${activeLabel}`}.
      </p>

      <div
        ref={viewportRef}
        className="group/viewport relative mt-8 overflow-hidden py-1 [contain:paint] [touch-action:pan-y]"
      >
        {animate && (
          <>
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-teal-900 to-transparent sm:w-24 motion-reduce:hidden" />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-teal-900 to-transparent sm:w-24 motion-reduce:hidden" />
          </>
        )}

        <div
          key={filter}
          className={cn(
            "flex",
            animate
              ? cn(
                  "w-max animate-marquee-right will-change-transform",
                  !running && "[animation-play-state:paused]",
                  "group-hover/viewport:[animation-play-state:paused] group-has-[:focus-visible]/strip:[animation-play-state:paused]",
                  "motion-reduce:w-auto motion-reduce:animate-none",
                )
              : "container-page justify-center",
          )}
          style={animate ? ({ "--marquee-duration": `${visible.length * SECONDS_PER_TILE}s` } as CSSProperties) : undefined}
        >
          <ul
            ref={listRef}
            aria-label={`${activeLabel}: ${visible.length} ${visible.length === 1 ? "tool" : "tools"}`}
            className={cn(
              "flex gap-4",
              animate
                ? "shrink-0 pr-4 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
                : "w-full flex-wrap justify-center",
            )}
          >
            {visible.map((tool) => (
              <ToolTile key={tool.name} tool={tool} failed={failedLogos.has(tool.name)} onError={onLogoError} />
            ))}
          </ul>
          {animate && (
            // Second copy for the seamless loop: hidden from assistive tech and inert.
            <ul aria-hidden inert className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden">
              {visible.map((tool) => (
                <ToolTile key={tool.name} tool={tool} failed={failedLogos.has(tool.name)} onError={onLogoError} />
              ))}
            </ul>
          )}
        </div>
      </div>

      {animate && (
        <div className="container-page mt-5 flex justify-end motion-reduce:hidden">
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
          >
            {userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            {userPaused ? "Play" : "Pause"}
            <span className="sr-only"> tool logo animation</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ToolTile({ tool, failed, onError }: { tool: Tool; failed: boolean; onError: (name: string) => void }) {
  const logo = failed ? null : tool.logo;
  return (
    <li className="w-32 shrink-0 sm:w-36">
      <div className="flex h-20 items-center justify-center rounded-xl bg-white px-4 shadow-[0_14px_28px_-20px_rgb(0_0_0/0.7)] sm:h-24">
        {logo ? (
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt=""
            unoptimized
            className="h-10 w-auto max-w-[5.5rem] object-contain sm:h-12"
            onError={() => onError(tool.name)}
          />
        ) : (
          // Text fallback when no logo file is available.
          <span aria-hidden className="font-display text-2xl font-bold tracking-tight text-teal">
            {initials(tool.name)}
          </span>
        )}
      </div>
      <p className="mt-2.5 text-center text-[0.8125rem] leading-snug font-medium text-white/80 sm:text-sm">{tool.name}</p>
    </li>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
