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

/** A local image file in /public with its intrinsic pixel size (reserves layout space). */
export type ImageAsset = {
  src: string;
  width: number;
  height: number;
};

/** Where a published figure, rating or review comes from. */
export type Attribution = {
  /** Who the figure belongs to or where it was published, e.g. "Google reviews". */
  label: string;
  url?: string;
};

/* --- Homepage: e-commerce focus ------------------------------------------- */

/** Short capability card: icon, label and one concrete line. */
export type FocusCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Partner or store logo. Add only with the brand's approval. */
export type PartnerLogo = ImageAsset & {
  name: string;
};

/* --- Homepage: specialist / team profile ---------------------------------- */

export type ProfileMetric = {
  /** Display value exactly as approved, e.g. "8" or "$2M+". */
  value: string;
  label: string;
  detail?: string;
  /** Required for personal performance figures: who it belongs to and where it is documented. */
  source?: Attribution;
};

/** Rating with its scale and review count. Show only when it comes from a named source. */
export type ProfileRating = {
  value: number;
  scale: number;
  count: number;
  source: Attribution;
};

export type Credential = {
  label: string;
  issuer?: string;
  url?: string;
};

export type ExpertiseItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/**
 * "Meet the specialist" content. `kind: "team"` is the agency version used
 * until the client supplies an individual's approved details.
 */
export type SpecialistProfile = {
  kind: "person" | "team";
  eyebrow: string;
  heading: string;
  /** Optional line beside the heading. */
  intro?: string;
  name: string;
  /** Shown in place of the portrait while no photo is available, e.g. "NA". */
  initials?: string;
  role: string;
  /** Location or market line under the role. */
  location?: string;
  /**
   * Person: approved portrait. Team: the brand mark. `null` shows the
   * initials. Files of 800px or wider also get the large About-page crop.
   */
  portrait: (ImageAsset & { alt: string }) | null;
  /** Public profile, e.g. LinkedIn. */
  profileLink?: { label: string; href: string };
  tagline?: string;
  bio: string;
  /** Areas of practice, as described on the person's own profile. */
  specialties: string[];
  credentials: Credential[];
  rating: ProfileRating | null;
  /** Heading above the metrics, e.g. "Personal track record" or "How we run campaigns". */
  metricsLabel: string;
  /** Says what the figures are, e.g. counts of the agency's own workflow. */
  metricsNote?: string;
  metrics: ProfileMetric[];
  expertiseLabel: string;
  expertiseIntro: string;
  expertise: ExpertiseItem[];
};

/* --- Homepage: tools ------------------------------------------------------ */

export type ToolCategoryId = "advertising" | "seo" | "social" | "creative" | "analytics";

export type ToolCategory = {
  id: ToolCategoryId;
  label: string;
};

export type Tool = {
  name: string;
  category: ToolCategoryId;
  /** Local logo file. `null` (or a failed load) shows the text fallback tile. */
  logo: ImageAsset | null;
};

/* --- Homepage: client feedback -------------------------------------------- */

/**
 * An approved, verbatim quote: a client review or a published recommendation.
 * Never paraphrase or invent.
 */
export type Testimonial = {
  id: string;
  quote: string;
  author: {
    name: string;
    role?: string;
    company?: string;
    /** Approved photo; initials are shown otherwise. */
    photo?: ImageAsset;
  };
  /** Only when the reviewer actually gave a rating. */
  rating?: { value: number; scale: number };
  /** Optional short tag, e.g. the client's industry. */
  tag?: string;
  /** Where the quote was published, e.g. "LinkedIn recommendation" with its link. */
  source?: Attribution;
};

/** Aggregate rating, shown only with its review count and source. */
export type AggregateRating = {
  value: number;
  scale: number;
  count: number;
  source: Attribution;
};

/* --- Case studies --------------------------------------------------------- */

/** Kreative Nuggets' confirmed involvement in a project (handoff §8). */
export type CaseStudyProject = {
  brief: string;
  workDelivered: string[];
  /** Verified outcome, attributed to its source. */
  outcome?: { summary: string; source: Attribution };
};

/**
 * One entry in the shared case-study collection (homepage preview and
 * /case-studies). Entries without `project` render as a website showcase
 * until the client confirms the project details.
 */
export type CaseStudyPreview = {
  id: string;
  name: string;
  /** Live website; also identifies the business. */
  url: string;
  /** Factual description of the business. */
  description: string;
  /** Homepage screenshot (16:10). `null` shows a branded text cover. */
  screenshot: (ImageAsset & { capturedOn: string }) | null;
  project?: CaseStudyProject;
};
