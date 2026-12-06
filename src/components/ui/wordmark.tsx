import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * PLACEHOLDER wordmark.
 * The official logo files have not been supplied (handoff §2.5) and must not be
 * recreated. This is a plain typographic stand-in; replace it with the
 * approved SVG (light and dark variants) when received.
 */
export function Wordmark({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Kreative Nuggets — home"
      data-placeholder="logo"
      className={cn(
        "inline-flex items-baseline gap-1 font-display text-[1.2rem] leading-none font-bold tracking-[-0.03em] transition-colors",
        tone === "dark" ? "text-white" : "text-teal",
        className,
      )}
    >
      <span>Kreative</span>
      <span className="font-medium opacity-80">Nuggets</span>
      <span aria-hidden className="ml-0.5 inline-block size-1.5 rounded-full bg-gold" />
    </Link>
  );
}
