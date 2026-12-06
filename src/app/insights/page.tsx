import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Marketing Insights & Growth Resources",
  description:
    "Practical insights, marketing strategies and industry perspectives to help businesses grow smarter.",
  path: "/insights",
});

/** Handoff §9 — categories and initial article ideas. Articles publish from the CMS in Milestone 5. */
const categories = [
  "Performance Marketing",
  "SEO & Organic Growth",
  "Marketing Automation",
  "Growth Strategy",
  "Analytics & Attribution",
  "Branding & Creative",
];

const upcoming = [
  { title: "Why More Ad Spend Doesn't Always Mean More Revenue", category: "Performance Marketing" },
  { title: "Building a Marketing Funnel That Converts", category: "Growth Strategy" },
  { title: "Google Ads vs. Meta Ads: Choosing the Right Acquisition Channel", category: "Performance Marketing" },
  { title: "How Marketing Automation Improves Lead Conversion", category: "Marketing Automation" },
  { title: "Why Conversion Tracking Is Essential for Performance Marketing", category: "Analytics & Attribution" },
  { title: "The Role of AI in Modern Marketing Operations", category: "Marketing Automation" },
  { title: "How to Build a Scalable Customer Acquisition Strategy", category: "Growth Strategy" },
  { title: "Understanding Marketing Attribution Beyond Last Click", category: "Analytics & Attribution" },
];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas That Make Marketing Work Better."
        intro={
          <p>
            Explore practical insights, marketing strategies, industry perspectives, and ideas designed to help
            businesses grow smarter.
          </p>
        }
        crumbs={[{ label: "Insights", href: "/insights" }]}
      />

      <section aria-labelledby="upcoming-title" className="surface-light bg-white py-20 lg:py-28">
        <div className="container-page">
          <ul aria-label="Categories" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c} className="rounded-full border border-line bg-offwhite px-4 py-2 text-sm font-medium text-teal">
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
            <h2 id="upcoming-title" className="text-2xl font-bold text-teal sm:text-3xl">
              Coming soon
            </h2>
            <p className="text-sm text-muted">Articles are being written and will be published here.</p>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {upcoming.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 0.05}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-card border border-line bg-white p-6 sm:p-7">
                  <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">{a.category}</p>
                  <h3 className="text-xl leading-snug font-bold text-teal">{a.title}</h3>
                  <span className="inline-flex w-fit rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-teal">
                    Upcoming article
                  </span>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta placement="insights_final_cta" />
    </>
  );
}
