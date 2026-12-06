import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCards } from "@/components/sections/service-cards";

/** Section 4 — Services (handoff §4): eight cards with number, icon, description and link. */
export function ServicesGrid() {
  const s = home.services;
  return (
    <section id="services" aria-labelledby="services-title" className="surface-light bg-offwhite py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="services-title" eyebrow="Services" title={s.title} layout="split">
            <p>{s.body}</p>
            <Link
              href="/services"
              className="group mt-5 inline-flex items-center gap-2 font-semibold text-teal"
            >
              Explore all services
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </SectionHeading>
        </Reveal>

        <ServiceCards className="mt-14 lg:mt-16" />
      </div>
    </section>
  );
}
