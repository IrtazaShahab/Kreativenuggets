"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ListboxOption = { value: string; label: string };

/** Approximate tallest panel (multi-select header + 18rem list + footer). */
const PANEL_MAX_HEIGHT = 440;

type CommonProps = {
  /** Applied to the trigger so an external <label htmlFor> names it. */
  id: string;
  /** Accessible name for the popup list (usually the field label). */
  label: string;
  options: readonly ListboxOption[];
  placeholder: string;
  invalid?: boolean;
  required?: boolean;
  describedBy?: string;
  /** Use when the trigger has no visible <label>. */
  ariaLabel?: string;
  className?: string;
  panelClassName?: string;
  /** Text shown in the closed trigger for a selected option. Defaults to its label. */
  triggerText?: (option: ListboxOption) => string;
  onBlur?: () => void;
  /** Callback ref (e.g. React Hook Form's field.ref) so validation can focus the field. */
  buttonRef?: (node: HTMLButtonElement | null) => void;
};

type SingleProps = CommonProps & {
  multiple?: false;
  value: string;
  onChange: (value: string) => void;
};
type MultiProps = CommonProps & {
  multiple: true;
  value: string[];
  onChange: (value: string[]) => void;
};

/**
 * Brand-styled, accessible select — WAI-ARIA "select-only combobox" pattern.
 *
 * Focus always stays on the trigger (role="combobox"), which exposes the
 * highlighted option through aria-activedescendant.
 * Keyboard: ↓/↑/Enter/Space open; ↑/↓/Home/End move; Enter/Space select
 * (toggle in multi mode); typing jumps to a matching option; Escape closes;
 * Tab closes and moves on. Multi mode sets aria-multiselectable.
 */
