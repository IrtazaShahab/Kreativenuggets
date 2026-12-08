import { BadgeCheck, Star } from "lucide-react";
import { specialist } from "@/data/specialist";
import { ProfileLink, ProfilePortrait } from "@/components/sections/specialist-profile";
import { BookCallButton } from "@/components/ui/book-call-button";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * "Meet the marketer behind your campaigns" — after Services.
 *
 * Desktop: a deep-teal profile card (portrait, name, role, LinkedIn, bio,
 * areas of practice, CTA) on the left; on the right, a 2×2 grid of workflow
 * facts counted from the site's data, above a compact expertise list.
 * Phones: profile first. Every field comes from src/data/specialist.ts.
 * Ratings and credentials render only when supplied; personal metrics show
 * their source.
 */
export function Specialist() {
  const s = specialist;
  const isPerson = s.kind === "person";

  return (
    <section
      id="specialist"
      aria-labelledby="specialist-title"
      className="surface-light border-t border-line bg-white py-20 lg:py-28"
    >
      <Reveal className="container-page">
        <SectionHeading id="specialist-title" eyebrow={s.eyebrow} title={s.heading} body={s.intro} layout="split" />

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Profile */}
          <article
            aria-labelledby="specialist-name"
            className="surface-dark relative isolate flex flex-col overflow-hidden rounded-[1.25rem] bg-teal p-6 text-white shadow-[0_40px_80px_-48px_rgb(4_42_43/0.8)] sm:p-8 lg:col-span-5"
          >
            <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_80%_60%_at_20%_0%,black,transparent)]" />
            <div aria-hidden className="absolute -right-40 -bottom-40 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(244_197_66/0.12),transparent)]" />

            {s.credentials.length > 0 && (
              <ul aria-label="Credentials" className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-6">
                {s.credentials.map((c) => (
                  <li
                    key={c.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-semibold tracking-wide text-white/85"
                  >
                    <BadgeCheck aria-hidden className="size-3.5 text-gold" />
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                        {c.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      c.label
                    )}
                    {c.issuer && <span className="font-normal text-white/55">· {c.issuer}</span>}
                  </li>
                ))}
              </ul>
            )}

            {/* Phones: LinkedIn link on its own row under the portrait; sm+: beside it, under the name. */}
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-5 gap-y-4 sm:grid-rows-[1fr_auto] sm:gap-x-6 sm:gap-y-2">
              <ProfilePortrait
                profile={s}
                shape="circle"
                sizes="(min-width: 1024px) 160px, (min-width: 640px) 128px, 104px"
                className="w-26 sm:row-span-2 sm:w-32 lg:w-40"
              />
              <div className="min-w-0 pb-0.5">
                <h3 id="specialist-name" className="text-[1.75rem] leading-[1.1] font-bold text-white sm:text-[2rem]">
                  {s.name}
                </h3>
                <p className="mt-2 font-medium text-gold">{s.role}</p>
                {s.rating && (
                  <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      <Star aria-hidden className="size-4 fill-gold text-gold" />
                      {s.rating.value.toFixed(1)}/{s.rating.scale}
                    </span>
                    <span>
                      from {s.rating.count} reviews on{" "}
                      {s.rating.source.url ? (
                        <a href={s.rating.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                          {s.rating.source.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        s.rating.source.label
                      )}
                    </span>
                  </p>
                )}
              </div>
              <ProfileLink
                profile={s}
                placement="specialist"
                className="col-span-2 justify-self-start sm:col-span-1 sm:col-start-2"
              />
            </div>

            {s.location && <p className="mt-5 text-sm text-white/60">{s.location}</p>}

            {s.tagline && (
              <p className="mt-6 font-display text-lg leading-snug font-semibold text-gold sm:text-xl">{s.tagline}</p>
            )}
            <p className="mt-7 text-[1.0625rem] leading-relaxed text-white/80">{s.bio}</p>

            {s.specialties.length > 0 && (
              <ul aria-label={isPerson ? "Areas of practice" : "Specialties"} className="mt-7 flex flex-wrap gap-2">
                {s.specialties.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.8125rem] font-medium text-white/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border-t border-white/10 pt-6 lg:mt-auto">
              <BookCallButton placement="specialist" className="w-full sm:w-auto" />
            </div>
          </article>

          {/* Workflow facts + expertise */}
          <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-7">
            {s.metrics.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-teal sm:text-2xl">{s.metricsLabel}</h3>
                {s.metricsNote && <p className="mt-1.5 text-sm text-muted">{s.metricsNote}</p>}
                <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                  {s.metrics.map((m, i) => (
                    <li
                      key={m.label}
                      className="relative flex flex-col rounded-card border border-line bg-offwhite p-4 sm:px-6 sm:py-5"
                    >
                      <span aria-hidden className="absolute top-0 left-4 h-1 w-10 rounded-b-full bg-gold sm:left-6" />
                      <CountUp
                        value={m.value}
                        delay={i * 0.1}
                        className="font-display text-[2.75rem] leading-none font-bold tracking-[-0.03em] text-teal tabular-nums sm:text-[3.5rem]"
                      />
                      <span className="mt-3 font-display text-[0.9375rem] leading-snug font-semibold text-charcoal sm:text-base">
                        {m.label}
                      </span>
                      {m.detail && <span className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{m.detail}</span>}
                      {isPerson && m.source && (
                        <span className="mt-3 border-t border-line pt-2 text-xs text-muted">
                          Source:{" "}
                          {m.source.url ? (
                            <a href={m.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                              {m.source.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            m.source.label
                          )}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-card border border-line bg-white p-5 shadow-[0_24px_48px_-36px_rgb(7_63_64/0.35)] sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-bold text-teal">{s.expertiseLabel}</h3>
                <p className="text-sm text-muted">{s.expertiseIntro}</p>
              </div>
              <ul className="mt-3.5 grid gap-x-6 gap-y-3.5 border-t border-line pt-4 sm:grid-cols-2">
                {s.expertise.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal text-gold">
                      <item.icon aria-hidden className="size-4.5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[0.9375rem] font-semibold text-teal">{item.title}</span>
                      <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-muted">{item.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
