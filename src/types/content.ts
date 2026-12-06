import type { LucideIcon } from "lucide-react";

/**
 * Content types.
 *
 * These mirror the planned Sanity document schemas (see docs/sanity-cms-plan.md)
 * so that the static data in src/data can later be swapped for CMS queries
 * without changing component props.
 */

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type SiteSettings = {
  name: string;
  url: string;
  tagline: string;
  supportingLine: string;
  description: string;
  brandStatement: string;
  contact: {
    email: string;
    phoneDisplay: string;
    phoneE164: string;
    whatsappNumber: string;
    whatsappMessage: string;
    location: string;
  };
  /** Booking provider URL. `null` until the client confirms a provider (handoff §10.6). */
  bookingUrl: string | null;
  /** Approved social profiles only (handoff §11). */
  socials: SocialProfile[];
  /** Official logo files in /public (handoff §2.5). */
  logo: BrandLogo;
};

export type SocialPlatform = "linkedin" | "instagram" | "x" | "facebook";

export type SocialProfile = {
  platform: SocialPlatform;
  /** Platform name as shown to people, e.g. "LinkedIn". */
  label: string;
  href: string;
};

/** Intrinsic pixel size of the file, used to keep the aspect ratio. */
export type LogoAsset = {
  src: string;
  width: number;
  height: number;
  /**
   * Region of the file to display, in file pixels. Used to trim empty
   * background margin around the artwork; the artwork itself is never cut.
   * Omit to show the whole file.
   */
  view?: { x: number; y: number; width: number; height: number };
  /** Corner radius of the artwork's own tile, as a fraction of its width (hides square-file corners). */
  cornerRadius?: number;
};

export type BrandLogo = {
  /** Full "kreative nuggets." lockup. */
  full: LogoAsset;
  /** "kn" monogram, for compact layouts. */
  mark: LogoAsset;
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  navLabel: string;
  headline: string;
  description: string;
  capabilities: string[];
  icon: LucideIcon;
  seoTitle: string;
};

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
};

export type Capability = {
  label: string;
  icon: LucideIcon;
};

export type FrameworkStep = {
  number: string;
  title: string;
  description: string;
};

export type FeatureCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Headline performance figure, displayed exactly as supplied by the client. */
export type ResultStat = {
  /** Final display value, e.g. "$5M+" or "1,200%+". */
  value: string;
  label: string;
  description: string;
};

/** Case study placeholder. Real entries require client-approved evidence (handoff §8). */
export type CaseStudyPreview = {
  id: string;
  industry: string;
  services: string[];
  isPlaceholder: true;
};
