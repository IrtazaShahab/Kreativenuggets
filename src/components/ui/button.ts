import { cn } from "@/lib/utils";

/**
 * Button styles (shadcn-style variants without the runtime dependency).
 * Handoff §2.4: primary = golden yellow with deep teal text; secondary =
 * transparent/white with teal border/text depending on the section.
 *
 * Hierarchy: the gold primary is the strongest element on any surface
 * (solid gold, bold dark text, warm glow); secondary variants stay quieter.
 */
const base =
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo select-none disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-gold font-bold text-teal-950 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.4),0_10px_28px_-14px_rgb(244_197_66/0.75)] hover:-translate-y-px hover:bg-[#f7d064] hover:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.45),0_16px_36px_-14px_rgb(244_197_66/0.9)] active:translate-y-0",
  "outline-light":
    "border border-white/30 text-white hover:border-white/70 hover:bg-white/[0.08]",
  "outline-dark":
    "border border-teal/30 bg-white text-teal hover:border-teal hover:bg-offwhite",
  dark: "bg-teal text-white shadow-[0_10px_28px_-16px_rgb(7_63_64/0.7)] hover:bg-teal-800",
} as const;

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
