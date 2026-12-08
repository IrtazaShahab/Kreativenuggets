import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { jsonLdScript } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href: string };

/**
 * Dark teal page hero used by every inner page, with breadcrumbs +
 * BreadcrumbList schema.
 *
 * `visual` (optional) adds a right-hand panel: on desktop the text takes
 * seven columns and the visual five, top-aligned with the heading; on phones
 * the visual stacks below the CTA. Without it the hero is a single column.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  visual,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  visual?: ReactNode;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };

  return (
    <section className="relative isolate overflow-hidden bg-teal text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd)} />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_80%_20%,black,transparent)]" />
      <div aria-hidden className="absolute top-[-19rem] right-[calc(-15%-7rem)] -z-10 size-[54rem] rounded-full bg-[radial-gradient(closest-side,rgb(18_89_90/0.5),transparent)]" />

      <div className="container-page pt-32 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={c.href} className="inline-flex items-center gap-1.5">
                  {last ? (
                    <span aria-current="page" className="text-white/80">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link href={c.href} className="transition-colors hover:text-white">
                        {c.label}
                      </Link>
                      <ChevronRight aria-hidden className="size-3.5" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={cn("mt-10", visual ? "grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16" : "max-w-4xl")}>
          <div className={visual ? "lg:col-span-7" : undefined}>
            {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
            <h1
              // Line height after the size: tailwind-merge drops a leading-* that precedes a text-* size.
              className={cn(
                "mt-5 font-bold tracking-[-0.03em] text-white",
                visual
                  ? "text-[clamp(2.25rem,1.1rem+2.6vw,3.5rem)]"
                  : "text-[clamp(2.25rem,1.5rem+2.8vw,3.75rem)]",
                "leading-[1.05]",
              )}
            >
              {title}
            </h1>
            {intro && <div className="mt-6 max-w-2xl text-lead text-white/75">{intro}</div>}
            {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {visual && <div className="lg:col-span-5">{visual}</div>}
        </div>
      </div>
    </section>
  );
}

