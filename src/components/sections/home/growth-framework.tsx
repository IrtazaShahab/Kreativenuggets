import { home } from "@/data/home";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Section 5 — Growth framework (handoff §4), on white.
 * Connected horizontal timeline on desktop, vertical timeline on mobile;
 * deep-teal nodes with golden-yellow markers.
 */
export function GrowthFramework() {
  const f = home.framework;
  return (
    <section
      aria-labelledby="framework-title"
      data-motion-zone=""
      suppressHydrationWarning
      className="surface-light relative isolate overflow-hidden bg-offwhite py-20 lg:py-28"
    >
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_70%,black,transparent)]" />

      <Reveal className="container-page">
        <SectionHeading id="framework-title" eyebrow="Our Growth Framework" title={f.title} layout="split">
          <BookCallButton placement="framework" variant="dark" className="mt-1" />
        </SectionHeading>

        <div className="relative mt-16 lg:mt-20">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-linear-to-b from-gold via-teal/30 to-teal/10 lg:hidden" />
          <span aria-hidden className="absolute top-[1.375rem] right-0 left-0 hidden h-px bg-linear-to-r from-gold via-teal/30 to-teal/10 lg:block" />
          {/* Travelling marker along the desktop track: a full-width wrapper
              moved with transform (compositor-only), carrying a 6rem marker. */}
          <span aria-hidden className="motion-decorative absolute top-[1.375rem] right-0 left-0 hidden h-px animate-track-sweep lg:block">
            <span className="block h-px w-24 bg-linear-to-r from-transparent via-gold to-transparent" />
          </span>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {f.steps.map((step) => (
              <li key={step.number} className="group relative pl-16 lg:pl-0">
                <span className="absolute top-0 left-0 inline-flex size-11 items-center justify-center rounded-full bg-teal font-display text-sm font-semibold text-gold shadow-[0_8px_20px_-10px_rgb(7_63_64/0.7)] ring-4 ring-offwhite transition-colors duration-300 group-hover:bg-gold group-hover:text-teal lg:relative">
                  {step.number}
                  <span aria-hidden className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-gold ring-2 ring-offwhite transition-colors group-hover:bg-teal" />
                </span>
                <h3 className="pt-2 text-xl font-bold text-teal lg:mt-8 lg:pt-0 lg:text-2xl">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted lg:pr-4">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
