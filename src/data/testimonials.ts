import type { AggregateRating, Testimonial } from "@/types/content";

/**
 * Homepage feedback section. Planned Sanity document: `testimonial`.
 *
 * Verbatim excerpts only, attributed to their author and linked to where they
 * were published. The same records render in development and production.
 *
 * - LinkedIn recommendations: excerpts from the recommendations on Nafeel
 *   Ahmad's LinkedIn profile, as supplied by the client. They carry no rating.
 * - Client reviews: add `rating` only when the reviewer gave one, with its
 *   scale.
 */
const nafeelLinkedIn = {
  label: "LinkedIn recommendation",
  url: "https://www.linkedin.com/in/mna-marketing/",
};

export const testimonials: Testimonial[] = [
  {
    id: "linkedin-mujtaba-butt",
    quote: "Nafeel excels in fostering a collaborative team environment and has a talent for mentoring others.",
    author: { name: "Mujtaba Butt" },
    source: nafeelLinkedIn,
  },
  {
    id: "linkedin-iqra-nadeem",
    quote: "His strategic insights and creative vision make a significant impact.",
    author: { name: "Iqra Nadeem" },
    source: nafeelLinkedIn,
  },
];

/**
 * Aggregate rating, e.g. from Google reviews. Set it only when the source
 * publishes both the average and the review count; it is shown with both.
 */
export const aggregateRating: AggregateRating | null = null;
