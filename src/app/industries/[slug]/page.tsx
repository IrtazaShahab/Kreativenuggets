import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustry, industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { InPreparation } from "@/components/sections/in-preparation";
import { FinalCta } from "@/components/sections/final-cta";
import { BookCallButton } from "@/components/ui/book-call-button";

// Every valid slug is prerendered by generateStaticParams, and unknown slugs
// get a real 404 from src/proxy.ts. The whole page depends on the slug, so we
// read params at the top level and opt out of instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: `${industry.name} Marketing`,
    description: `Growth marketing strategies for ${industry.name.toLowerCase()} — built around your audience, business model, buying cycle and commercial objectives.`,
    path: `/industries/${industry.slug}`,
    // Not indexed until unique industry copy is written (handoff §7: no duplicate copy).
    noIndex: true,
  });
}

/**
 * PLACEHOLDER industry detail page. Handoff §7 requires unique copy per
 * industry (overview, challenges, opportunities, channels, services, case
 * studies, CTA) — scheduled for Milestone 5.
 */
export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={industry.name}
        intro={
          <p>
            Different industries require different acquisition strategies. We adapt our marketing systems to your
            audience, business model, buying cycle, and commercial objectives.
          </p>
        }
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ]}
      >
        <BookCallButton placement={`industry_${industry.slug}_hero`} size="lg" />
      </PageHero>
      <InPreparation title={`${industry.name}: detailed page coming soon`}>
        <p>
          This page will cover the industry overview, common marketing challenges, customer acquisition
          opportunities, recommended channels and relevant services.
        </p>
      </InPreparation>
      <FinalCta placement={`industry_${industry.slug}_final_cta`} />
    </>
  );
}
