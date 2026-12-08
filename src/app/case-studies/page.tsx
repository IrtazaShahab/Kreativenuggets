import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { CaseStudyCards } from "@/components/sections/case-study-cards";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = pageMetadata({
  title: "Marketing Case Studies",
  description:
    "Real challenges, strategic solutions and measurable outcomes — how strategic marketing, creative execution and data-driven optimization solve business challenges.",
  path: "/case-studies",
});

/**
 * Case studies listing — copy from handoff §8. Shares its collection with the
 * homepage preview (src/data/case-studies.ts). Individual case studies will
 * live at /case-studies/[slug] once approved entries exist in the CMS.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Real Challenges. Strategic Solutions. Measurable Outcomes."
        intro={
          <p>
            Explore how strategic marketing, creative execution, and data-driven optimization help businesses solve
            challenges and create new growth opportunities.
          </p>
        }
        crumbs={[{ label: "Case Studies", href: "/case-studies" }]}
      />
      <section aria-label="Case studies" className="surface-light bg-white py-20 lg:py-28">
        <div className="container-page">
          <CaseStudyCards headingLevel="h2" placement="case_studies_page" />
        </div>
      </section>
      <FinalCta placement="case_studies_final_cta" />
    </>
  );
}
