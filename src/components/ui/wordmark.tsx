import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Brand logo, linking home. Used by the header, mobile menu and footer.
 *
 * Renders the official logo from `site.logo` when it is configured, choosing
 * the variant for the background (`tone="dark"` = teal surfaces). Until the
 * file is supplied it falls back to a plain typographic stand-in: the logo is
 * never recreated by hand (handoff §2.5).
 */
export function Wordmark({
  tone = "light",
  size = "md",
  preload = false,
  className,
}: {
  tone?: "light" | "dark";
  /** md: header and mobile menu; lg: footer. */
  size?: "md" | "lg";
  /** Preload the image (above-the-fold header only). */
  preload?: boolean;
  className?: string;
}) {
  const logo = site.logo;

  if (logo) {
    const asset = tone === "dark" ? (logo.onDark ?? logo.onLight) : logo.onLight;
    return (
      <Link href="/" aria-label={`${site.name} — home`} className={cn("inline-flex shrink-0 items-center", className)}>
        <Image
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt=""
          preload={preload}
          // Height-driven sizing keeps the aspect ratio; max-width guards very wide marks.
          className={cn(
            "w-auto object-contain object-left",
            size === "lg" ? "h-11 max-w-[15rem] sm:h-12" : "h-8 max-w-[11rem] sm:h-9 sm:max-w-[13rem]",
          )}
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      data-placeholder="logo"
      className={cn(
        "inline-flex items-baseline gap-1 font-display leading-none font-bold tracking-[-0.03em] transition-colors",
        size === "lg" ? "text-2xl" : "text-[1.2rem]",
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
