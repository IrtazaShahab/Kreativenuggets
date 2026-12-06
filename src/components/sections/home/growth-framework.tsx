import { home } from "@/data/home";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Section 5 — Growth framework (handoff §4).
 * Connected horizontal timeline on desktop, vertical timeline on mobile.
 */
export function GrowthFramework() {
  const f = home.framework;
  return (
    <section aria-labelledby="framework-title" className="relative isolate overflow-hidden bg-teal py-20 text-white lg:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="framework-title"
            eyebrow="Our Growth Framework"
            title={f.title}
            tone="dark"
            layout="split"
          >
            <BookCallButton placement="framework" className="mt-1" />
          </SectionHeading>
        </Reveal>

        <div className="relative mt-16 lg:mt-20">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-linear-to-b from-gold via-white/20 to-white/10 lg:hidden" />
          <span aria-hidden className="absolute top-[1.375rem] right-0 left-0 hidden h-px bg-linear-to-r from-gold via-white/25 to-white/10 lg:block" />

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {f.steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 0.08} className="group relative pl-16 lg:pl-0">
              <span className="absolute top-0 left-0 inline-flex size-11 items-center justify-center rounded-full border border-gold/50 bg-teal font-display text-sm font-semibold text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-teal lg:relative">
                {step.number}
              </span>
              <h3 className="text-xl font-bold text-white lg:mt-8 lg:text-2xl">{step.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/65 lg:pr-4">{step.description}</p>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
