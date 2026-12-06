import { MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/ui/tracked-link";
import { whatsappUrl } from "@/lib/links";

/**
 * Floating WhatsApp action (handoff §10.5). Sits above the safe-area inset so
 * it never covers mobile browser controls; the label expands on hover/focus.
 */
export function WhatsAppFloat() {
  return (
    <TrackedLink
      href={whatsappUrl()}
      event="whatsapp_click"
      eventParams={{ placement: "floating_button" }}
      aria-label="Chat with Kreative Nuggets on WhatsApp (opens in a new tab)"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-14 items-center gap-0 rounded-full bg-[#25D366] pr-4 pl-4 text-[#073F40] shadow-[0_12px_30px_-10px_rgb(4_42_43/0.6)] ring-1 ring-black/5 transition-[gap,padding,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:gap-2.5 hover:pr-5 focus-visible:gap-2.5 focus-visible:pr-5 sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      <MessageCircle aria-hidden className="size-6 shrink-0" strokeWidth={2} />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-300 ease-out-expo group-hover:max-w-40 group-focus-visible:max-w-40">
        Chat on WhatsApp
      </span>
    </TrackedLink>
  );
}
