import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/** Industry card grid (7 industries + contact prompt) — homepage Section 7 and /industries. */
export function IndustryCards({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5", className)}>
      {industries.map((industry, i) => (
        <Reveal as="li" key={industry.slug} delay={(i % 4) * 0.06}>
          <Link
            href={`/industries/${industry.slug}`}
            className="group flex h-full min-h-44 flex-col justify-between rounded-card border border-line bg-white p-6 transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-teal/30 hover:shadow-[0_24px_48px_-28px_rgb(7_63_64/0.35)]"
          >
            <span className="flex items-start justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-teal/[0.06] text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-gold">
                <industry.icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <ArrowUpRight aria-hidden className="size-5 text-muted/50 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal" />
            </span>
            <h3 className="mt-8 text-lg leading-snug font-bold text-teal">{industry.name}</h3>
          </Link>
        </Reveal>
      ))}
      <Reveal as="li" delay={0.18}>
        <Link
          href="/contact"
          className="group flex h-full min-h-44 flex-col justify-between rounded-card bg-teal p-6 text-white transition-colors duration-300 hover:bg-teal-800"
        >
          <span className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Your market</span>
          <span>
            <span className="block font-display text-lg leading-snug font-bold">
              Don&apos;t see your industry?
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
              Let&apos;s talk
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </span>
        </Link>
      </Reveal>
    </ul>
  );
}
