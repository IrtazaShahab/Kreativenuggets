import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { home } from "@/data/home";
import { aggregateRating, testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import type { Attribution, Testimonial } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Feedback — before the case-study preview.
 *
 * Renders the verbatim quotes in src/data/testimonials.ts (identical in
 * development and production); hidden when the list is empty. Each card
 * leads with the quote, then an initials tile (or approved photo) and a
 * byline linking the source. Stars appear only for a rating the reviewer
 * gave; unrated cards carry a small gold quotation mark instead. An
 * aggregate appears only with its review count and source.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  const f = home.feedback;

  return (
    <section aria-labelledby="feedback-title" className="surface-light bg-offwhite py-20 lg:py-28">
      <Reveal className="container-page">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow className="mb-5">{f.eyebrow}</Eyebrow>
          <h2 id="feedback-title" className="text-h2 font-bold text-teal">
            {f.title}
          </h2>
          <p className="mt-5 text-lead text-muted">{f.body}</p>
          {aggregateRating && (
            <p className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-line bg-white px-5 py-2.5 text-sm shadow-[0_12px_30px_-24px_rgb(7_63_64/0.5)]">
              <Stars value={aggregateRating.value} scale={aggregateRating.scale} />
              <span className="font-semibold text-charcoal">
                {aggregateRating.value.toFixed(1)}/{aggregateRating.scale} average
              </span>
              <span aria-hidden className="h-4 w-px bg-line" />
              <span className="text-muted">
                {aggregateRating.count} reviews on <SourceLink source={aggregateRating.source} />
              </span>
            </p>
          )}
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {testimonials.map((t) => (
            <li key={t.id}>
              <TestimonialCard t={t} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  const byline = [t.author.role, t.author.company].filter(Boolean).join(" · ");
  return (
    <figure className="relative flex h-full flex-col rounded-[1.25rem] border border-line bg-white p-7 shadow-[0_24px_48px_-36px_rgb(7_63_64/0.4)] sm:p-10">
      {t.rating ? (
        <div className="flex flex-wrap items-center gap-3">
          <Stars value={t.rating.value} scale={t.rating.scale} />
          <span className="rounded-md bg-gold/25 px-2 py-0.5 text-xs font-semibold text-teal">
            {t.rating.value.toFixed(1)}
          </span>
        </div>
      ) : (
        <span aria-hidden className="block h-7 font-display text-[3.5rem] leading-[0.95] font-bold text-gold select-none">
          &ldquo;
        </span>
      )}

      <blockquote className="mt-5 flex-1">
        <p className="font-display text-[1.3125rem] leading-[1.4] font-medium tracking-[-0.01em] text-teal sm:text-[1.5rem]">
          {t.rating ? <>&ldquo;{t.quote}&rdquo;</> : t.quote}
        </p>
      </blockquote>

      <figcaption className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
        {t.author.photo ? (
          <Image
            src={t.author.photo.src}
            width={t.author.photo.width}
            height={t.author.photo.height}
            alt=""
            sizes="48px"
            className="size-12 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <span aria-hidden className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal font-display text-base font-bold text-gold">
            {initials(t.author.name)}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg leading-snug font-semibold text-charcoal">{t.author.name}</span>
          {byline && <span className="block text-sm text-muted">{byline}</span>}
          {t.source && (
            <span className="mt-0.5 block text-sm">
              <SourceLink source={t.source} />
            </span>
          )}
        </span>
        {t.tag && (
          <span className="rounded-full border border-line bg-offwhite px-3 py-1 text-xs font-medium text-teal">{t.tag}</span>
        )}
      </figcaption>
    </figure>
  );
}

function Stars({ value, scale }: { value: number; scale: number }) {
  return (
    <span role="img" aria-label={`Rated ${value} out of ${scale}`} className="inline-flex gap-0.5">
      {Array.from({ length: scale }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn("size-5", i < Math.round(value) ? "fill-gold text-gold" : "fill-line text-line")}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

/** Source label; a link (tracked, new tab) when the source has a URL. */
function SourceLink({ source }: { source: Attribution }) {
  if (!source.url) return <span className="text-muted">{source.label}</span>;
  const host = new URL(source.url).hostname.replace(/^www\./, "");
  return (
    <TrackedLink
      href={source.url}
      event="outbound_click"
      eventParams={{ placement: "feedback", destination: host }}
      className="group/src inline-flex items-center gap-1.5 rounded py-0.5 font-medium text-teal underline decoration-teal/30 underline-offset-4 transition-colors hover:decoration-teal"
    >
      {host === "linkedin.com" && <SocialIcon platform="linkedin" className="size-4" />}
      {source.label}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight
        aria-hidden
        className="size-3.5 transition-transform duration-300 group-hover/src:translate-x-0.5 group-hover/src:-translate-y-0.5"
      />
    </TrackedLink>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
