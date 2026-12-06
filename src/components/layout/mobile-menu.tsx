"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Mail, MessageCircle, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { BookCallButton } from "@/components/ui/book-call-button";
import { TrackedLink } from "@/components/ui/tracked-link";
import { Wordmark } from "@/components/ui/wordmark";
import { mailtoUrl, whatsappUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

/** Accessible full-screen mobile navigation (handoff §11). */
export function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel) return;
      // Keep focus inside the dialog.
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  // Portal: the header uses backdrop-filter, which would otherwise become the
  // containing block for this fixed-position dialog.
  return createPortal(
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="surface-light fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
    >
      <div className="container-page flex h-18 shrink-0 items-center justify-between border-b border-line">
        <Wordmark />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex size-11 items-center justify-center rounded-full text-teal hover:bg-offwhite"
        >
          <X className="size-5.5" aria-hidden />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-page flex-1 py-4">
        <ul className="divide-y divide-line">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            if (item.children) {
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "flex w-full items-center justify-between py-4 font-display text-xl font-semibold",
                      active ? "text-teal" : "text-charcoal",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={cn("size-5 text-muted transition-transform", servicesOpen && "rotate-180")}
                    />
                  </button>
                  <ul id="mobile-services" hidden={!servicesOpen} className="grid gap-0.5 pb-4">
                    <li>
                      <Link
                        href="/services"
                        onClick={onClose}
                        className="block rounded-lg px-3 py-2.5 text-[0.9375rem] font-semibold text-teal hover:bg-offwhite"
                      >
                        All services
                      </Link>
                    </li>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-2.5 text-[0.9375rem] text-charcoal/80 hover:bg-offwhite hover:text-teal"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 font-display text-xl font-semibold",
                    active ? "text-teal" : "text-charcoal",
                  )}
                >
                  {item.label}
                  {active && <span aria-hidden className="size-1.5 rounded-full bg-gold" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="container-page shrink-0 border-t border-line bg-offwhite py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <BookCallButton placement="mobile_menu" size="lg" className="w-full" />
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <TrackedLink
            href={whatsappUrl()}
            event="whatsapp_click"
            eventParams={{ placement: "mobile_menu" }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white font-medium text-teal"
          >
            <MessageCircle className="size-4" aria-hidden /> WhatsApp
          </TrackedLink>
          <TrackedLink
            href={mailtoUrl}
            event="email_click"
            eventParams={{ placement: "mobile_menu" }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white font-medium text-teal"
            aria-label={`Email ${site.contact.email}`}
          >
            <Mail className="size-4" aria-hidden /> Email
          </TrackedLink>
        </div>
      </div>
    </div>,
    document.body,
  );
}
