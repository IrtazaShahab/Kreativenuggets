# Sanity CMS plan

Status: **proposal, not yet installed** (Milestone 5, after homepage approval).

## Why Sanity

The handoff (§12) leaves the CMS to the developer. Sanity is the recommendation:

- **Editing.** Sanity Studio is customisable for non-technical editors, with structured fields instead of free-form page builders. Editors can't break the design.
- **Cost.** The free plan covers a site of this size: 3 users, 10k documents, and generous API/CDN quotas. Paid tiers are only needed for more seats or roles. Confirm current pricing before sign-off.
- **Performance and SEO.** Content is fetched at build or request time and cached with `use cache` / `cacheTag`. Sanity webhooks call `revalidateTag` on publish, so pages stay static and fast.
- **Security.** Nothing is self-hosted to patch, unlike WordPress. Access is role-based, SSO is available on paid plans, and secrets stay server-side.
- **Fit.** It works natively with Next.js App Router. The Studio can be embedded at `/studio` or hosted on `*.sanity.studio`.

**Trade-off vs WordPress:** WordPress editors may already be familiar to the client and the plugin ecosystem is large. However, it adds hosting, security patching and plugin maintenance, and a headless WordPress setup adds complexity. Sanity has lower total cost of ownership for a marketing site that changes weekly rather than hourly.

## Content model

Every type below already has a TypeScript equivalent in `src/types/content.ts`, and static data in `src/data/*`. Migration replaces each `src/data` import with a GROQ query that returns the same shape.

| Sanity document | Kind | Replaces | Key fields |
| --- | --- | --- | --- |
| `siteSettings` | singleton | `src/data/site.ts` | name, tagline, supportingLine, description, contact {email, phone, whatsappNumber, whatsappMessage, location}, bookingUrl, socials[], default SEO, logo (light/dark), favicon |
| `navigation` | singleton | `src/data/navigation.ts` | mainNav[] {label, link, children[]}, headerCta, footerExplore[], legalLinks[] |
| `homePage` | singleton | `src/data/home.ts` | hero {eyebrow, title, highlight, body, CTAs, supporting[]}, capabilities, problem {cards[]}, servicesIntro, framework {steps[]}, ai {eyebrow, title, body, cards[]}, industriesIntro, caseStudiesIntro + featured refs, finalCta, seo |
| `aboutPage` | singleton | `src/data/about.ts` | hero, mission, vision, philosophy[], operatingModel, seo |
| `service` | collection | `src/data/services.ts` | title, slug, number/order, navLabel, headline, description, icon (enum of Lucide names), problems[], capabilities[], process[], platforms[], outcomes[], relatedCaseStudies[] (ref), faqs[] {q, a}, seo |
| `industry` | collection | `src/data/industries.ts` | name, slug, icon, overview, challenges[], opportunities[], recommendedChannels[], relatedServices[] (ref), caseStudies[] (ref), seo |
| `caseStudy` | collection | placeholders in `home.ts` | title, slug, clientName (optional, anonymisable), industry (ref), summary, challenge, objectives, strategy, services[] (ref), contentBlocks (Portable Text), metrics[] {label, value, verified: boolean}, images[] with alt, testimonial (optional, approved flag), keyLearnings, publishDate, featured, seo |
| `article` | collection | — | title, slug, excerpt, body (Portable Text), author (ref), category (ref), tags[], featuredImage + alt, publishDate, updatedDate, canonicalUrl, relatedArticles[] (ref), seo |
| `category`, `author` | collection | — | name, slug / name, role, photo |
| `seo` | object | `src/lib/seo.ts` input | title, description, ogImage, noIndex |

**Guardrails in the schema:**

- `caseStudy.metrics[].verified` must be true before a metric renders.
- `testimonial.approved` must be true before a testimonial renders.
- Validation rules enforce alt text, unique slugs, and title/description length limits.

## Routes after migration

- `/case-studies/[slug]` and `/insights/[slug]` become dynamic routes. They use `generateStaticParams` from Sanity, with Cache Components and `cacheTag` per document.
- `POST /api/revalidate` is a Sanity webhook endpoint, verified with a secret, that calls `revalidateTag`.
