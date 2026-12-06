import {
  Briefcase,
  Building2,
  Cpu,
  Hotel,
  House,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import type { Industry } from "@/types/content";

/**
 * Industries — names from Developer Handoff §4 (Section 7) and URLs from §7.
 * Planned Sanity document: `industry`.
 */
export const industries: Industry[] = [
  { slug: "saas-technology", name: "SaaS & Technology", icon: Cpu },
  { slug: "ecommerce", name: "E-commerce & Retail", icon: ShoppingBag },
  { slug: "real-estate", name: "Real Estate & Property Services", icon: Building2 },
  { slug: "professional-services", name: "Professional & Business Services", icon: Briefcase },
  { slug: "hospitality", name: "Hospitality & Lifestyle", icon: Hotel },
  { slug: "home-services", name: "Home & Local Services", icon: House },
  { slug: "startups", name: "Startups & Emerging Brands", icon: Rocket },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
