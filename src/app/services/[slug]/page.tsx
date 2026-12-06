import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { home } from "@/data/home";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceCards } from "@/components/sections/service-cards";
import { FinalCta } from "@/components/sections/final-cta";
import { ViewTracker } from "@/components/layout/view-tracker";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";

// Every valid slug is prerendered by generateStaticParams, and unknown slugs
// get a real 404 from src/proxy.ts. The whole page depends on the slug, so we
// read params at the top level and opt out of instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: `${service.headline} ${service.description}`,
    path: `/services/${service.slug}`,
  });
}

/**
 * Service detail page. Implements template items 1, 3, 4 and 9 of handoff §6
 * with approved copy; problems, platforms, outcomes, case studies and FAQs
 * follow in Milestone 5 once copy is approved.
 */
export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <ViewTracker event="service_view" params={{ service_id: service.slug }} />
      <PageHero
        eyebrow={`${service.number} — ${service.title}`}
        title={service.headline}
        intro={<p>{service.description}</p>}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      >
        <BookCallButton placement={`service_${service.slug}_hero`} size="lg" />
      </PageHero>

      <section aria-labelledby="capabilities-title" className="surface-light bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 id="capabilities-title" className="mt-5 text-h2 font-bold text-teal">
              Capabilities &amp; deliverables.
            </h2>
            <span className="mt-8 hidden size-16 items-center justify-center rounded-2xl bg-teal text-gold lg:inline-flex">
              <service.icon aria-hidden className="size-7" strokeWidth={1.5} />
            </span>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {service.capabilities.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.03}>
                <span className="flex h-full items-center gap-3.5 rounded-xl border border-line bg-white px-5 py-4 font-medium text-charcoal">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-teal">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {c}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className="surface-light bg-offwhite py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="process-title" eyebrow="Our process" title={home.framework.title} layout="split" />
          </Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {home.framework.steps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 0.05}>
                <article className="h-full rounded-card border border-line bg-white p-6">
                  <span className="font-display text-sm font-semibold text-gold">{step.number}</span>
                  <h3 className="mt-3 text-lg font-bold text-teal">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="related-title" className="surface-light bg-white py-20 lg:py-28">
        <div className="container-page">
          <h2 id="related-title" className="text-2xl font-bold text-teal sm:text-3xl">
            Related services
          </h2>
          <ServiceCards items={related} className="mt-10" />
        </div>
      </section>

      <FinalCta placement={`service_${service.slug}_final_cta`} />
    </>
  );
}
