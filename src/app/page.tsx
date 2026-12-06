import type { Metadata } from "next";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/hero";
import { Results } from "@/components/sections/home/results";
import { Capabilities } from "@/components/sections/home/capabilities";
import { ProblemSolution } from "@/components/sections/home/problem-solution";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { GrowthFramework } from "@/components/sections/home/growth-framework";
import { AiAgency } from "@/components/sections/home/ai-agency";
import { IndustriesGrid } from "@/components/sections/home/industries-grid";
import { CaseStudiesPreview } from "@/components/sections/home/case-studies-preview";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = pageMetadata({
  title: "Kreative Nuggets | Digital Marketing & Growth Agency",
  absoluteTitle: true,
  description: `${site.tagline} AI-powered growth marketing agency combining strategy, performance marketing, creative, automation and analytics for businesses in the UAE, Pakistan and internationally.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Results />
      <Capabilities />
      <ProblemSolution />
      <ServicesGrid />
      <GrowthFramework />
      <AiAgency />
      <IndustriesGrid />
      <CaseStudiesPreview />
      <FinalCta />
    </>
  );
}
