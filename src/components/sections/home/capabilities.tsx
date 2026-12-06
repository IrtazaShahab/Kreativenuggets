import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Section 2 — Capabilities strip (handoff §4). */
export function Capabilities() {
  const c = home.capabilities;
  return (
    <section aria-labelledby="capabilities-title" className="surface-light bg-white py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="capabilities-title" title={c.title} body={c.body} layout="split" />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
            {c.items.map((item, i) => (
              <li
                key={item.label}
                className="group relative flex flex-col gap-6 bg-white p-5 transition-colors duration-300 hover:bg-offwhite sm:p-6"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                <span className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-teal/[0.06] text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-gold">
                    <item.icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-xs font-semibold text-muted/70 tabular-nums">
                    0{i + 1}
                  </span>
                </span>
                <span className="font-display text-base leading-snug font-semibold text-teal sm:text-[1.0625rem]">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
