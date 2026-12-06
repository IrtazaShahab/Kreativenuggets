import type { SVGProps } from "react";
import { site } from "@/data/site";
import type { SocialPlatform } from "@/types/content";
import { TrackedLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";

/**
 * Brand glyphs as inline SVG. Lucide (the project's icon set) ships no brand
 * icons, so these are outline marks drawn on the same 24px grid with a 2px
 * round stroke, which makes them sit naturally beside the Lucide icons.
 */
const paths: Record<SocialPlatform, string[]> = {
  linkedin: [
    "M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z",
    "M8 11v5",
    "M8 8v.01",
    "M12 16v-5",
    "M16 16v-3a2 2 0 1 0-4 0",
  ],
  instagram: [
    "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z",
    "M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0",
    "M16.5 7.5v.01",
  ],
  x: ["M4 4l11.733 16H20L8.267 4z", "M4 20l6.768-6.768", "M13.228 10.772L20 4"],
  facebook: ["M7 10v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3V3h-3a5 5 0 0 0-5 5v2z"],
};

export function SocialIcon({ platform, ...props }: { platform: SocialPlatform } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[platform].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Icon links to the official profiles in `site.socials`; for dark (teal) surfaces. */
export function SocialLinks({ placement, className }: { placement: string; className?: string }) {
  if (site.socials.length === 0) return null;
  return (
    <ul aria-label={`${site.name} on social media`} className={cn("flex flex-wrap gap-2.5", className)}>
      {site.socials.map((s) => (
        <li key={s.platform}>
          <TrackedLink
            href={s.href}
            event="social_click"
            eventParams={{ platform: s.platform, placement }}
            aria-label={`${s.label} (opens in a new tab)`}
            title={s.label}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-[background-color,border-color,color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-teal"
          >
            <SocialIcon platform={s.platform} className="size-5" />
          </TrackedLink>
        </li>
      ))}
    </ul>
  );
}
