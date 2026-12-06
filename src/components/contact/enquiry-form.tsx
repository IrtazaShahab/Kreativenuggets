"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Check, Info, LoaderCircle, Mail, MessageCircle } from "lucide-react";
import { submitEnquiry } from "@/app/contact/actions";
import { site } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { readAttribution } from "@/lib/attribution";
import { whatsappUrl } from "@/lib/links";
import { cn } from "@/lib/utils";
import {
  budgetOptions,
  countryCodes,
  enquiryDefaults,
  enquirySchema,
  industryOptions,
  serviceOptions,
  type Enquiry,
  type EnquiryInput,
} from "@/lib/validation/enquiry";

type Outcome = "idle" | "preview" | "delivered" | "error";

const inputClass =
  "block h-12 w-full rounded-xl border border-line bg-white px-4 text-[0.9375rem] text-charcoal placeholder:text-muted/70 transition-[border-color,box-shadow] outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/10";

/** Enquiry form (handoff §10.3 / §10.4). */
export function EnquiryForm() {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [submitted, setSubmitted] = useState<Enquiry | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const honeypotId = useId();

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: enquiryDefaults,
    mode: "onTouched",
  });

  const selectedServices = useWatch({ control, name: "services" });

  const onSubmit = async (data: Enquiry, event?: React.BaseSyntheticEvent) => {
    const form = event?.target as HTMLFormElement | undefined;
    const companyFax = (form?.elements.namedItem("companyFax") as HTMLInputElement | null)?.value ?? "";
    try {
      const result = await submitEnquiry({ enquiry: data, attribution: readAttribution(), companyFax });
      if (result.status === "invalid") {
        for (const [field, messages] of Object.entries(result.fieldErrors)) {
          if (messages?.[0]) setError(field as keyof EnquiryInput, { message: messages[0] });
        }
        return;
      }
      setSubmitted(data);
      if (result.status === "delivered") {
        // Fire once, only after the server has accepted the enquiry (handoff §14.2).
        track("generate_lead", { lead_type: "enquiry_form" });
      }
      setOutcome(result.status === "delivered" ? "delivered" : result.status === "preview" ? "preview" : "error");
    } catch {
      setOutcome("error");
    }
  };

  // Move focus to the result/error message so screen-reader users hear it.
  useEffect(() => {
    if (outcome !== "idle") resultRef.current?.focus();
  }, [outcome]);

  if ((outcome === "preview" || outcome === "delivered") && submitted) {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="outline-none">
        {outcome === "delivered" ? (
          <ResultPanel tone="success" title="Enquiry received">
            Thank you for reaching out to Kreative Nuggets. We&apos;ve received your enquiry and will get back to you
            shortly.
          </ResultPanel>
        ) : (
          <PreviewResult data={submitted} onReset={() => setOutcome("idle")} />
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6" aria-describedby="form-preview-note">
      <p id="form-preview-note" className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-teal" />
        <span>
          <strong className="font-semibold text-teal">Preview website.</strong> Online submissions are not yet
          connected to email or CRM. Your details will be checked but not sent — you&apos;ll then be able to send
          them to us by WhatsApp or email.
        </span>
      </p>

      {outcome === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="outline-none">
          <ResultPanel tone="error" title="Something went wrong">
            We couldn&apos;t process your enquiry. Please try again, or contact us on WhatsApp or by email.
          </ResultPanel>
        </div>
      )}

      {/* Honeypot (spam protection) — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={honeypotId}>Leave this field empty</label>
        <input id={honeypotId} name="companyFax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message} required>
          {(p) => <input {...p} {...register("fullName")} autoComplete="name" className={inputClass} />}
        </Field>
        <Field label="Business email" error={errors.email?.message} required>
          {(p) => <input {...p} {...register("email")} type="email" autoComplete="email" inputMode="email" className={inputClass} />}
        </Field>

        <Field label="Phone / WhatsApp" error={errors.phone?.message ?? errors.countryCode?.message} required>
          {(p) => (
            <div className="flex gap-2">
              <select
                {...register("countryCode")}
                aria-label="Country code"
                className={cn(inputClass, "w-[7.25rem] shrink-0 px-3")}
              >
                {countryCodes.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.value === "other" ? "Other" : c.value}
                  </option>
                ))}
              </select>
              <input {...p} {...register("phone")} type="tel" autoComplete="tel-national" inputMode="tel" placeholder="Number" className={inputClass} />
            </div>
          )}
        </Field>
        <Field label="Company name" error={errors.company?.message} required>
          {(p) => <input {...p} {...register("company")} autoComplete="organization" className={inputClass} />}
        </Field>

        <Field label="Website URL" error={errors.website?.message} hint="Optional">
          {(p) => <input {...p} {...register("website")} type="url" inputMode="url" placeholder="example.com" autoComplete="url" className={inputClass} />}
        </Field>
        <Field label="Industry" error={errors.industry?.message} required>
          {(p) => (
            <select {...p} {...register("industry")} className={inputClass}>
              <option value="" disabled>
                Select your industry
              </option>
              {industryOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <fieldset aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="mb-3 text-sm font-semibold text-charcoal">
          Services required <span className="text-red-700" aria-hidden>*</span>
          <span className="sr-only"> (required)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => {
            const checked = selectedServices?.includes(s);
            return (
              <label
                key={s}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/20",
                  checked ? "border-teal bg-teal text-white" : "border-line bg-white text-charcoal/80 hover:border-teal/40",
                )}
              >
                <input type="checkbox" value={s} {...register("services")} className="sr-only" />
                {checked && <Check aria-hidden className="size-3.5 text-gold" strokeWidth={3} />}
                {s}
              </label>
            );
          })}
        </div>
        {errors.services?.message && <ErrorText id="services-error">{errors.services.message}</ErrorText>}
      </fieldset>

      <Field label="Monthly marketing budget" error={errors.budget?.message} hint="Optional">
        {(p) => (
          <select {...p} {...register("budget")} className={inputClass}>
            <option value="">Select a range</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field label="Business goals / project details" error={errors.details?.message} required>
        {(p) => (
          <textarea
            {...p}
            {...register("details")}
            rows={5}
            placeholder="Tell us about your business, goals and what you'd like to achieve."
            className={cn(inputClass, "h-auto min-h-36 resize-y py-3")}
          />
        )}
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
          <input
            type="checkbox"
            {...register("consent")}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-line accent-teal"
          />
          <span>
            I agree that Kreative Nuggets may use these details to respond to my enquiry, as described in the{" "}
            <a href="/privacy-policy" className="font-medium text-teal underline underline-offset-2">
              Privacy Policy
            </a>
            . <span className="text-muted/80">(Final consent wording pending legal review.)</span>
          </span>
        </label>
        {errors.consent?.message && <ErrorText id="consent-error">{errors.consent.message}</ErrorText>}
      </div>

      <button type="submit" disabled={isSubmitting} className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}>
        {isSubmitting ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            Checking your enquiry…
          </>
        ) : (
          <>
            Submit Your Project Enquiry
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------------- */

function Field({
  label,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (props: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string; "aria-required"?: boolean }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold text-charcoal">
        <span>
          {label}
          {required && (
            <>
              <span className="text-red-700" aria-hidden> *</span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        "aria-required": required || undefined,
      })}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-red-700">
      <AlertCircle aria-hidden className="size-4 shrink-0" />
      {children}
    </p>
  );
}

function ResultPanel({ tone, title, children }: { tone: "success" | "error" | "preview"; title: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-card border p-6 sm:p-8",
        tone === "success" && "border-teal/20 bg-teal/5",
        tone === "error" && "border-red-200 bg-red-50",
        tone === "preview" && "border-gold/50 bg-gold/10",
      )}
    >
      <h3 className="text-xl font-bold text-teal">{title}</h3>
      <div className="mt-2 leading-relaxed text-charcoal/80">{children}</div>
    </div>
  );
}

