import {
  BrainCircuit,
  ChartColumn,
  Gauge,
  Megaphone,
  MousePointerClick,
  PenTool,
  Search,
  Workflow,
  Compass,
  Target,
  Repeat,
  TrendingUp,
  ShoppingBag,
  Crosshair,
  Scale,
} from "lucide-react";
import type { Capability, FeatureCard, FocusCard, FrameworkStep, PartnerLogo, ResultStat } from "@/types/content";

/**
 * Homepage content — Developer Handoff §4, Sections 1–9.
 * Planned Sanity document: `homePage`.
 *
 * Copy marked `DRAFT` is supporting microcopy not present in the handoff;
 * it is derived from approved section text and must be approved by the client.
 */
export const home = {
  hero: {
    eyebrow: "AI-Powered Growth Marketing",
    title: "Your Business Deserves More Than Just Marketing.",
    highlight: "It Deserves a Growth System.",
    body: "We combine strategy, performance marketing, creativity, and intelligent automation to help ambitious businesses attract customers, generate qualified leads, and scale revenue.",
    primaryCta: "Book a Strategy Call",
    secondaryCta: { label: "Explore Our Services", href: "#services" },
    supporting: ["Human-led strategy.", "AI-powered execution.", "Measurable growth."],
    /** Growth-system illustration stages (handoff: Strategy → Acquisition → Conversion → Automation → Revenue). */
    stages: [
      { label: "Strategy", icon: Compass, tags: "Positioning · Roadmap" }, // DRAFT tags
      { label: "Acquisition", icon: Target, tags: "Paid · Organic · Social" }, // DRAFT tags
      { label: "Conversion", icon: MousePointerClick, tags: "Landing pages · CRO" }, // DRAFT tags
      { label: "Automation", icon: Repeat, tags: "CRM · Follow-up" }, // DRAFT tags
      { label: "Revenue", icon: TrendingUp, tags: "Measurable growth" },
    ],
  },

  /**
   * E-commerce focus strip, directly below the hero.
   * DRAFT copy from the homepage upgrade brief; client to approve.
   * Deliberately carries no figures: the Results block below owns those.
   */
  ecommerce: {
    title: "Helping E-commerce Brands Grow With",
    highlight: "Performance Marketing",
    cards: [
      {
        title: "Paid acquisition",
        description: "Reach shoppers through search and social ads.",
        icon: Megaphone,
      },
      {
        title: "Shopping campaigns",
        description: "Align product feeds with the queries shoppers use.",
        icon: ShoppingBag,
      },
      {
        title: "Conversion tracking",
        description: "Connect campaign spend to purchases.",
        icon: Crosshair,
      },
      {
        title: "Profit-focused testing",
        description: "Compare creative and budgets against acquisition cost.",
        icon: Scale,
      },
    ] satisfies FocusCard[],
    partnersLabel: "Partner brands & stores",
    // PLACEHOLDER: add approved partner/store logos only (files in public/images/partners).
    // The row stays hidden while this list is empty.
    partners: [] as PartnerLogo[],
  },

  /** Results & marketing impact — figures supplied by the client; display exactly as given. */
  results: {
    eyebrow: "Proven Performance",
    title: "Growth-Packed Numbers. Proven Impact.",
    body: "Driving measurable marketing impact across industries, platforms, and growth strategies.",
    stats: [
      { value: "$5M+", label: "Ad Spend Managed", description: "Across paid advertising campaigns." },
      { value: "1,200%+", label: "ROAS Achieved", description: "Return on advertising spend." },
      { value: "3,600%+", label: "Branded Search Growth", description: "Increase in brand keyword search volume." },
      { value: "10+", label: "Industries Served", description: "Cross-industry marketing experience." },
    ] satisfies ResultStat[],
    // DRAFT: qualifier so the headline figures don't read as typical per-campaign results.
    note: "Results vary by campaign, industry and budget.",
  },

  capabilities: {
    title: "Everything Your Marketing Needs. Working Together.",
    body: "From building your brand presence to generating qualified leads and optimizing conversions, we connect every part of your marketing into one coordinated growth engine.",
    items: [
      { label: "Paid Media", icon: Megaphone },
      { label: "Organic Growth", icon: Search },
      { label: "Creative Production", icon: PenTool },
      { label: "Marketing Automation", icon: Workflow },
      { label: "Conversion Optimization", icon: MousePointerClick },
      { label: "Data & Analytics", icon: ChartColumn },
    ] satisfies Capability[],
  },

  problem: {
    title: "More Marketing Activity Doesn't Always Mean More Business Growth.",
    body: "Running ads, posting on social media, publishing blogs, and sending emails are not growth strategies on their own. Growth happens when every marketing activity works toward a shared business objective.",
    cards: [
      {
        kicker: "The problem",
        title: "Disconnected Marketing",
        body: "Multiple channels, inconsistent messaging, fragmented data, and wasted opportunities.",
      },
      {
        kicker: "The approach",
        title: "Intelligent Strategy",
        body: "Clear positioning, audience insights, measurable objectives, and connected marketing journeys.",
      },
      {
        kicker: "The outcome",
        title: "Measurable Growth",
        body: "Better acquisition, stronger conversion, smarter automation, and improved marketing efficiency.",
      },
    ],
  },

  services: {
    title: "The Capabilities Behind Sustainable Growth.",
    body: "A complete marketing ecosystem designed around your business objectives.",
  },

  framework: {
    title: "We Don't Just Execute Campaigns. We Build Growth Systems.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description:
          "Understand the business, market, customers, competitors, and growth objectives.",
      },
      {
        number: "02",
        title: "Strategize",
        description:
          "Develop the positioning, acquisition strategy, customer journey, and marketing roadmap.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Create campaigns, content, landing pages, tracking infrastructure, and automation workflows.",
      },
      {
        number: "04",
        title: "Optimize",
        description:
          "Analyze performance, identify bottlenecks, test opportunities, and improve conversion efficiency.",
      },
      {
        number: "05",
        title: "Scale",
        description:
          "Expand successful channels, strengthen customer acquisition, and improve sustainable growth.",
      },
    ] satisfies FrameworkStep[],
  },

  ai: {
    eyebrow: "The Future of Marketing Operations",
    title: "Human Intelligence. Artificial Intelligence. One Growth Engine.",
    body: [
      "We combine experienced marketing strategy with intelligent AI-powered workflows to make marketing operations faster, smarter, and more connected.",
      "AI supports research, analysis, reporting, content workflows, and repetitive execution. Human judgment remains at the center of strategic decisions, brand quality, and client relationships.",
    ],
    workflow: {
      input: "Human-led strategy",
      aiTasks: ["Research", "Analysis", "Reporting", "Content workflows", "Repetitive execution"],
      review: "Human review & approval",
      output: "Connected growth engine",
    },
    cards: [
      {
        title: "Strategic Intelligence",
        // DRAFT — derived from the approved section body
        description:
          "AI-supported research and analysis that inform the strategic decisions our team makes.",
        icon: BrainCircuit,
      },
      {
        title: "Intelligent Operations",
        // DRAFT — derived from the approved section body
        description:
          "AI-assisted content workflows and repetitive execution, with people accountable for quality.",
        icon: Workflow,
      },
      {
        title: "Performance Intelligence",
        // DRAFT — derived from the approved section body
        description:
          "Faster reporting and analysis that make marketing performance easier to understand and act on.",
        icon: Gauge,
      },
    ] satisfies FeatureCard[],
  },

  /** Tools strip beside the AI section. DRAFT copy; the tool list lives in src/data/tools.ts. */
  tools: {
    eyebrow: "Tools We Use",
    title: "The Platforms Behind Every Campaign.",
    body: "We plan, run and measure campaigns in the advertising, research, creative and analytics platforms below.",
  },

  /** Feedback heading. Quotes live in src/data/testimonials.ts; the section hides when the list is empty. */
  feedback: {
    eyebrow: "Recommendations",
    title: "What people say about working with Nafeel.",
    // DRAFT
    body: "Excerpts from recommendations on Nafeel Ahmad's LinkedIn profile, in the recommenders' own words.",
  },

  industries: {
    title: "Growth Strategies Built Around Your Industry.",
    body: "Different industries require different acquisition strategies. We adapt our marketing systems to your audience, business model, buying cycle, and commercial objectives.",
  },

  caseStudies: {
    title: "Strategy Is Important. Results Matter More.",
    body: "Explore how strategic marketing, creative execution, and data-driven optimization can solve real business challenges.",
    // Entries live in src/data/case-studies.ts (shared with /case-studies).
  },

  finalCta: {
    title: "Ready to Turn Your Marketing Into a Growth Engine?",
    body: "Let's identify your biggest growth opportunities and build a marketing system that moves your business forward.",
    cta: "Let's Talk About Growth.",
  },
};
