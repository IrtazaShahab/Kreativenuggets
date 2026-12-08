"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { services } from "@/data/services";
import { BookCallButton } from "@/components/ui/book-call-button";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

/**
 * True once the page has scrolled more than 16px. Watches a small
 * sentinel at the top of the document with an IntersectionObserver instead
 * of a scroll listener, so scrolling never runs code or forces a layout read.
 */
function useScrolled() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);
  return [scrolled, sentinelRef] as const;
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, sentinelRef] = useScrolled();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Every page opens with a dark teal hero, so the header is transparent with
  // light text at the top and turns solid once the user scrolls.
  const solid = scrolled || servicesOpen;

  return (
    <>
      {/* Scroll sentinel: 16px tall at the very top of the document (see useScrolled). */}
      <div ref={sentinelRef} aria-hidden className="pointer-events-none absolute top-0 left-0 h-4 w-px" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
          // Solid white on phones and tablets; the frosted backdrop blur (which
          // re-filters content on every scroll frame) is kept for desktop only.
          solid
            ? "surface-light border-b border-line bg-white shadow-[0_8px_30px_-20px_rgb(7_63_64/0.35)] lg:bg-white/95 lg:backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Wordmark tone={solid ? "light" : "dark"} preload />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.href}>
                    <ServicesDropdown
                      solid={solid}
                      active={isActive(pathname, item.href)}
                      open={servicesOpen}
                      setOpen={setServicesOpen}
                    />
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={cn(navLinkClass(solid), isActive(pathname, item.href) && activeClass(solid))}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <BookCallButton placement="header" size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
                solid ? "text-teal hover:bg-offwhite" : "text-white hover:bg-white/10",
              )}
            >
              <Menu className="size-5.5" aria-hidden />
            </button>
          </div>
        </div>

        <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} />
      </header>
    </>
  );
}

const navLinkClass = (solid: boolean) =>
  cn(
    "relative inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors",
    solid ? "text-charcoal/80 hover:text-teal" : "text-white/80 hover:text-white",
  );
const activeClass = (solid: boolean) =>
  cn(
    "after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:bg-gold",
    solid ? "text-teal" : "text-white",
  );

function ServicesDropdown({
  solid,
  active,
  open,
  setOpen,
}: {
  solid: boolean;
  active: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const close = useCallback(
    (refocus = false) => {
      setOpen(false);
      if (refocus) buttonRef.current?.focus();
    },
    [setOpen],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={cn(navLinkClass(solid), active && activeClass(solid))}
      >
        Services
        <ChevronDown
          aria-hidden
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 w-[min(46rem,calc(100vw-4rem))] -translate-x-1/2 pt-3"
      >
        <div className="overflow-hidden rounded-card border border-line bg-white shadow-[0_30px_60px_-30px_rgb(7_63_64/0.45)]">
          <ul className="grid grid-cols-2 gap-1 p-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  onClick={() => close()}
                  className="group flex gap-3.5 rounded-lg p-3 transition-colors hover:bg-offwhite"
                >
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal/5 text-teal transition-colors group-hover:bg-teal group-hover:text-gold">
                    <s.icon className="size-4.5" aria-hidden strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.9375rem] font-semibold text-teal">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
                      {s.headline}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-line bg-offwhite px-6 py-3.5">
            <p className="text-sm text-muted">Human-led strategy. AI-powered execution.</p>
            <Link
              href="/services"
              onClick={() => close()}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal"
            >
              View all services
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