export function Listbox(props: SingleProps | MultiProps) {
  const {
    id,
    label,
    options,
    placeholder,
    invalid,
    required,
    describedBy,
    ariaLabel,
    className,
    panelClassName,
    triggerText = (o) => o.label,
    onBlur,
    buttonRef,
  } = props;

  const multiple = props.multiple === true;
  const selected: string[] = multiple
    ? props.value
    : props.value
      ? [props.value]
      : [];

  const listId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [active, setActive] = useState(0);

  const optionId = (i: number) => `${listId}-opt-${i}`;

  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      buttonRef?.(node);
    },
    [buttonRef],
  );

  const openList = (startIndex?: number) => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      // Prefer opening downward (the page scrolls to reveal the panel); flip up
      // only when the document itself has no room below, e.g. at the page end.
      // The 96px allowance keeps a flipped panel clear of the fixed header.
      const roomBelow =
        document.documentElement.scrollHeight - (window.scrollY + rect.bottom);
      const roomAbove = rect.top - 96;
      setOpenUp(roomBelow < PANEL_MAX_HEIGHT && roomAbove > roomBelow);
    }
    const firstSelected = options.findIndex((o) => selected.includes(o.value));
    setActive(startIndex ?? (firstSelected >= 0 ? firstSelected : 0));
    setOpen(true);
  };

  const close = useCallback(() => setOpen(false), []);

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    if (props.multiple) {
      const next = props.value.includes(option.value)
        ? props.value.filter((v) => v !== option.value)
        : [...props.value, option.value];
      props.onChange(next);
    } else {
      props.onChange(option.value);
      close();
    }
  };

  const findByTypeahead = (key: string) => {
    const now = Date.now();
    const t = typeahead.current;
    t.text = now - t.at > 600 ? key.toLowerCase() : t.text + key.toLowerCase();
    t.at = now;
    const start = t.text.length === 1 ? active + 1 : active;
    for (let k = 0; k < options.length; k++) {
      const idx = (start + k) % options.length;
      if (options[idx].label.toLowerCase().startsWith(t.text)) return idx;
    }
    return -1;
  };

  // Keep the panel and the highlighted option in view (important on mobile).
  useEffect(() => {
    if (open) panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`${listId}-opt-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open, listId]);

  // Close on outside press.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open, close]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const printable =
      e.key.length === 1 &&
      e.key !== " " &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      } else if (printable) {
        const idx = findByTypeahead(e.key);
        openList(idx >= 0 ? idx : undefined);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        close();
        break;
      default:
        if (printable) {
          const idx = findByTypeahead(e.key);
          if (idx >= 0) setActive(idx);
        }
    }
  };

  const selectedOptions = options.filter((o) => selected.includes(o.value));
  const summary =
    selectedOptions.length === 0
      ? null
      : multiple && selectedOptions.length > 2
        ? `${selectedOptions.length} selected`
        : selectedOptions.map(triggerText).join(", ");

  return (
    <div
      ref={wrapperRef}
      className={className}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node)) {
          close();
          onBlur?.();
        }
      }}
    >
      {/* Anchor: the panel positions against the trigger, not the chip row below it */}
      <div className="relative">
        <button
          ref={setTriggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? optionId(active) : undefined}
          aria-invalid={invalid || undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy}
          aria-label={ariaLabel}
          onClick={() => (open ? close() : openList())}
          onKeyDown={onKeyDown}
          className={cn(
            "flex h-12 w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 text-left text-[0.9375rem] transition-[border-color,box-shadow] outline-none",
            "focus-visible:border-teal focus-visible:ring-4 focus-visible:ring-teal/15",
            open
              ? "border-teal ring-4 ring-teal/10"
              : "border-line hover:border-teal/40",
            invalid && !open && "border-red-600 focus-visible:ring-red-600/10",
          )}
        >
          <span
            className={cn(
              // w-0 + flex-1: long summaries truncate instead of widening the form grid.
              "w-0 min-w-0 flex-1 truncate",
              summary ? "text-charcoal" : "text-muted/80",
            )}
          >
            {summary ?? placeholder}
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-teal transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        </button>

        <div
          ref={panelRef}
          hidden={!open}
          // Keep focus on the trigger while interacting with the list.
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "absolute left-0 z-40 w-full min-w-full scroll-mt-24 scroll-mb-4 animate-dropdown-in overflow-hidden rounded-xl border border-white/10 bg-teal shadow-[0_28px_60px_-24px_rgb(4_42_43/0.7)]",
            openUp
              ? "bottom-full mb-2 origin-bottom"
              : "top-full mt-2 origin-top",
            panelClassName,
          )}
        >
          {multiple && (
            <p className="border-b border-white/10 px-4 pt-3 pb-2.5 text-xs font-medium text-white/60">
              Select all that apply
            </p>
          )}
          <ul
            id={listId}
            role="listbox"
            aria-label={label}
            aria-multiselectable={multiple || undefined}
            className="max-h-[min(18rem,50vh)] overflow-y-auto overscroll-contain p-1.5"
          >
            {options.map((option, i) => {
              const isSelected = selected.includes(option.value);
              const isActive = open && i === active;
              return (
                <li
                  key={option.value}
                  id={optionId(i)}
                  role="option"
                  aria-selected={isSelected}
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(i)}
                  className={cn(
                    "relative flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[0.9375rem] text-white/85 transition-colors select-none",
                    isActive && "bg-teal-card text-white",
                    isSelected && "font-semibold text-white",
                  )}
                >
                  {/* Highlight marker for the active (keyboard / pointer) option */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-2 left-0 w-0.5 rounded-full bg-gold transition-opacity",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {multiple && (
                    <span
                      aria-hidden
                      className={cn(
                        "inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                        isSelected
                          ? "border-gold bg-gold text-teal"
                          : "border-white/35",
                      )}
                    >
                      {isSelected && (
                        <Check className="size-3" strokeWidth={3.5} />
                      )}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">{option.label}</span>
                  {!multiple && isSelected && (
                    <Check
                      aria-hidden
                      className="size-4 shrink-0 text-gold"
                      strokeWidth={3}
                    />
                  )}
                </li>
              );
            })}
          </ul>
          {multiple && (
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-2.5">
              <span className="text-xs text-white/60">
                {selected.length} selected
              </span>
              <button
                type="button"
                tabIndex={-1}
                onClick={close}
                className="rounded-full bg-gold px-3.5 py-1.5 text-xs font-semibold text-teal transition-colors hover:bg-[#f7d064]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Multi-select: selected values as removable chips */}
      {multiple && selectedOptions.length > 0 && (
        <ul
          aria-label={`Selected: ${label}`}
          className="mt-3 flex flex-wrap gap-2"
        >
          {selectedOptions.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                onClick={() =>
                  props.multiple &&
                  props.onChange(props.value.filter((v) => v !== o.value))
                }
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-teal py-1.5 pr-2.5 pl-3.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-teal-card"
              >
                {o.label}
                <X
                  aria-hidden
                  className="size-3.5 text-gold"
                  strokeWidth={2.5}
                />
                <span className="sr-only">(remove)</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
