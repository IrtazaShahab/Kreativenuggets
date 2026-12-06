import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { IndustryCards } from "@/components/sections/industry-cards";
import { FinalCta } from "@/components/sections/final-cta";
import { BookCallButton } from "@/components/ui/book-call-button";

export const metadata: Metadata = pageMetadata({
  title: "Marketing Solutions by Industry",
  description:
    "Growth marketing for SaaS, e-commerce, real estate, professional services, hospitality, home services and startups — built around your audience and buying cycle.",
  path: "/industries",
});

/** Industries page — copy from handoff §7. */
export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="We Understand That Every Business Grows Differently."
        intro={
          <p>
            Different markets, audiences, and business models require different growth strategies. We develop
            marketing systems around your industry, customer journey, and business objectives.
          </p>
        }
        crumbs={[{ label: "Industries", href: "/industries" }]}
      >
        <BookCallButton placement="industries_hero" size="lg" />
      </PageHero>

      <section aria-label="Industries we serve" className="surface-light bg-offwhite py-20 lg:py-28">
        <div className="container-page">
          <IndustryCards />
        </div>
      </section>

      <FinalCta placement="industries_final_cta" />
    </>
  );
}
