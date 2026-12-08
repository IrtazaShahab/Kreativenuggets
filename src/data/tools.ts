import type { Tool, ToolCategory } from "@/types/content";

/**
 * "Tools we use" strip — 16 tools in five categories.
 *
 * Logos are small local files in public/images/tools, displayed unaltered:
 * - SVG Logos by Gil Barbara (CC0): Google Ads, Microsoft, Meta, LinkedIn,
 *   TikTok, Buffer, Adobe Illustrator/Photoshop/Premiere Pro, Google Search
 *   Console, Google Analytics, Google Tag Manager.
 * - Simple Icons (CC0): Snapchat, Semrush.
 * - The brands' own app icons: Canva, Metricool.
 * Trademarks belong to their owners; they are shown only to name the tools.
 * Set `logo: null` to show the text fallback tile instead.
 */
export const toolCategories: ToolCategory[] = [
  { id: "advertising", label: "Advertising platforms" },
  { id: "seo", label: "SEO & research" },
  { id: "social", label: "Social media management" },
  { id: "creative", label: "Creative & design" },
  { id: "analytics", label: "Analytics & tracking" },
];

const logo = (file: string, width = 256, height = 256) => ({ src: `/images/tools/${file}`, width, height });

export const tools: Tool[] = [
  { name: "Google Ads", category: "advertising", logo: logo("google-ads.svg", 256, 230) },
  { name: "Microsoft Advertising", category: "advertising", logo: logo("microsoft-advertising.svg") },
  { name: "Meta Ads", category: "advertising", logo: logo("meta-ads.svg", 256, 171) },
  { name: "LinkedIn Ads", category: "advertising", logo: logo("linkedin-ads.svg") },
  { name: "Snapchat Ads", category: "advertising", logo: logo("snapchat-ads.svg") },
  { name: "TikTok Ads", category: "advertising", logo: logo("tiktok-ads.svg", 256, 290) },
  { name: "Semrush", category: "seo", logo: logo("semrush.svg") },
  { name: "Buffer", category: "social", logo: logo("buffer.svg", 256, 262) },
  { name: "Metricool", category: "social", logo: logo("metricool.webp", 128, 128) },
  { name: "Canva", category: "creative", logo: logo("canva.webp", 128, 128) },
  { name: "Adobe Illustrator", category: "creative", logo: logo("adobe-illustrator.svg", 256, 250) },
  { name: "Adobe Photoshop", category: "creative", logo: logo("adobe-photoshop.svg", 256, 250) },
  { name: "Adobe Premiere Pro", category: "creative", logo: logo("adobe-premiere-pro.svg", 256, 250) },
  { name: "Google Search Console", category: "analytics", logo: logo("google-search-console.svg", 256, 228) },
  { name: "Google Analytics 4", category: "analytics", logo: logo("google-analytics-4.svg", 256, 284) },
  { name: "Google Tag Manager", category: "analytics", logo: logo("google-tag-manager.svg") },
];
