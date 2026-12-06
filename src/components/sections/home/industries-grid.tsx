import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCards } from "@/components/sections/industry-cards";

/** Section 7 — Industries (handoff §4): seven industry cards plus a contact prompt. */
export function IndustriesGrid() {
  const ind = home.industries;
  return (
    <section aria-labelledby="industries-title" className="surface-light bg-offwhite py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="industries-title" eyebrow="Industries" title={ind.title} body={ind.body} layout="split" />
        </Reveal>

        <IndustryCards className="mt-14 lg:mt-16" />
      </div>
    </section>
  );
}
