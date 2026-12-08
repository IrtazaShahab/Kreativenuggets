import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCards } from "@/components/sections/industry-cards";

/** Section 7 — Industries (handoff §4): seven industry cards plus a contact prompt. */
export function IndustriesGrid() {
  const ind = home.industries;
  return (
    <section aria-labelledby="industries-title" className="surface-light bg-white py-20 lg:py-28">
      <Reveal className="container-page">
        <SectionHeading id="industries-title" eyebrow="Industries" title={ind.title} body={ind.body} layout="split" />

        <IndustryCards className="mt-14 lg:mt-16" />
      </Reveal>
    </section>
  );
}
