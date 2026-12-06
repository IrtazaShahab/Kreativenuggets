import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CaseStudyPlaceholders } from "@/components/sections/case-study-placeholders";

/** Section 8 — Case studies (handoff §4 / §8). Placeholder projects only until approved. */
export function CaseStudiesPreview() {
  const cs = home.caseStudies;
  return (
    <section aria-labelledby="cases-title" className="surface-light bg-white py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="cases-title" eyebrow="Case Studies" title={cs.title} layout="split">
            <p>{cs.body}</p>
            <Link href="/case-studies" className="group mt-5 inline-flex items-center gap-2 font-semibold text-teal">
              View case studies
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </SectionHeading>
        </Reveal>

        <CaseStudyPlaceholders className="mt-10" />
      </div>
    </section>
  );
}
