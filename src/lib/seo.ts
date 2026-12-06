import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Per-page metadata with canonical URL and Open Graph (handoff §13).
 * Titles follow the suggested SEO titles in §13.2; final keyword targeting
 * still needs validation through keyword research.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use when the title already contains the brand name. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en",
      url: path,
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
    // Only override robots when needed; otherwise inherit the layout default
    // (noindex on previews, index on production — see app/layout.tsx).
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Organization + WebSite structured data — accurate, approved details only (§13.3). */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        slogan: site.tagline,
        description: site.description,
        email: site.contact.email,
        telephone: site.contact.phoneE164,
        ...(site.logo ? { logo: new URL(site.logo.onLight.src, site.url).toString() } : {}),
        sameAs: site.socials.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}

export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
