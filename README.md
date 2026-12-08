# Kreative Nuggets — corporate website

*Turning Marketing Into Measurable Growth.*

This is the marketing website for Kreative Nuggets, an AI-powered growth marketing agency. It is built from the *Kreative Nuggets Website Developer Handoff v1.0*. That document is the source of truth for content, design, sitemap and requirements.

**Status: Milestone 2 preview.** The homepage is complete. All routes in the sitemap resolve. Inner pages use the approved copy where it exists and clearly labelled placeholders where it doesn't. The CMS, form delivery, booking and tracking integrations wait on client inputs; see [docs/open-items.md](docs/open-items.md).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, with design tokens in `src/app/globals.css` |
| UI | shadcn-style primitives (`cn()` + variants), without Radix for now |
| Icons | Lucide React, one family at a 1.5–2 stroke weight |
| Motion | CSS only: transform/opacity keyframes in `globals.css`, entrances via one shared IntersectionObserver (`ViewportEffects`); honours `prefers-reduced-motion` |
| Forms | React Hook Form + Zod, with one schema shared by client and server action |
| CMS (planned) | Sanity; see [docs/sanity-cms-plan.md](docs/sanity-cms-plan.md) |
| Hosting (proposed) | Vercel |

## Run locally

Requires Node.js 20.9+ (developed on Node 24).

```bash
npm install
cp .env.example .env.local   # optional; defaults work
npm run dev                  # http://localhost:3000
```

Quality checks:

```bash
npm run lint                 # ESLint (flat config)
npx tsc --noEmit             # types (run `npm run dev` or `npm run build` once first to generate route types)
npm run build                # production build
npm start                    # serve the production build
```

## Project structure

```
src/
  app/                       Routes (App Router)
    page.tsx                 Homepage: nine sections from handoff §4
    about-us/                About (handoff §5 copy)
    services/                Listing plus [slug] detail pages (8, prerendered)
    industries/              Listing plus [slug] placeholders (7, noindex)
    case-studies/            Listing with placeholder projects
    insights/                Categories and upcoming articles
    contact/                 Enquiry form plus server action (preview mode)
    privacy-policy/, terms-and-conditions/   Placeholders (noindex)
    sitemap.ts, robots.ts, opengraph-image.tsx, favicon.ico, apple-icon.png, not-found.tsx
  components/
    layout/                  Header, mobile menu, footer, WhatsApp button, providers
    sections/                Page sections; home/ holds the homepage sections
    contact/                 Enquiry form
    ui/                      Buttons, headings, reveal, tracked links, wordmark
  data/                      All copy and content (shaped for Sanity migration)
  lib/                       SEO, analytics (dataLayer), attribution, links, validation
  types/                     Content types mirroring the planned CMS schemas
docs/                        CMS plan and open-items register
public/                      Static assets (images/, icons/)
```

Content is kept separate from UI. To change copy, edit `src/data/*`; components never hardcode copy.

## Conventions and guardrails

- **No invented information.** There are no fabricated client names, logos, testimonials, metrics or booking URLs. Placeholders are marked `PLACEHOLDER` in code and labelled in the UI. Copy written to fill gaps is marked `DRAFT` for client approval.
- **Booking.** `site.bookingUrl` in `src/data/site.ts` is `null`, so every "Book a Strategy Call" CTA routes to `/contact#enquiry`. Once a provider is chosen, set the URL and all CTAs update.
- **Forms.** `src/app/contact/actions.ts` validates on the server and returns `preview`. Nothing is delivered and `generate_lead` is not fired. Delivery to email or CRM is a TODO in that file.
- **Analytics.** `track()` pushes the events from handoff §14.2 to `window.dataLayer`: `book_call_click`, `whatsapp_click`, `email_click`, `phone_click` and `service_view`. GTM is not loaded until a container ID is supplied.
- **Indexing.** Indexing is off unless `NEXT_PUBLIC_ALLOW_INDEXING=true`. This sets the robots meta tag and `robots.txt`, and keeps preview deployments out of search engines.
- **Accessibility.** The site has a skip link, landmarks, keyboard-operable dropdown and mobile menu (Escape closes, focus is managed), visible focus rings, labelled form fields with linked errors, and reduced-motion support.

## Deploying the preview to Vercel

1. Push this repository to GitHub.
2. In Vercel, go to **Add New → Project**, import the repository, and keep the auto-detected Next.js settings. No build overrides are needed.
3. Environment variables:
   - `NEXT_PUBLIC_SITE_URL`: optional for the preview. Set it to the preview URL if you want canonical and OG URLs to point there.
   - `NEXT_PUBLIC_ALLOW_INDEXING`: **leave unset** for the preview.
4. Deploy. The preview is served on a `*.vercel.app` URL.
5. **Do not** add `kreativenuggets.com` in Vercel or change DNS yet. The production domain is connected only after client sign-off (handoff §18).

## Next milestones

- **Milestone 5**, after homepage approval:
  - Install Sanity and migrate `src/data/*` to queries.
  - Add the case-study and article dynamic routes.
  - Complete the service page template sections and unique industry pages.
  - Add form delivery to email/CRM with rate limiting.
  - Integrate booking.
  - Add GTM with consent management.
  - Add Search Console.
