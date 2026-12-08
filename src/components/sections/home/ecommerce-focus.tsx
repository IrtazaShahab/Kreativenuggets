import Image from "next/image";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";

/**
 * "Helping E-commerce Brands Grow With Performance Marketing" — a compact
 * light strip directly below the hero, before the Results figures.
 * Four capability cards (desktop row, 2×2 on phones) and, once approved
 * assets exist, one quiet row of partner/store logos. No figures here: the
 * Results block owns them.
 */
export function EcommerceFocus() {
  const e = home.ecommerce;
  return (
    <section aria-labelledby="ecommerce-title" className="surface-light bg-white py-12 sm:py-14 lg:py-16">
      <Reveal className="container-page">
        <h2
          id="ecommerce-title"
          className="mx-auto max-w-3xl text-center text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] leading-[1.12] font-bold text-teal"
        >
          {e.title}{" "}
          <span className="bg-[linear-gradient(transparent_62%,rgb(244_197_66/0.55)_62%,rgb(244_197_66/0.55)_92%,transparent_92%)] box-decoration-clone px-0.5">
            {e.highlight}
          </span>
        </h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {e.cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col gap-3 rounded-card border border-line bg-offwhite/70 p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-gold sm:size-11">
                <card.icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[0.9375rem] leading-snug font-semibold text-teal sm:text-base">
                  {card.title}
                </span>
                <span className="mt-1 block text-[0.8125rem] leading-relaxed text-muted sm:text-sm">
                  {card.description}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {e.partners.length > 0 && (
          <div className="mt-10 border-t border-line pt-8">
            <h3 className="text-center font-sans text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              {e.partnersLabel}
            </h3>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {e.partners.map((p) => (
                <li key={p.name}>
                  <Image
                    src={p.src}
                    width={p.width}
                    height={p.height}
                    alt={p.name}
                    sizes="160px"
                    className="h-9 w-auto max-w-40 object-contain opacity-75 grayscale transition-[filter,opacity] duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  );
}
