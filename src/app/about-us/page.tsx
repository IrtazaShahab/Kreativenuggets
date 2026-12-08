import type { Metadata } from "next";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { specialistPerson } from "@/data/specialist";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { SpecialistHeroPanel } from "@/components/sections/specialist-profile";
import { FinalCta } from "@/components/sections/final-cta";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

export const metadata: Metadata = pageMetadata({
  title: "About Kreative Nuggets | Growth Marketing Agency",
  absoluteTitle: true,
  description:
    "Kreative Nuggets is a growth-focused marketing agency combining strategy, performance marketing, creative production, technology and automation to create measurable business value.",
  path: "/about-us",
});

// Handoff §5: do not invent founding dates, team biographies, awards, offices or credentials.
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={about.title}
        intro={<p>{about.intro}</p>}
        crumbs={[{ label: "About Us", href: "/about-us" }]}
        visual={specialistPerson && <SpecialistHeroPanel profile={specialistPerson} />}
      >
        <BookCallButton placement="about_hero" size="lg" />
      </PageHero>

      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[
            { label: "Mission", text: about.mission },
            { label: "Vision", text: about.vision },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 0.08}>
              <article className={i === 0 ? "h-full rounded-card bg-teal p-8 text-white sm:p-12" : "h-full rounded-card border border-line bg-offwhite p-8 sm:p-12"}>
                <Eyebrow tone={i === 0 ? "dark" : "light"}>{b.label}</Eyebrow>
                <p className={i === 0 ? "mt-6 font-display text-2xl leading-snug font-semibold sm:text-3xl" : "mt-6 font-display text-2xl leading-snug font-semibold text-teal sm:text-3xl"}>
                  {b.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="philosophy-title" className="surface-light bg-offwhite py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 id="philosophy-title" className="mt-5 text-h2 font-bold text-teal">
              How we think about growth.
            </h2>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {about.philosophy.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 0.05} className="flex items-baseline gap-6 py-6 sm:gap-10">
                <span className="font-display text-sm font-semibold text-gold tabular-nums">0{i + 1}</span>
                <span className="font-display text-xl font-semibold text-teal sm:text-2xl">{item}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="model-title" className="surface-light bg-white py-20 lg:py-28">
        <Reveal className="container-page max-w-4xl text-center">
          <Eyebrow className="justify-center">Our operating model</Eyebrow>
          <h2 id="model-title" className="mt-5 text-h2 font-bold text-teal">
            {about.operatingModel.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lead text-muted">{about.operatingModel.body}</p>
          <p className="mt-8 font-display text-lg font-medium text-teal">{site.supportingLine}</p>
        </Reveal>
      </section>

      <FinalCta placement="about_final_cta" />
    </>
  );
}
