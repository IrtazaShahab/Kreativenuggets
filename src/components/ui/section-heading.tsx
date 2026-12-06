import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase",
        tone === "dark" ? "text-gold" : "text-teal",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-px w-8", tone === "dark" ? "bg-gold/70" : "bg-gold")}
      />
      {children}
    </p>
  );
}

/**
 * Standard section header. `layout="split"` puts the body text beside the
 * heading on large screens, which keeps long H2s from feeling crowded.
 */
export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "light",
  layout = "stack",
  id,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  tone?: "light" | "dark";
  layout?: "stack" | "split";
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        layout === "split"
          ? "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12"
          : "max-w-3xl",
        className,
      )}
    >
      <div className={layout === "split" ? "lg:col-span-7" : undefined}>
        {eyebrow && (
          <Eyebrow tone={tone} className="mb-5">
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          id={id}
          className={cn("text-h2 font-bold", dark ? "text-white" : "text-teal")}
        >
          {title}
        </h2>
      </div>
      {(body || children) && (
        <div
          className={cn(
            layout === "split" ? "lg:col-span-5 lg:pb-1.5" : "mt-5",
            "text-lead",
            dark ? "text-white/70" : "text-muted",
          )}
        >
          {body && <p>{body}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
