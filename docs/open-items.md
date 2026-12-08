# Open items register

Handoff §20 asks for an open-items register and says missing information must not be invented. Placeholders in the code are marked `PLACEHOLDER` or `DRAFT`; search for those words to find each one.

| Item | Owner | Status | Where it shows in the preview |
| --- | --- | --- | --- |
| Official logo: transparent SVG/PNG versions, favicon | Client | Partly done | Full logo and kn monogram (opaque JPEG/PNG on their own #023D4F tile) are in `public/images` and set in `site.logo`. A transparent version would let the logo sit directly on teal without its tile. Favicon: `src/app/favicon.ico` (16/32/48) and `src/app/apple-icon.png` (180), generated from the kn monogram with the letters cropped close so both dots stay distinct at 16px |
| Approved social media URLs | Client | Done | LinkedIn, Instagram, X and Facebook in `site.socials`; shown as icons in the footer and as `sameAs` in the JSON-LD |
| Booking provider, account and URL | Client | Pending | "Book a Strategy Call" links to `/contact#enquiry`, which says online booking is coming soon (`src/lib/links.ts`) |
| CRM platform and access | Client | Pending | The enquiry form validates on client and server, then shows a labelled preview state. Nothing is delivered. |
| Enquiry email recipient and sending configuration | Client and developer | Pending | Same as above |
| GTM, GA4, Google Ads, Meta and LinkedIn IDs | Client (shared securely) | Pending | Events are pushed to `window.dataLayer` only. No tags are loaded. |
| Nafeel Ahmad's portrait | Client | Pending | Homepage specialist card and About hero show his initials ("NA") in the portrait frame. Add an optimised head-and-shoulders photo at `public/images/team/nafeel-ahmad.webp` (800×1000 or larger for the large About crop) and set `portrait` in `src/data/specialist.ts` |
| Approved case studies, client logos and client reviews | Client | Pending | Three clearly labelled placeholder project cards with no names or figures. The feedback section shows two LinkedIn recommendations for Nafeel (`src/data/testimonials.ts`); client reviews, with any rating the reviewer gave, can be added there |
| Privacy Policy and Terms & Conditions | Client / legal | Pending | Placeholder pages (noindex). Consent wording on the form is marked as pending legal review. |
| Budget ranges and currency for the enquiry form | Client | To confirm | USD ranges in `src/lib/validation/enquiry.ts` |
| Copy for the three AI feature cards and hero stage tags | Client | Draft, needs approval | `src/data/home.ts` (marked `DRAFT`) |
| Unique copy for the seven industry pages | Client and copywriter | Pending | "In preparation" pages (noindex) |
| Service page sections: problems, platforms, outcomes, case studies, FAQs | Client and copywriter | Pending | Service pages currently show hero, capabilities, process and CTA |
| Insights articles | Client and copywriter | Pending | The eight planned article titles are shown as "Upcoming article" |
| Hosting, domain and DNS access | Client (shared securely) | Pending | Not connected. The production domain has not been touched. |
| Final CMS and hosting recommendation | Developer | Proposed | `docs/sanity-cms-plan.md`, with Vercel for hosting |
