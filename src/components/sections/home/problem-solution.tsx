import { ArrowRight } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/** Section 3 — Problem / solution (handoff §4). Simple diagrams instead of stock imagery. */
export function ProblemSolution() {
  const p = home.problem;
  const diagrams = [DisconnectedDiagram, StrategyDiagram, GrowthDiagram];

  return (
    <section aria-labelledby="problem-title" className="surface-light bg-offwhite py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="problem-title" title={p.title} body={p.body} className="max-w-4xl" />
        </Reveal>

        <ol className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {p.cards.map((card, i) => {
            const Diagram = diagrams[i];
            const highlight = i === 2;
            return (
              <Reveal as="li" key={card.title} delay={i * 0.1} className="relative">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-card border p-6 sm:p-8",
                    highlight
                      ? "border-teal bg-teal text-white"
                      : "border-line bg-white",
                  )}
                >
                  <div
                    className={cn(
                      "flex aspect-[16/9] items-center justify-center rounded-xl border",
                      highlight ? "border-white/10 bg-teal-800/60" : "border-line bg-offwhite/60",
                    )}
                  >
                    <Diagram />
                  </div>
                  <p
                    className={cn(
                      "mt-7 text-xs font-semibold tracking-[0.16em] uppercase",
                      highlight ? "text-gold" : i === 0 ? "text-muted" : "text-teal",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")} — {card.kicker}
                  </p>
                  <h3 className={cn("mt-3 text-2xl font-bold", highlight ? "text-white" : "text-teal")}>
                    {card.title}
                  </h3>
                  <p className={cn("mt-3 leading-relaxed", highlight ? "text-white/70" : "text-muted")}>
                    {card.body}
                  </p>
                </article>
                {i < 2 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-[1.1rem] z-10 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-teal shadow-sm lg:inline-flex"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                )}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* --- Diagrams (decorative) ------------------------------------------------ */

function DisconnectedDiagram() {
  const nodes = [
    [40, 34], [118, 22], [196, 40], [70, 92], [160, 98], [222, 84],
  ];
  return (
    <svg aria-hidden viewBox="0 0 260 130" className="h-auto w-[82%]" fill="none">
      <path d="M40 34 L70 60" stroke="#687575" strokeOpacity=".35" strokeDasharray="3 5" />
      <path d="M118 22 L140 46" stroke="#687575" strokeOpacity=".35" strokeDasharray="3 5" />
      <path d="M196 40 L180 66" stroke="#687575" strokeOpacity=".35" strokeDasharray="3 5" />
      <path d="M160 98 L132 84" stroke="#687575" strokeOpacity=".35" strokeDasharray="3 5" />
      <path d="M100 66 l8 8 m0 -8 l-8 8" stroke="#687575" strokeOpacity=".6" strokeWidth="1.5" strokeLinecap="round" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 14} y={y - 10} width="28" height="20" rx="6" fill="#fff" stroke="#E5EAE8" />
          <circle cx={x - 5} cy={y} r="2.5" fill="#687575" fillOpacity=".5" />
          <rect x={x - 1} y={y - 1.5} width="10" height="3" rx="1.5" fill="#E5EAE8" />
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
        <path key={i} d={`M130 65 L${x} ${y}`} stroke="#073F40" strokeOpacity=".35" />
      ))}
      {spokes.map(([x, y], i) => (
        <g key={`n${i}`}>
          <rect x={x - 16} y={y - 10} width="32" height="20" rx="6" fill="#fff" stroke="#073F40" strokeOpacity=".25" />
          <circle cx={x - 6} cy={y} r="2.5" fill="#073F40" />
          <rect x={x - 1} y={y - 1.5} width="11" height="3" rx="1.5" fill="#073F40" fillOpacity=".25" />
        </g>
      ))}
      <circle cx="130" cy="65" r="22" fill="#073F40" />
      <circle cx="130" cy="65" r="30" stroke="#F4C542" strokeOpacity=".6" strokeDasharray="2 4" />
      <path d="M121 65 l6 6 l12 -12" stroke="#F4C542" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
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
          fillOpacity={i === bars.length - 1 ? 1 : 0.12 + i * 0.08}
        />
      ))}
      <path d="M47 82 C 90 76, 120 62, 156 46 S 210 20, 225 14" stroke="#F4C542" strokeWidth="2" strokeLinecap="round" />
      <circle cx="225" cy="14" r="4" fill="#F4C542" />
    </svg>
  );
}
