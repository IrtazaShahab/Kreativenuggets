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
  /** Approved social profiles only (handoff §11). Empty until supplied. */
  socials: { label: string; href: string }[];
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

/** Case study placeholder. Real entries require client-approved evidence (handoff §8). */
export type CaseStudyPreview = {
  id: string;
  industry: string;
  services: string[];
  isPlaceholder: true;
};
