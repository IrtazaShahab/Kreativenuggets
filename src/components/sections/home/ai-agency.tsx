import { Bot, ShieldCheck, TrendingUp, UserRound } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

/**
 * Section 6 — AI-powered agency (handoff §4).
 * The workflow visual deliberately places human strategy before, and human
 * review after, AI-assisted work: AI never replaces human judgment.
 */
export function AiAgency() {
  const a = home.ai;
  return (
    <section aria-labelledby="ai-title" className="surface-light bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow>{a.eyebrow}</Eyebrow>
            <h2 id="ai-title" className="mt-5 text-h2 font-bold text-teal">
              {a.title}
            </h2>
            <div className="mt-6 space-y-4 text-lead text-muted">
              {a.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <WorkflowVisual />
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20 lg:gap-5">
          {a.cards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 0.08}>
              <article className="group h-full rounded-card border border-line bg-offwhite/60 p-6 transition-colors duration-300 hover:border-teal/30 hover:bg-white sm:p-7">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-teal text-gold">
                  <card.icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-teal">{card.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WorkflowVisual() {
  const w = home.ai.workflow;
  return (
    <figure className="relative overflow-hidden rounded-[1.25rem] bg-teal p-5 text-white sm:p-8">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full bg-gold/10 blur-3xl" />

      <ol className="relative space-y-0">
        <Step icon={UserRound} label="Human" title={w.input} />
        <Connector />
        <li className="rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:mr-8 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white/10 text-white">
              <Bot aria-hidden className="size-4.5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-white/45 uppercase">AI-assisted</p>
              <p className="font-display font-semibold">AI-powered workflows</p>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {w.aiTasks.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-teal-900/60 px-3 py-1 text-xs text-white/75">
                {t}
              </li>
            ))}
          </ul>
        </li>
        <Connector />
        <Step icon={ShieldCheck} label="Human" title={w.review} accent />
        <Connector />
        <Step icon={TrendingUp} label="Outcome" title={w.output} filled />
      </ol>

      {/* Feedback loop: outcomes inform the next strategy cycle */}
      <svg aria-hidden className="absolute top-12 right-3 bottom-12 hidden w-6 sm:block" preserveAspectRatio="none" viewBox="0 0 24 100" fill="none">
        <path d="M4 98 H16 V2 H4" stroke="#F4C542" strokeOpacity=".45" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
      </svg>

      <figcaption className="sr-only">
        Workflow: human-led strategy directs AI-assisted research, analysis, reporting, content
        workflows and repetitive execution; people review and approve the work before it drives growth.
      </figcaption>
    </figure>
  );
}

function Step({
  icon: Icon,
  label,
  title,
  accent,
  filled,
}: {
  icon: typeof UserRound;
  label: string;
  title: string;
  accent?: boolean;
  filled?: boolean;
}) {
  return (
    <li
      className={
        filled
          ? "flex items-center gap-3 rounded-xl bg-gold p-4 text-teal sm:mr-8 sm:p-5"
          : accent
            ? "flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/[0.07] p-4 sm:mr-8 sm:p-5"
            : "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:mr-8 sm:p-5"
      }
    >
      <span
        className={
          filled
            ? "inline-flex size-9 items-center justify-center rounded-lg bg-teal text-gold"
            : "inline-flex size-9 items-center justify-center rounded-lg bg-gold/15 text-gold"
        }
      >
        <Icon aria-hidden className="size-4.5" strokeWidth={1.75} />
      </span>
      <div>
        <p className={filled ? "text-[0.6875rem] font-semibold tracking-[0.16em] text-teal/60 uppercase" : "text-[0.6875rem] font-semibold tracking-[0.16em] text-white/45 uppercase"}>
          {label}
        </p>
        <p className="font-display font-semibold">{title}</p>
      </div>
    </li>
  );
}

function Connector() {
  return (
    <li aria-hidden className="ml-[1.9rem] h-5 w-px bg-linear-to-b from-white/30 to-gold/60 sm:ml-[2.4rem]" />
  );
}
