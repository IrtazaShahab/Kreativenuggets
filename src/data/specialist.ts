import { Crosshair, FlaskConical, Search, ShoppingBag } from "lucide-react";
import type { ProfileMetric, SpecialistProfile } from "@/types/content";
import { home } from "./home";
import { industries } from "./industries";
import { services } from "./services";
import { site } from "./site";
import { toolCategories, tools } from "./tools";

/**
 * "Meet the specialist" — homepage section after Services, and the About
 * hero panel. Planned Sanity document: `specialist`.
 *
 * Personal metrics need a `source`. Do not reuse the agency Results figures
 * as personal achievements, and add a rating only with its scale, review
 * count and source.
 */

/** Shared expertise topics. DRAFT descriptions; client to approve. */
const expertise: SpecialistProfile["expertise"] = [
  {
    title: "Paid search",
    description: "Intent-led search campaigns with tight keyword control.",
    icon: Search,
  },
  {
    title: "Shopping feeds",
    description: "Product data structured to match what shoppers search for.",
    icon: ShoppingBag,
  },
  {
    title: "Conversion tracking",
    description: "Purchases and leads measured cleanly from the first click.",
    icon: Crosshair,
  },
  {
    title: "Creative testing",
    description: "Creative tested in structured rounds, judged on acquisition cost.",
    icon: FlaskConical,
  },
];

/**
 * Facts about the agency's workflow, counted from the site's own data so
 * they stay correct when a list changes. Not performance claims.
 */
const workflowFacts: ProfileMetric[] = [
  {
    value: String(services.length),
    label: "Marketing services",
    detail: "Planned together, from strategy to analytics.", // DRAFT
  },
  {
    value: String(home.framework.steps.length),
    label: "Campaign stages",
    detail: home.framework.steps.map((s) => s.title).join(" · "),
  },
  {
    value: String(tools.length),
    label: "Tools in the workflow",
    detail: `In ${toolCategories.length} categories, from ads to analytics.`,
  },
  {
    value: String(industries.length),
    label: "Industry specializations",
    detail: "Each with its own audience and buying cycle.", // DRAFT
  },
];

const workflow = {
  metricsLabel: "How we run campaigns",
  metricsNote: "Facts about our workflow, counted from the services, stages, tools and industries on this site.",
  metrics: workflowFacts,
} satisfies Pick<SpecialistProfile, "metricsLabel" | "metricsNote" | "metrics">;

/**
 * Nafeel Ahmad. Identity source: https://www.linkedin.com/in/mna-marketing/
 * Copy supplied by the client.
 *
 * PLACEHOLDER portrait: until his photo is supplied, his initials are shown.
 * Save an optimised head-and-shoulders photo as
 * public/images/team/nafeel-ahmad.webp (ideally 800×1000 or larger, so the
 * About page can use the large crop) and set, for example:
 *   portrait: { src: "/images/team/nafeel-ahmad.webp", width: 800, height: 1000, alt: "Nafeel Ahmad" },
 */
export const specialistPerson: SpecialistProfile | null = {
  kind: "person",
  eyebrow: "Who You'll Work With",
  heading: "Meet the marketer behind your campaigns",
  name: "Nafeel Ahmad",
  initials: "NA",
  role: "Growth & performance marketing",
  portrait: null,
  profileLink: { label: "View LinkedIn profile", href: "https://www.linkedin.com/in/mna-marketing/" },
  bio: "Nafeel brings paid advertising, search and brand strategy together. His work spans lead generation, SEO and social media marketing, with a focus on how those channels support the same business goal.",
  // Areas of practice named in his bio.
  specialties: ["Paid advertising", "Search & SEO", "Brand strategy", "Lead generation", "Social media marketing"],
  credentials: [],
  rating: null,
  ...workflow,
  expertiseLabel: "Core expertise",
  expertiseIntro: "Where campaign work focuses for e-commerce growth.", // DRAFT
  expertise,
};

/**
 * Agency version, shown if `specialistPerson` is set to `null`. Uses the
 * existing brand mark and approved brand copy.
 */
export const teamProfile: SpecialistProfile = {
  kind: "team",
  eyebrow: "Who You'll Work With",
  heading: "The Team Behind Your Campaigns.",
  // DRAFT
  intro: "One team that plans, builds and optimises your campaigns, and stays accountable for the results.",
  name: site.name,
  role: "Growth marketing team", // DRAFT
  location: "Working with businesses in the UAE, Pakistan and internationally",
  portrait: {
    ...site.logo.mark,
    alt: `${site.name} brand mark`,
  },
  tagline: site.supportingLine,
  bio: site.brandStatement,
  // Supported capabilities: existing services, by their navigation labels.
  specialties: ["performance-marketing", "content-creative", "analytics-attribution", "marketing-automation"].flatMap(
    (slug) => services.find((s) => s.slug === slug)?.navLabel ?? [],
  ),
  credentials: [],
  rating: null,
  ...workflow,
  expertiseLabel: "Core expertise",
  expertiseIntro: "Where the team focuses for e-commerce growth.", // DRAFT
  expertise,
};

export const specialist: SpecialistProfile = specialistPerson ?? teamProfile;
