import { ArrowRight } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/**
 * Section 3 — Problem / solution (handoff §4) on deep teal.
 * Simple diagrams instead of stock imagery. A dotted grid drifts behind on
 * desktop (transform only); the section is a motion zone, so its loops
 * pause offscreen.
 */
export function ProblemSolution() {
  const p = home.problem;
  const diagrams = [DisconnectedDiagram, StrategyDiagram, GrowthDiagram];

  return (
    <section
      aria-labelledby="problem-title"
      data-motion-zone=""
      suppressHydrationWarning
      className="relative isolate overflow-hidden bg-teal py-20 text-white lg:py-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black,transparent)]">
        <div className="bg-dots absolute -inset-7 lg:animate-grid-drift" />
      </div>
      <div aria-hidden className="absolute -bottom-[19rem] left-1/2 -z-10 size-[62rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(20_86_85/0.6),transparent)]" />

      <Reveal className="container-page">
        <SectionHeading id="problem-title" title={p.title} body={p.body} tone="dark" className="max-w-4xl" />

        <ol className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {p.cards.map((card, i) => {
            const Diagram = diagrams[i];
            const outcome = i === 2;
            return (
              <li key={card.title} className="relative">
                <article
                  className={cn(
                    "group flex h-full flex-col rounded-card border bg-teal-card p-6 shadow-[0_30px_60px_-35px_rgb(0_0_0/0.55)] transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 sm:p-8",
                    outcome ? "border-gold/45 hover:border-gold/80" : "border-white/10 hover:border-white/25",
                  )}
                >
                  <div className="flex aspect-[16/9] items-center justify-center rounded-xl border border-white/10 bg-teal/70">
                    <Diagram />
                  </div>
                  <p className="mt-7 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                    <span aria-hidden className={cn("size-1.5 rounded-full", outcome ? "bg-gold" : i === 0 ? "bg-white/40" : "bg-gold/70")} />
                    {String(i + 1).padStart(2, "0")} — {card.kicker}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-white">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/72">{card.body}</p>
                </article>
                {i < 2 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-[1.1rem] z-10 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-teal text-gold shadow-sm lg:inline-flex"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}

/* --- Diagrams (decorative, tuned for the dark surface) --------------------- */

function DisconnectedDiagram() {
  const nodes = [
    [40, 34], [118, 22], [196, 40], [70, 92], [160, 98], [222, 84],
  ];
  return (
    <svg aria-hidden viewBox="0 0 260 130" className="h-auto w-[82%]" fill="none">
      {["M40 34 L70 60", "M118 22 L140 46", "M196 40 L180 66", "M160 98 L132 84"].map((d) => (
        <path key={d} d={d} stroke="#fff" strokeOpacity=".28" strokeDasharray="3 5" />
      ))}
      <path d="M100 66 l8 8 m0 -8 l-8 8" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 14} y={y - 10} width="28" height="20" rx="6" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".22" />
          <circle cx={x - 5} cy={y} r="2.5" fill="#fff" fillOpacity=".45" />
          <rect x={x - 1} y={y - 1.5} width="10" height="3" rx="1.5" fill="#fff" fillOpacity=".18" />
        </g>
      ))}
    </svg>
  );
}

function StrategyDiagram() {
  const spokes = [
    [50, 30], [210, 30], [50, 100], [210, 100], [130, 18],
  ];
  return (
    <svg aria-hidden viewBox="0 0 260 130" className="h-auto w-[82%]" fill="none">
      {spokes.map(([x, y], i) => (
        <path
          key={i}
          d={`M130 65 L${x} ${y}`}
          stroke="#F4C542"
          strokeOpacity=".55"
          strokeDasharray="4 6"
          // Flowing dashes (stroke-dashoffset) on desktop only; static on phones.
          className="lg:animate-flow lg:[animation-duration:2.6s]"
        />
      ))}
      {spokes.map(([x, y], i) => (
        <g key={`n${i}`}>
          <rect x={x - 16} y={y - 10} width="32" height="20" rx="6" fill="#145655" stroke="#fff" strokeOpacity=".28" />
          <circle cx={x - 6} cy={y} r="2.5" fill="#F4C542" />
          <rect x={x - 1} y={y - 1.5} width="11" height="3" rx="1.5" fill="#fff" fillOpacity=".3" />
        </g>
      ))}
      <circle cx="130" cy="65" r="30" stroke="#F4C542" strokeOpacity=".5" strokeDasharray="2 4" />
      <circle cx="130" cy="65" r="22" fill="#F4C542" />
      <path d="M121 65 l6 6 l12 -12" stroke="#073F40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GrowthDiagram() {
  const bars = [26, 38, 50, 66, 88];
  return (
    <svg aria-hidden viewBox="0 0 260 130" className="h-auto w-[82%]" fill="none">
      <path d="M20 116 H240" stroke="#fff" strokeOpacity=".15" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={34 + i * 42}
          y={116 - h}
          width="26"
          height={h}
          rx="5"
          fill={i === bars.length - 1 ? "#F4C542" : "#fff"}
          fillOpacity={i === bars.length - 1 ? 1 : 0.1 + i * 0.07}
        />
      ))}
      <path d="M47 82 C 90 76, 120 62, 156 46 S 210 20, 225 14" stroke="#F4C542" strokeWidth="2" strokeLinecap="round" />
      <circle cx="225" cy="14" r="8" fill="#F4C542" fillOpacity=".2" />
      <circle cx="225" cy="14" r="4" fill="#F4C542" />
    </svg>
  );
}
