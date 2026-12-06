import { home } from "@/data/home";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Results & marketing impact — directly below the hero, on the deeper teal
 * band so the proof reads as part of the opening statement. Figures come from
 * `home.results` and are shown exactly as supplied.
 */
export function Results() {
  const r = home.results;
  return (
    <section
      aria-labelledby="results-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-teal-900 py-16 text-white sm:py-20 lg:py-24"
    >
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,black,transparent)]" />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="results-title"
            eyebrow={r.eyebrow}
            title={r.title}
            body={r.body}
            tone="dark"
            layout="split"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 lg:mt-14 lg:grid-cols-4">
            {r.stats.map((stat, i) => (
              <li key={stat.label} className="relative flex flex-col bg-teal p-5 sm:p-7 lg:p-8">
                <span aria-hidden className="absolute top-0 left-5 h-0.5 w-8 bg-gold sm:left-7 lg:left-8" />
                <CountUp
                  value={stat.value}
                  delay={i * 0.12}
                  className="font-display text-[2rem] leading-none font-bold tracking-[-0.03em] text-gold tabular-nums sm:text-5xl lg:text-[3.25rem]"
                />
                <p className="mt-4 font-display text-[0.9375rem] leading-snug font-semibold text-white sm:mt-5 sm:text-lg">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-white/65 sm:text-sm">{stat.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mt-5 text-xs text-white/55">{r.note}</p>
      </div>
    </section>
  );
}
