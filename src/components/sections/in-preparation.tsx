import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * Clearly labelled placeholder for routes whose full content is scheduled for
 * Milestone 5 (after homepage approval) or awaits client input.
 */
export function InPreparation({
  title = "This page is being prepared",
  children,
  links = [
    { label: "Explore our services", href: "/services" },
    { label: "Contact us", href: "/contact" },
  ],
}: {
  title?: string;
  children?: React.ReactNode;
  links?: { label: string; href: string }[];
}) {
  return (
    <section className="surface-light bg-white py-20 lg:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl rounded-card border border-line bg-offwhite p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal uppercase">
            <Clock aria-hidden className="size-3.5" />
            In preparation
          </span>
          <h2 className="mt-5 text-2xl font-bold text-teal sm:text-3xl">{title}</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-muted">{children}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={buttonVariants({ variant: i === 0 ? "dark" : "outline-dark" })}
              >
                {l.label}
                {i === 0 && <ArrowRight aria-hidden className="size-4" />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
