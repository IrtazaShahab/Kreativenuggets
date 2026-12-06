import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/content";

/** Service card grid — homepage Section 4, /services and related-service lists. */
export function ServiceCards({ items = services, className }: { items?: Service[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5", className)}>
      {items.map((service, i) => (
        <Reveal as="li" key={service.slug} delay={(i % 4) * 0.06}>
          <Link
            href={`/services/${service.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_24px_48px_-28px_rgb(7_63_64/0.35)] sm:p-7"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
            <span className="flex items-start justify-between">
              <span className="font-display text-sm font-semibold text-muted tabular-nums">{service.number}</span>
              <span className="inline-flex size-12 items-center justify-center rounded-xl border border-line bg-offwhite text-teal transition-colors duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-gold">
                <service.icon aria-hidden className="size-5.5" strokeWidth={1.6} />
              </span>
            </span>
            <h3 className="mt-10 text-xl leading-tight font-bold text-teal">{service.title}</h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">{service.description}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
              Learn more
              <span className="sr-only"> about {service.title}</span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
