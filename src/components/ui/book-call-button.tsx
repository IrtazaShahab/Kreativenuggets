import { ArrowRight } from "lucide-react";
import { bookingHref } from "@/lib/links";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";
import { TrackedLink } from "./tracked-link";

/**
 * "Book a Strategy Call" CTA (handoff §10.6).
 * PLACEHOLDER destination until the booking provider is confirmed — see src/lib/links.ts.
 */
export function BookCallButton({
  placement,
  label = "Book a Strategy Call",
  variant = "primary",
  size = "md",
  className,
}: {
  placement: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <TrackedLink
      href={bookingHref}
      event="book_call_click"
      eventParams={{ placement }}
      className={buttonVariants({ variant, size, className })}
    >
      {label}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
      />
    </TrackedLink>
  );
}
