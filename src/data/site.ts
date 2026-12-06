import type { SiteSettings } from "@/types/content";

/**
 * Global site settings — approved details from the Developer Handoff §10.2 / §21.
 * Planned Sanity document: `siteSettings`.
 */
export const site: SiteSettings = {
  name: "Kreative Nuggets",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kreativenuggets.com",
  tagline: "Turning Marketing Into Measurable Growth.",
  supportingLine: "Human-Led. AI-Powered. Growth-Focused.",
  description:
    "Kreative Nuggets is an AI-powered growth marketing agency combining strategic thinking, performance marketing, creative production, marketing automation, and analytics to help businesses attract customers and achieve measurable growth.",
  brandStatement:
    "Kreative Nuggets combines human intelligence, creative thinking, performance marketing, and artificial intelligence to help businesses turn marketing into measurable growth.",
  contact: {
    email: "info.kreative.envision@gmail.com",
    phoneDisplay: "+92 348 4599925",
    phoneE164: "+923484599925",
    whatsappNumber: "923484599925",
    whatsappMessage:
      "Hello Kreative Nuggets, I'm interested in your marketing services. I'd like to discuss my business requirements.",
    location: "PCSIR, Lahore, Pakistan",
  },
  // PLACEHOLDER: booking provider/account not yet supplied by the client.
  // Do not hardcode a booking URL until the account is set up (handoff §10.6).
  bookingUrl: null,
  // Official profiles supplied by the client.
  socials: [
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/kreativenuggets" },
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/kreativenuggets/" },
    { platform: "x", label: "X (Twitter)", href: "https://x.com/KEnvision360" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/KreativeNuggets/" },
  ],
  // Official logo files supplied by the client (public/images). Both are opaque
  // JPEG/PNG artwork on their own dark #023D4F tile, so they read on light and
  // teal surfaces alike; they are displayed as supplied, never recoloured.
  logo: {
    full: {
      src: "/images/825336951_122282141438166852_456714478974739842_n%20-%20Copy.jpg.jpeg",
      width: 1254,
      height: 1254,
      // Artwork spans x 127–1154, y 383–838 of the square file; show it with a
      // 48px margin instead of the full square (which would shrink the text).
      view: { x: 79, y: 335, width: 1123, height: 551 },
    },
    mark: {
      src: "/images/Minimalist%20Kn%20Logo%20Icon.png",
      width: 1254,
      height: 1254,
      // Rounded tile (radius ≈ 174px) on a square file with white corners.
      cornerRadius: 0.145,
    },
  },
};
