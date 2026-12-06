import Link from "next/link";
import { ArrowDown, Check } from "lucide-react";
import { home } from "@/data/home";
import { BookCallButton } from "@/components/ui/book-call-button";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-heading";
import { ParticleField } from "@/components/ui/particle-field";
import { GrowthSystemVisual } from "./growth-system-visual";

/**
 * Section 1 — Hero (handoff §4).
 * The H1 renders without animation to protect LCP; supporting copy uses a
 * short CSS fade-up. Background motion is decorative and reduced-motion aware.
 */
export function Hero() {
  const h = home.hero;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-teal text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]" />
      {/* Radial lighting — slow drift */}
      <div aria-hidden className="absolute -top-40 right-[-10%] -z-10 size-[42rem] animate-glow-drift rounded-full bg-teal-700/60 blur-[120px]" />
      <div aria-hidden className="absolute right-[18%] bottom-[-12rem] -z-10 size-[28rem] animate-glow-drift rounded-full bg-gold/[0.07] blur-[110px] [animation-delay:-11s]" />
      {/* Particles and connecting lines — denser on the visual side, faded behind the copy */}
      <ParticleField className="-z-10 [mask-image:linear-gradient(to_right,rgb(0_0_0/0.25),black_55%)]" />

      <div className="container-page grid items-center gap-14 pt-32 pb-20 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pt-40 lg:pb-28 xl:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow tone="dark" className="animate-fade-up">{h.eyebrow}</Eyebrow>

          <h1 id="hero-title" className="mt-6 text-h1 font-bold text-white">
            {h.title}{" "}
            <span className="relative mt-1 block text-gold">
              {h.highlight}
            </span>
          </h1>

          <p className="mt-7 max-w-xl animate-fade-up text-lead text-white/70 [animation-delay:120ms]">{h.body}</p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:220ms] sm:flex-row sm:flex-wrap">
            <BookCallButton placement="hero" size="lg" label={h.primaryCta} />
            <Link href={h.secondaryCta.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
              {h.secondaryCta.label}
              <ArrowDown aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
            </Link>
          </div>

          <ul className="mt-12 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/65 [animation-delay:320ms]">
            {h.supporting.map((s) => (
              <li key={s} className="inline-flex items-center gap-2">
                <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 xl:pl-4">
          <GrowthSystemVisual />
        </div>
      </div>
    </section>
  );
}
