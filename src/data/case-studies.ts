import type { CaseStudyPreview } from "@/types/content";

/**
 * Shared case-study collection — homepage preview and /case-studies.
 * Planned Sanity document: `caseStudy`.
 *
 * None of these entries has a confirmed `project` yet, so they render as a
 * "Website showcase": site name, a factual description and a link. Add
 * `project` (brief, work delivered, verified outcome with its source) only
 * once the client confirms Kreative Nuggets' contribution (handoff §8).
 *
 * Screenshots: each site's homepage at a 1440×900 desktop viewport (16:10)
 * after fonts and hero content loaded, browser chrome excluded, cookie and
 * chat overlays dismissed, saved as 1280×800 WebP. Any figures or reviews
 * visible in a screenshot belong to that business.
 */
export const caseStudies: CaseStudyPreview[] = [
  {
    id: "digitum",
    name: "Digitum",
    url: "https://digitum.marketing/",
    description: "Digital marketing and automation.",
    screenshot: {
      src: "/images/case-studies/digitum.webp",
      width: 1280,
      height: 800,
      capturedOn: "2026-12-07",
    },
  },
  {
    id: "goftech",
    name: "GOFTECH Solutions",
    url: "https://goftechsolutions.com/",
    description: "Software development and digital marketing.",
    screenshot: {
      src: "/images/case-studies/goftech.webp",
      width: 1280,
      height: 800,
      capturedOn: "2026-12-07",
    },
  },
  {
    id: "digitalfadi",
    name: "DigitalFadi",
    url: "https://digitalfadi.com/",
    description: "Independent Google Ads consultancy.",
    screenshot: {
      src: "/images/case-studies/digitalfadi.webp",
      width: 1280,
      height: 800,
      capturedOn: "2026-12-07",
    },
  },
  {
    id: "advitz",
    name: "Advitz",
    url: "https://advitz.com/",
    description: "Google Ads and e-commerce marketing.",
    screenshot: {
      src: "/images/case-studies/advitz.webp",
      width: 1280,
      height: 800,
      capturedOn: "2026-12-07",
    },
  },
];

/** Section copy for the two groups the collection can render as. */
export const caseStudyGroups = {
  confirmed: {
    title: "Case studies",
    body: "The brief, the work delivered and the verified outcome for each project.",
  },
  showcase: {
    title: "Website showcase",
    // DRAFT: neutral wording until each project's details are confirmed.
    body: "A selection of live websites. Each entry gains its brief, the work delivered and verified outcomes once the project details are confirmed.",
    attribution: "Screenshots show each site's own homepage. Any figures or reviews on them belong to that business.",
  },
};
