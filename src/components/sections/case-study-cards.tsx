import Image from "next/image";
import { ArrowUpRight, Info } from "lucide-react";
import { caseStudies, caseStudyGroups } from "@/data/case-studies";
import { TrackedLink } from "@/components/ui/tracked-link";
import type { CaseStudyPreview } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Shared case-study collection — homepage preview and /case-studies.
 *
 * Entries with a confirmed `project` render as case studies (brief, work
 * delivered, verified outcome with its source). The rest are grouped as a
 * "Website showcase": screenshot, name, factual description and a link,
 * with no claim about Kreative Nuggets' contribution.
 *
 * Grid: 2×2 from md, one column on phones. Screenshots are 16:10 next/image
 * files with reserved dimensions, responsive `sizes` and lazy loading.
 */
export function CaseStudyCards({
  className,
  headingLevel = "h3",
  placement,
}: {
  className?: string;
  /** Level for the group headings; card titles use the next level down. */
  headingLevel?: "h2" | "h3";
  /** Analytics placement for outbound clicks. */
  placement: string;
}) {
  const confirmed = caseStudies.filter((c) => c.project);
  const showcase = caseStudies.filter((c) => !c.project);
  const GroupHeading = headingLevel;
  const cardHeading = headingLevel === "h2" ? "h3" : "h4";

  return (
    <div className={cn("space-y-14", className)}>
      {confirmed.length > 0 && (
        <div>
          <GroupHeading className="text-2xl font-bold text-teal">{caseStudyGroups.confirmed.title}</GroupHeading>
          <p className="mt-2 max-w-2xl text-muted">{caseStudyGroups.confirmed.body}</p>
          <CardGrid items={confirmed} heading={cardHeading} placement={placement} />
        </div>
      )}

      {showcase.length > 0 && (
        <div>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <GroupHeading className="text-2xl font-bold text-teal">{caseStudyGroups.showcase.title}</GroupHeading>
              <p className="mt-2 max-w-2xl text-muted">{caseStudyGroups.showcase.body}</p>
            </div>
            <p className="flex max-w-md items-start gap-2 text-xs leading-relaxed text-muted lg:text-right">
              <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal lg:order-last" />
              {caseStudyGroups.showcase.attribution}
            </p>
          </div>
          <CardGrid items={showcase} heading={cardHeading} placement={placement} />
        </div>
      )}
    </div>
  );
}

function CardGrid({
  items,
  heading,
  placement,
}: {
  items: CaseStudyPreview[];
  heading: "h3" | "h4";
  placement: string;
}) {
  return (
    <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
      {items.map((item) => (
        <li key={item.id}>
          <CaseStudyCard item={item} heading={heading} placement={placement} />
        </li>
      ))}
    </ul>
  );
}

function CaseStudyCard({
  item,
  heading: Heading,
  placement,
}: {
  item: CaseStudyPreview;
  heading: "h3" | "h4";
  placement: string;
}) {
  const domain = new URL(item.url).hostname.replace(/^www\./, "");
  const p = item.project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-teal/25 hover:shadow-[0_24px_48px_-28px_rgb(7_63_64/0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-offwhite">
        {item.screenshot ? (
          <Image
            src={item.screenshot.src}
            width={item.screenshot.width}
            height={item.screenshot.height}
            alt={`${item.name} homepage (${domain})`}
            sizes="(min-width: 1280px) 584px, (min-width: 768px) calc(50vw - 3.5rem), calc(100vw - 2.5rem)"
            className="size-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
          />
        ) : (
          <TextCover name={item.name} domain={domain} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{domain}</p>
        <Heading className="mt-2 text-xl font-bold text-teal sm:text-2xl">{item.name}</Heading>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{item.description}</p>

        {p && (
          <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
            <div>
              <dt className="font-semibold text-charcoal">Brief</dt>
              <dd className="mt-1 leading-relaxed text-muted">{p.brief}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">Work delivered</dt>
              <dd className="mt-1">
                <ul className="flex flex-wrap gap-2">
                  {p.workDelivered.map((w) => (
                    <li key={w} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-teal">
                      {w}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {p.outcome && (
              <div>
                <dt className="font-semibold text-charcoal">Verified outcome</dt>
                <dd className="mt-1 leading-relaxed text-muted">
                  {p.outcome.summary}{" "}
                  <span className="text-xs">
                    (Source:{" "}
                    {p.outcome.source.url ? (
                      <a href={p.outcome.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        {p.outcome.source.label}
                      </a>
                    ) : (
                      p.outcome.source.label
                    )}
                    )
                  </span>
                </dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-auto pt-6">
          <TrackedLink
            href={item.url}
            event="outbound_click"
            eventParams={{ placement, destination: domain }}
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal underline-offset-4 hover:underline"
          >
            Visit website
            <span className="sr-only">: {item.name}, {domain} (opens in a new tab)</span>
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </TrackedLink>
        </div>
      </div>
    </article>
  );
}

/** Branded cover used when a screenshot is missing. */
function TextCover({ name, domain }: { name: string; domain: string }) {
  return (
    <div className="bg-grid absolute inset-0 flex flex-col justify-end bg-teal p-6 text-white sm:p-8">
      <span className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Screenshot pending</span>
      <span className="mt-2 font-display text-3xl font-bold">{name}</span>
      <span className="mt-1 text-sm text-white/65">{domain}</span>
    </div>
  );
}
