"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type TrackedLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  event: AnalyticsEvent;
  eventParams?: Record<string, unknown>;
};

/**
 * Link that pushes an analytics event on click (handoff §14.2).
 * External, mailto: and tel: links render a plain <a>; internal links use next/link.
 */
export function TrackedLink({ href, event, eventParams, onClick, children, ...rest }: TrackedLinkProps) {
  const handleClick: ComponentProps<"a">["onClick"] = (e) => {
    track(event, eventParams);
    onClick?.(e);
  };

  const isExternal = /^https?:\/\//.test(href);
  if (isExternal || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        onClick={handleClick}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
