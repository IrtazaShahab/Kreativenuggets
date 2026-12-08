import { home } from "@/data/home";
import { cn } from "@/lib/utils";

const FILL = [22, 40, 58, 78, 100];

/**
 * Custom hero illustration: Strategy → Acquisition → Conversion → Automation → Revenue
 * (handoff §4, Section 1). Purely illustrative — bars are relative and carry
 * no data or performance claims.
 *
 * Every loop animates transform or opacity only (compositor-friendly); the
 * panel float runs on desktop. The parent hero column is a motion zone, so
 * the loops pause once the hero scrolls away.
 */
export function GrowthSystemVisual() {
  const stages = home.hero.stages;

  return (
    <figure className="relative mx-auto w-full max-w-[34rem] animate-fade-up [animation-delay:150ms]">
      <div aria-hidden className="absolute -inset-16 animate-breathe rounded-full bg-[radial-gradient(closest-side,rgb(244_197_66/0.12),transparent)]" />

      <div className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-teal-900/75 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] lg:animate-float">
        {/* Panel header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="grid grid-cols-2 gap-0.5">
              <span className="size-1.5 rounded-[2px] bg-gold" />
              <span className="size-1.5 rounded-[2px] bg-white/40" />
              <span className="size-1.5 rounded-[2px] bg-white/40" />
              <span className="size-1.5 rounded-[2px] bg-white/40" />
            </span>
            <span className="font-display text-sm font-semibold text-white">Growth System</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.6875rem] font-medium text-white/60">
            <span aria-hidden className="relative flex size-1.5">
              <span className="motion-decorative absolute inline-flex size-full animate-ping rounded-full bg-gold/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-gold" />
            </span>
            Human-led · AI-powered
          </span>
        </div>

        {/* Stages */}
        <div className="relative px-5 py-5 sm:px-6 sm:py-6">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

          {/* Connector line between stage nodes */}
          <div
            aria-hidden
            className="absolute top-[2.9rem] bottom-[2.9rem] left-[calc(1.25rem+1.125rem-1px)] w-0.5 overflow-hidden rounded-full bg-white/10 sm:left-[calc(1.5rem+1.25rem-1px)]"
          >
            <div className="motion-decorative absolute inset-x-0 -top-7 bottom-0 animate-flow-y bg-[linear-gradient(to_bottom,transparent_0,transparent_18px,var(--color-gold)_18px,var(--color-gold)_28px)] bg-[length:2px_28px] opacity-80" />
          </div>

          <ol className="relative space-y-2.5">
            {stages.map((stage, i) => {
              const last = i === stages.length - 1;
              const Icon = stage.icon;
              return (
                <li
                  key={stage.label}
                  className={cn(
                    "relative grid grid-cols-[auto_1fr_auto] items-center gap-3.5 rounded-xl px-0 py-2 sm:gap-4",
                    last && "-mx-2 border border-gold/30 bg-gold/[0.08] px-2 py-2.5",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 inline-flex size-9 items-center justify-center rounded-full border sm:size-10",
                      last ? "border-gold bg-gold text-teal" : "border-white/15 bg-teal-800 text-white/85",
                    )}
                  >
                    {last ? (
                      <span aria-hidden className="motion-decorative absolute inset-0 animate-pulse-ring rounded-full border border-gold" />
                    ) : (
                      // Signal passes through the stages in order, then rests.
                      <span
                        aria-hidden
                        className="absolute -inset-px animate-signal-ring rounded-full border border-gold/90 opacity-0 shadow-[0_0_0_6px_rgb(244_197_66/0.18)]"
                        style={{ animationDelay: `${1.6 + i * 0.55}s` }}
                      />
                    )}
                    <Icon aria-hidden className="size-4 sm:size-[1.125rem]" strokeWidth={1.75} />
                  </span>

                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="font-display text-[0.6875rem] font-semibold text-gold/80 tabular-nums">
                        0{i + 1}
                      </span>
                      <span className={cn("font-display text-[0.9375rem] font-semibold sm:text-base", last ? "text-gold" : "text-white")}>
                        {stage.label}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-white/50">{stage.tags}</span>
                  </span>

                  <span aria-hidden className="h-1.5 w-20 overflow-hidden rounded-full bg-white/[0.07] sm:w-32">
                    <span
                      className={cn(
                        "relative block h-full origin-left animate-grow-x overflow-hidden rounded-full",
                        last ? "bg-gold" : "bg-linear-to-r from-white/25 to-white/55",
                      )}
                      style={{ width: `${FILL[i]}%`, animationDelay: `${300 + i * 140}ms` }}
                    >
                      {last && (
                        <span className="motion-decorative absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/70 to-transparent [animation-delay:1.8s]" />
                      )}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Footer sparkline */}
        <div className="border-t border-white/10 px-5 pt-4 pb-5 sm:px-6">
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-[15rem] text-xs leading-relaxed text-white/55">
              Every stage connected to one shared business objective.
            </p>
            <svg aria-hidden viewBox="0 0 160 48" className="h-12 w-32 shrink-0 sm:w-40" fill="none">
              <defs>
                <linearGradient id="kn-spark-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#F4C542" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#F4C542" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2 42 C 28 40, 40 34, 60 31 S 96 24, 112 17 S 140 8, 156 5 L156 48 L2 48 Z" fill="url(#kn-spark-area)" />
              <path d="M2 42 C 28 40, 40 34, 60 31 S 96 24, 112 17 S 140 8, 156 5" stroke="#F4C542" strokeWidth="2" strokeLinecap="round" />
              <circle cx="156" cy="5" r="3.5" fill="#F4C542" />
            </svg>
          </div>
        </div>
      </div>

      <figcaption className="sr-only">
        Illustration of the Kreative Nuggets growth system: Strategy, Acquisition, Conversion,
        Automation and Revenue, connected in sequence.
      </figcaption>
    </figure>
  );
}
