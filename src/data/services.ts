import {
  ChartColumn,
  Compass,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Search,
  Share2,
  Workflow,
} from "lucide-react";
import type { Service } from "@/types/content";

/**
 * The eight service areas — copy from Developer Handoff §6.1–6.8,
 * URLs from §3.3, SEO titles from §13.2.
 * Planned Sanity document: `service`.
 */
export const services: Service[] = [
  {
    slug: "performance-marketing",
    number: "01",
    title: "Performance Marketing",
    navLabel: "Performance Marketing",
    headline: "Turn Advertising Spend Into Business Growth.",
    description:
      "We plan, launch, manage, and optimize paid advertising campaigns designed to generate qualified leads, increase sales, and improve customer acquisition efficiency.",
    capabilities: [
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "YouTube Ads",
      "Microsoft Advertising",
      "Campaign strategy and media planning",
      "Creative testing and optimization",
      "Retargeting and audience development",
      "Conversion tracking and reporting",
    ],
    icon: Megaphone,
    seoTitle: "Performance Marketing Agency",
  },
  {
    slug: "seo",
    number: "02",
    title: "Search Engine Optimization",
    navLabel: "SEO",
    headline: "Build Organic Visibility That Attracts the Right Customers.",
    description:
      "We develop SEO strategies that improve search visibility, attract qualified organic traffic, and create sustainable acquisition opportunities.",
    capabilities: [
      "Technical SEO",
      "On-page SEO",
      "Keyword research",
      "Content strategy",
      "Local SEO",
      "Website optimization",
      "Link acquisition and authority building",
      "SEO reporting",
    ],
    icon: Search,
    seoTitle: "SEO Services & Organic Growth",
  },
  {
    slug: "social-media-marketing",
    number: "03",
    title: "Social Media Marketing",
    navLabel: "Social Media Marketing",
    headline: "Turn Your Social Presence Into a Business Asset.",
    description:
      "We help brands build meaningful digital presence through strategic content, consistent communication, and audience-focused social media management.",
    capabilities: [
      "Social media strategy",
      "Content planning",
      "Social media management",
      "Community management",
      "Creative direction",
      "Short-form video",
      "Social media reporting",
    ],
    icon: Share2,
    seoTitle: "Social Media Marketing Services",
  },
  {
    slug: "marketing-automation",
    number: "04",
    title: "Marketing Automation",
    navLabel: "Marketing Automation",
    headline: "Work Smarter. Respond Faster. Grow Better.",
    description:
      "We build connected marketing and sales workflows that improve lead management, follow-up, customer journeys, and operational efficiency.",
    capabilities: [
      "CRM integration",
      "Lead management",
      "Automated follow-ups",
      "Email automation",
      "WhatsApp workflow integration",
      "AI-assisted workflows",
      "Lead nurturing",
      "Marketing operations automation",
    ],
    icon: Workflow,
    seoTitle: "Marketing Automation Services",
  },
  {
    slug: "content-creative",
    number: "05",
    title: "Content & Creative Production",
    navLabel: "Content & Creative",
    headline: "Creative That Communicates. Content That Converts.",
    description:
      "We produce strategic marketing content and creative assets that help brands communicate their value and engage their audiences.",
    capabilities: [
      "Advertising creatives",
      "Graphic design",
      "Video production and editing",
      "Social media content",
      "Copywriting",
      "Creative strategy",
      "Brand content",
    ],
    icon: PenTool,
    seoTitle: "Content & Creative Production",
  },
  {
    slug: "website-development",
    number: "06",
    title: "Website & Landing Pages",
    navLabel: "Website & Landing Pages",
    headline: "Digital Experiences Designed to Convert.",
    description:
      "We design and develop modern digital experiences that communicate brand value and turn visitors into qualified opportunities.",
    capabilities: [
      "Website design",
      "UI/UX",
      "Landing page development",
      "Conversion-focused layouts",
      "Website optimization",
      "Responsive development",
      "Lead capture integration",
    ],
    icon: MonitorSmartphone,
    seoTitle: "Website & Landing Page Development",
  },
  {
    slug: "analytics-attribution",
    number: "07",
    title: "Analytics & Attribution",
    navLabel: "Analytics & Attribution",
    headline: "Understand What's Working. Improve What Matters.",
    description:
      "We implement measurement systems that provide visibility into marketing performance and customer acquisition.",
    capabilities: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Conversion tracking",
      "Meta Pixel",
      "LinkedIn Insight Tag",
      "Marketing dashboards",
      "Attribution analysis",
      "Call and lead tracking integrations",
    ],
    icon: ChartColumn,
    seoTitle: "Marketing Analytics & Attribution",
  },
  {
    slug: "growth-strategy",
    number: "08",
    title: "Growth Strategy",
    navLabel: "Growth Strategy",
    headline: "Build a Growth Strategy Around Your Business Goals.",
    description:
      "We develop marketing strategies that connect brand positioning, customer acquisition, conversion optimization, and retention with commercial objectives.",
    capabilities: [
      "Market research",
      "Competitor analysis",
      "Brand positioning",
      "Customer journey mapping",
      "Funnel development",
      "Channel planning",
      "Growth roadmaps",
      "Marketing performance planning",
    ],
    icon: Compass,
    seoTitle: "Growth Marketing Strategy",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
