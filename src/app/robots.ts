import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * robots.txt (handoff §13.1). Crawling is blocked until launch sign-off:
 * set NEXT_PUBLIC_ALLOW_INDEXING=true on the production deployment only.
 */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
