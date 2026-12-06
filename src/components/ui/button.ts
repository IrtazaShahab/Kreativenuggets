import { cn } from "@/lib/utils";

/**
 * Button styles (shadcn-style variants without the runtime dependency).
 * Handoff §2.4: primary = golden yellow with deep teal text; secondary =
 * transparent/white with teal border/text depending on the section.
 */
const base =
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo select-none disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-gold text-teal shadow-[0_1px_0_0_rgb(255_255_255/0.35)_inset] hover:bg-[#f7d064] hover:shadow-[0_10px_30px_-12px_rgb(244_197_66/0.7)] active:translate-y-px",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "outline-dark":
    "border border-teal/25 bg-white text-teal hover:border-teal hover:bg-offwhite",
  dark: "bg-teal text-white hover:bg-teal-800",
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
