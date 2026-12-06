import { Info } from "lucide-react";
import { home } from "@/data/home";
import { Reveal } from "@/components/ui/reveal";

/**
 * PLACEHOLDER case-study cards (handoff §8): structure only — no client names,
 * logos, testimonials or numerical results until approved evidence is supplied.
 */
export function CaseStudyPlaceholders({ className }: { className?: string }) {
  const items = home.caseStudies.items;
  return (
    <div className={className}>
      <Reveal>
        <p className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80 sm:items-center">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-teal sm:mt-0" />
          <span>
            <strong className="font-semibold text-teal">Placeholder projects.</strong> Client-approved case
            studies with verified results will replace these previews once evidence and permissions are supplied.
          </span>
        </p>
      </Reveal>

      <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-teal/25 hover:shadow-[0_24px_48px_-28px_rgb(7_63_64/0.35)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-teal">
                <Cover variant={i} />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-teal uppercase">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  Placeholder · Awaiting approval
                </span>
                <span className="absolute bottom-4 left-4 font-display text-sm font-semibold text-white/80">
                  Project showcase {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">{item.industry}</p>
                <h3 className="mt-2 text-xl font-bold text-teal">Case study in preparation</h3>
                <p className="mt-2 text-sm text-muted">Details publish only with client permission and verified results.</p>
                <dl className="mt-5 flex-1 space-y-3.5 text-sm">
                  {["Challenge", "Approach", "Verified results"].map((label) => (
                    <div key={label} className="grid grid-cols-[7.5rem_1fr] items-center gap-3">
                      <dt className="font-medium text-charcoal/80">{label}</dt>
                      <dd>
                        <span className="sr-only">Pending client approval</span>
                        <span aria-hidden className="block h-2 rounded-full bg-offwhite" />
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul aria-label="Services" className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {item.services.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-teal">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/** Abstract covers — decorative, no imagery implying real clients. */
function Cover({ variant }: { variant: number }) {
  return (
    <svg aria-hidden viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
      <rect width="400" height="250" fill="#073F40" />
      <g stroke="#fff" strokeOpacity=".06">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 40} 0 V250`} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 40} H400`} />
        ))}
      </g>
      {variant === 0 && (
        <>
          <path d="M0 210 C 80 200, 120 170, 180 150 S 300 80, 400 40" stroke="#F4C542" strokeWidth="3" fill="none" />
          <path d="M0 210 C 80 200, 120 170, 180 150 S 300 80, 400 40 V250 H0 Z" fill="#F4C542" fillOpacity=".08" />
          <circle cx="300" cy="86" r="7" fill="#F4C542" />
        </>
      )}
      {variant === 1 && (
        <>
          <circle cx="200" cy="125" r="70" fill="none" stroke="#fff" strokeOpacity=".15" />
          <circle cx="200" cy="125" r="44" fill="none" stroke="#F4C542" strokeOpacity=".5" strokeDasharray="4 6" />
          <circle cx="200" cy="125" r="18" fill="#F4C542" />
          {[[90, 60], [320, 70], [100, 200], [310, 190]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <path d={`M200 125 L${x} ${y}`} stroke="#fff" strokeOpacity=".2" />
              <rect x={x - 18} y={y - 11} width="36" height="22" rx="6" fill="#0A4A4B" stroke="#fff" strokeOpacity=".2" />
            </g>
          ))}
        </>
      )}
      {variant === 2 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={70 + i * 70} y={60 + (i % 2) * 20} width="54" height="130" rx="10" fill="#fff" fillOpacity={0.06 + i * 0.03} stroke="#fff" strokeOpacity=".12" />
          ))}
          <rect x="280" y="80" width="54" height="130" rx="10" fill="#F4C542" fillOpacity=".9" />
        </>
      )}
    </svg>
  );
}
