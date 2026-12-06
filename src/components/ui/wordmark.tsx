import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import type { LogoAsset } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Official Kreative Nuggets logo, linking home. Used by the header, mobile
 * menu and footer.
 *
 * Both supplied files are opaque artwork on their own dark tile, so the same
 * files work on light and teal surfaces and are never recoloured. `tone` is
 * kept for API compatibility (callers pass the surface they sit on).
 *
 * variant: "full" = lockup; "mark" = kn monogram; "auto" = monogram on narrow
 * phones, lockup from the `sm` breakpoint up.
 */
export function Wordmark({
  size = "md",
  variant = "full",
  preload = false,
  className,
}: {
  tone?: "light" | "dark";
  /** md: header and mobile menu; lg: footer. */
  size?: "md" | "lg";
  variant?: "full" | "mark" | "auto";
  /** Preload the image (above-the-fold header only). */
  preload?: boolean;
  className?: string;
}) {
  const { full, mark } = site.logo;
  const fullLogo = (
    <LogoImage
      asset={full}
      preload={preload}
      sizes={size === "lg" ? "160px" : "128px"}
      className={cn("rounded-lg", size === "lg" ? "h-16" : "h-12", variant === "auto" && "hidden sm:block")}
    />
  );
  const markLogo = (
    <LogoImage
      asset={mark}
      preload={preload}
      sizes={size === "lg" ? "64px" : "48px"}
      className={cn(size === "lg" ? "h-14" : "h-11", variant === "auto" && "sm:hidden")}
    />
  );

  return (
    <Link href="/" aria-label={`${site.name} — home`} className={cn("inline-flex shrink-0 items-center", className)}>
      {variant !== "mark" && fullLogo}
      {variant !== "full" && markLogo}
    </Link>
  );
}

/**
 * Shows `asset.view` of the file at the box's height, keeping the file's
 * aspect ratio (the image is scaled uniformly, never stretched).
 */
function LogoImage({
  asset,
  sizes,
  preload,
  className,
}: {
  asset: LogoAsset;
  sizes: string;
  preload: boolean;
  className?: string;
}) {
  const view = asset.view ?? { x: 0, y: 0, width: asset.width, height: asset.height };
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden", className)}
      style={{
        aspectRatio: `${view.width} / ${view.height}`,
        borderRadius: asset.cornerRadius ? `${asset.cornerRadius * 100}%` : undefined,
      }}
    >
      <Image
        src={asset.src}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        alt=""
        preload={preload}
        className="absolute h-auto max-w-none object-contain"
        style={{
          width: `${(asset.width / view.width) * 100}%`,
          left: `${(-view.x / view.width) * 100}%`,
          top: `${(-view.y / view.height) * 100}%`,
        }}
      />
    </span>
  );
}
