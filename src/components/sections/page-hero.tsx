import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { jsonLdScript } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/section-heading";

export type Crumb = { label: string; href: string };

/** Dark teal page hero used by every inner page, with breadcrumbs + BreadcrumbList schema. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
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
      <div aria-hidden className="absolute -top-48 right-[-15%] -z-10 size-[40rem] rounded-full bg-teal-700/50 blur-[120px]" />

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

        <div className="mt-10 max-w-4xl">
          {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-[clamp(2.25rem,1.5rem+2.8vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.03em] text-white">
            {title}
          </h1>
          {intro && <div className="mt-6 max-w-2xl text-lead text-white/70">{intro}</div>}
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
      </div>
    </section>
  );
}

