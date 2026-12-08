import type { Metadata } from "next";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/hero";
import { EcommerceFocus } from "@/components/sections/home/ecommerce-focus";
import { Results } from "@/components/sections/home/results";
import { Capabilities } from "@/components/sections/home/capabilities";
import { ProblemSolution } from "@/components/sections/home/problem-solution";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { Specialist } from "@/components/sections/home/specialist";
import { GrowthFramework } from "@/components/sections/home/growth-framework";
import { AiAgency } from "@/components/sections/home/ai-agency";
import { ToolsStrip } from "@/components/sections/home/tools-strip";
import { IndustriesGrid } from "@/components/sections/home/industries-grid";
import { Testimonials } from "@/components/sections/home/testimonials";
import { CaseStudiesPreview } from "@/components/sections/home/case-studies-preview";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = pageMetadata({
  title: "Kreative Nuggets | Digital Marketing & Growth Agency",
  absoluteTitle: true,
  description: `${site.tagline} AI-powered growth marketing agency combining strategy, performance marketing, creative, automation and analytics for businesses in the UAE, Pakistan and internationally.`,
  path: "/",
});

/**
 * Homepage. Every section is a server component; client code is limited to
 * small islands (header, count-up, tool strip controls, tracked links).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <EcommerceFocus />
      <Results />
      <Capabilities />
      <ProblemSolution />
      <ServicesGrid />
      <Specialist />
      <GrowthFramework />
      <AiAgency />
      <ToolsStrip />
      <IndustriesGrid />
      <Testimonials />
      <CaseStudiesPreview />
      <FinalCta />
    </>
  );
}