function PreviewResult({ data, onReset }: { data: Enquiry; onReset: () => void }) {
  const phone = data.countryCode === "other" ? data.phone : `${data.countryCode} ${data.phone}`;
  const summary = [
    "Hello Kreative Nuggets, I'd like to discuss my business requirements.",
    "",
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${phone}`,
    `Company: ${data.company}`,
    data.website && `Website: ${data.website}`,
    `Industry: ${data.industry}`,
    `Services: ${data.services.join(", ")}`,
    data.budget && `Monthly budget: ${data.budget}`,
    "",
    `Goals / details: ${data.details}`,
  ]
    .filter((l): l is string => typeof l === "string")
    .join("\n");

  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Project enquiry — ${data.company}`)}&body=${encodeURIComponent(summary)}`;

  return (
    <ResultPanel tone="preview" title="Preview mode — your enquiry has not been sent">
      <p>
        Your details look good, but online submissions aren&apos;t connected yet on this preview website, so nothing
        was delivered. Send the same details to the team directly:
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl(summary)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { placement: "enquiry_preview" })}
          className={buttonVariants({ variant: "dark" })}
        >
          <MessageCircle aria-hidden className="size-4" />
          Send via WhatsApp
        </a>
        <a
          href={mailto}
          onClick={() => track("email_click", { placement: "enquiry_preview" })}
          className={buttonVariants({ variant: "outline-dark" })}
        >
          <Mail aria-hidden className="size-4" />
          Send via email
        </a>
      </div>
      <button type="button" onClick={onReset} className="mt-5 text-sm font-medium text-teal underline underline-offset-2">
        Edit my details
      </button>
    </ResultPanel>
  );
}
