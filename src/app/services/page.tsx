import type { Metadata } from "next";
import { home } from "@/data/home";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceCards } from "@/components/sections/service-cards";
import { GrowthFramework } from "@/components/sections/home/growth-framework";
import { FinalCta } from "@/components/sections/final-cta";
import { BookCallButton } from "@/components/ui/book-call-button";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Services | Kreative Nuggets",
  absoluteTitle: true,
  description:
    "Performance marketing, SEO, social media, marketing automation, content and creative, websites, analytics and growth strategy — one connected marketing ecosystem.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={home.services.title}
        intro={<p>{home.services.body} {home.capabilities.body}</p>}
        crumbs={[{ label: "Services", href: "/services" }]}
      >
        <BookCallButton placement="services_hero" size="lg" />
      </PageHero>

      <section aria-label="All services" className="surface-light bg-offwhite py-20 lg:py-28">
        <div className="container-page">
          <ServiceCards />
        </div>
      </section>

      <GrowthFramework />
      <FinalCta placement="services_final_cta" />
    </>
  );
}
