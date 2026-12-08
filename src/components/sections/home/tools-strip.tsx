import { home } from "@/data/home";
import { toolCategories, tools } from "@/data/tools";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ToolMarquee } from "@/components/ui/tool-marquee";

/**
 * "Tools we use" — a compact strip directly after the AI workflow section,
 * on the deeper teal band. The heading is server-rendered; only the
 * category buttons and the moving strip are client code.
 */
export function ToolsStrip() {
  const t = home.tools;
  return (
    <section
      aria-labelledby="tools-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-teal-900 py-16 text-white lg:py-20"
    >
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]" />
      <Reveal className="container-page">
        <SectionHeading id="tools-title" eyebrow={t.eyebrow} title={t.title} body={t.body} tone="dark" layout="split" />
      </Reveal>
      <ToolMarquee tools={tools} categories={toolCategories} className="mt-10 lg:mt-12" />
    </section>
  );
}
