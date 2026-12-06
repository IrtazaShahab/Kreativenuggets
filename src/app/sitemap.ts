import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";

/**
 * XML sitemap (handoff §13.1). Lists indexable pages only — industry detail
 * and legal placeholders are noindex until their content is approved.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "/", priority: 1 },
    { path: "/about-us", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    { path: "/industries", priority: 0.7 },
    { path: "/case-studies", priority: 0.6 },
    { path: "/insights", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
  ];
  return paths.map(({ path, priority }) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
