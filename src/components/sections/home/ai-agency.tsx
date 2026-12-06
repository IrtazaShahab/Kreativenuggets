import { Bot, ShieldCheck, TrendingUp, UserRound } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/**
 * Section 6 — AI-powered agency (handoff §4), on deep teal.
 * The workflow visual deliberately places human strategy before, and human
 * review after, AI-assisted work: AI never replaces human judgment.
 */
export function AiAgency() {
  const a = home.ai;
  return (
    <section aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-teal py-20 text-white lg:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_60%_at_75%_40%,black,transparent)]" />
      <div aria-hidden className="absolute top-10 right-[-8%] -z-10 size-[36rem] animate-glow-drift rounded-full bg-teal-card/70 blur-[130px]" />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow tone="dark">{a.eyebrow}</Eyebrow>
            <h2 id="ai-title" className="mt-5 text-h2 font-bold text-white">
              {a.title}
            </h2>
            <div className="mt-6 space-y-4 text-lead text-white/70">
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
            <Reveal as="li" key={card.title} delay={i * 0.1}>
              <article className="group h-full rounded-card border border-white/10 bg-teal-card p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-gold/40 sm:p-7">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold text-teal transition-transform duration-500 ease-out-expo group-hover:scale-105">
                  <card.icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">{card.title}</h3>
                <p className="mt-2.5 leading-relaxed text-white/70">{card.description}</p>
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
    <figure className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-teal-900/70 p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] sm:p-8">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full bg-gold/10 blur-3xl" />

      <ol className="relative">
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
            {w.aiTasks.map((t, i) => (
              <li
                key={t}
                // Tasks light up in turn, like work moving through the pipeline.
                style={{ animationDelay: `${i * 0.7}s`, animationDuration: "3.5s" }}
                className="animate-signal rounded-full border border-white/15 bg-teal-900/60 px-3 py-1 text-xs text-white/80"
              >
                {t}
              </li>
            ))}
          </ul>
        </li>
        <Connector />
        <Step icon={ShieldCheck} label="Human" title={w.review} variant="review" />
        <Connector />
        <Step icon={TrendingUp} label="Outcome" title={w.output} variant="outcome" />
      </ol>

      {/* Feedback loop: outcomes inform the next strategy cycle */}
      <svg aria-hidden className="absolute top-12 right-3 bottom-12 hidden w-6 sm:block" preserveAspectRatio="none" viewBox="0 0 24 100" fill="none">
        <path
          d="M4 98 H16 V2 H4"
          stroke="#F4C542"
          strokeOpacity=".55"
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
          className="animate-flow [animation-direction:reverse] [animation-duration:4s]"
        />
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
  variant = "default",
}: {
  icon: typeof UserRound;
  label: string;
  title: string;
  variant?: "default" | "review" | "outcome";
}) {
  const outcome = variant === "outcome";
  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-xl p-4 sm:mr-8 sm:p-5",
        variant === "default" && "border border-white/10 bg-white/[0.04]",
        variant === "review" && "border border-gold/50 bg-gold/[0.07]",
        outcome && "bg-gold text-teal",
      )}
    >
      <span
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-lg",
          outcome ? "bg-teal text-gold" : "bg-gold/15 text-gold",
          variant === "review" && "animate-soft-pulse",
        )}
      >
        <Icon aria-hidden className="size-4.5" strokeWidth={1.75} />
      </span>
      <div>
        <p className={cn("text-[0.6875rem] font-semibold tracking-[0.16em] uppercase", outcome ? "text-teal/60" : "text-white/45")}>
          {label}
        </p>
        <p className="font-display font-semibold">{title}</p>
      </div>
    </li>
  );
}

/** Animated dashed link: work flowing from one stage to the next. */
function Connector() {
  return (
    <li aria-hidden className="relative ml-[1.85rem] h-6 w-0.5 overflow-hidden sm:ml-[2.35rem]">
      <span className="absolute inset-0 bg-white/15" />
      <span className="absolute inset-0 animate-dash bg-[linear-gradient(to_bottom,var(--color-gold)_0_6px,transparent_6px_10px)] bg-[length:2px_10px]" />
    </li>
  );
}
