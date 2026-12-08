import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SpecialistProfile } from "@/types/content";
import { Eyebrow } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";

/**
 * Shared pieces of the specialist profile: the homepage "Meet the marketer"
 * card (home/specialist.tsx) and the About hero panel use the same data from
 * src/data/specialist.ts.
 */

/** Portrait files at least this wide get the large About-page crop; smaller ones are inset. */
const LARGE_PORTRAIT_MIN_WIDTH = 800;

/**
 * Portrait in a fine gold frame. `shape="frame"` (default): head-and-shoulders
 * 4:5 crop with a small inset. `shape="circle"`: the photo fills a circle edge
 * to edge inside the gold border, centred on the face. Without a photo it
 * shows the person's initials in the same frame, so the layout is identical
 * once the file is added. Size it with `className` (width only).
 */
export function ProfilePortrait({
  profile,
  sizes,
  shape = "frame",
  className,
}: {
  profile: SpecialistProfile;
  /** next/image `sizes`, matching the rendered width. */
  sizes: string;
  shape?: "frame" | "circle";
  className?: string;
}) {
  const { portrait } = profile;
  const isTeam = profile.kind === "team";
  const circle = shape === "circle";
  return (
    <span
      className={cn(
        "relative block shrink-0 border border-gold/80 bg-teal-950/40 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.6)]",
        circle ? "rounded-full" : "rounded-2xl p-1",
        className,
      )}
    >
      <span
        className={cn(
          "relative block overflow-hidden bg-teal-900",
          circle ? "aspect-square rounded-full" : cn("rounded-xl", isTeam ? "aspect-square" : "aspect-[4/5]"),
        )}
      >
        {portrait ? (
          <Image
            src={portrait.src}
            width={portrait.width}
            height={portrait.height}
            alt={portrait.alt}
            sizes={sizes}
            className={cn("size-full object-cover", circle ? "object-center" : "object-[50%_22%]")}
          />
        ) : (
          <span
            aria-hidden
            className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_90%_at_30%_10%,rgb(255_255_255/0.07),transparent_60%)]"
          >
            <span className="font-display text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-none font-bold tracking-[-0.02em] text-gold">
              {profile.initials ?? initialsOf(profile.name)}
            </span>
            <span className="absolute inset-x-4 bottom-4 h-px bg-gold/40" />
          </span>
        )}
      </span>
    </span>
  );
}

/** "View LinkedIn profile" — opens in a new tab; tracked as an outbound click. */
export function ProfileLink({
  profile,
  placement,
  className,
}: {
  profile: SpecialistProfile;
  placement: string;
  className?: string;
}) {
  const link = profile.profileLink;
  if (!link) return null;
  const isLinkedIn = link.href.includes("linkedin.com");
  return (
    <TrackedLink
      href={link.href}
      event="outbound_click"
      eventParams={{ placement, destination: new URL(link.href).hostname.replace(/^www\./, "") }}
      className={cn(
        "group/link inline-flex items-center gap-2 rounded-md py-1 text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-gold hover:underline",
        className,
      )}
    >
      {isLinkedIn && <SocialIcon platform="linkedin" className="size-4.5 text-gold" />}
      {link.label}
      <span className="sr-only">: {profile.name} (opens in a new tab)</span>
      <ArrowUpRight
        aria-hidden
        className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </TrackedLink>
  );
}

/**
 * Right-hand panel of the About hero (deep-teal surface).
 *
 * - Portrait of 800px+ width: a large head-and-shoulders crop with the
 *   name and role captioned below the photo, so the face stays clear.
 * - Smaller portrait, or none: a designed teal-and-gold panel with an inset
 *   portrait (or initials), the name, role and areas of practice.
 */
export function SpecialistHeroPanel({ profile }: { profile: SpecialistProfile }) {
  const { portrait } = profile;

  if (portrait && portrait.width >= LARGE_PORTRAIT_MIN_WIDTH) {
    return (
      <figure className="max-w-md rounded-[1.5rem] border border-gold/50 bg-teal-900/80 p-2 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.65)] lg:max-w-none">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.125rem] bg-teal-900">
          <Image
            src={portrait.src}
            width={portrait.width}
            height={portrait.height}
            alt={portrait.alt}
            sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 448px"
            preload
            className="size-full object-cover object-[50%_22%]"
          />
        </div>
        <figcaption className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 px-3 pt-4 pb-2 sm:px-4">
          <span>
            <span className="block font-display text-xl font-bold text-white">{profile.name}</span>
            <span className="block text-sm font-medium text-gold">{profile.role}</span>
          </span>
          <ProfileLink profile={profile} placement="about_hero_profile" />
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="relative isolate max-w-md overflow-hidden rounded-[1.5rem] border border-gold/45 bg-teal-900/85 p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.65)] sm:p-8 lg:max-w-none">
      <div aria-hidden className="absolute -top-28 -right-28 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(18_89_90/0.7),transparent)]" />
      <span aria-hidden className="absolute top-0 left-6 h-1 w-12 rounded-b-full bg-gold sm:left-8" />

      <Eyebrow tone="dark">{profile.eyebrow}</Eyebrow>

      <div className="mt-6 flex items-end gap-5">
        <ProfilePortrait profile={profile} sizes="144px" className="w-28 sm:w-36" />
        <div className="min-w-0 pb-1">
          <h2 className="text-[1.75rem] leading-[1.1] font-bold text-white sm:text-[2rem]">{profile.name}</h2>
          <p className="mt-2 font-medium text-gold">{profile.role}</p>
        </div>
      </div>

      {profile.specialties.length > 0 && (
        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">Areas of practice</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
            {profile.specialties.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.9375rem] whitespace-nowrap text-white/85">
                <span aria-hidden className="size-1.5 shrink-0 rotate-45 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ProfileLink profile={profile} placement="about_hero_profile" className="mt-6" />
    </div>
  );
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
