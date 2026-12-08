import { ArrowRight, MessageCircle } from "lucide-react";
import { home } from "@/data/home";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TrackedLink } from "@/components/ui/tracked-link";
import { whatsappUrl } from "@/lib/links";

/** Section 9 — Final CTA (handoff §4). Reused at the end of inner pages. */
export function FinalCta({
  title = home.finalCta.title,
  body = home.finalCta.body,
  placement = "final_cta",
}: {
  title?: string;
  body?: string;
  placement?: string;
}) {
  return (
    <section aria-labelledby={`${placement}-title`} className="relative isolate overflow-hidden bg-teal py-20 text-white lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
        <div className="absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="absolute top-1/2 left-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />
        <div className="absolute top-1/2 left-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(244_197_66/0.1),transparent)]" />
      </div>

      <Reveal className="container-page flex flex-col items-center text-center">
        <h2 id={`${placement}-title`} className="max-w-4xl text-h2 font-bold text-white">
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-lead text-white/75">{body}</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <TrackedLink
            href="/contact#enquiry"
            event="book_call_click"
            eventParams={{ placement }}
            className={buttonVariants({ size: "lg" })}
          >
            {home.finalCta.cta}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
          </TrackedLink>
          <TrackedLink
            href={whatsappUrl()}
            event="whatsapp_click"
            eventParams={{ placement }}
            className={buttonVariants({ variant: "outline-light", size: "lg" })}
          >
            <MessageCircle aria-hidden className="size-4" />
            Chat on WhatsApp
          </TrackedLink>
        </div>
      </Reveal>
    </section>
  );
}
