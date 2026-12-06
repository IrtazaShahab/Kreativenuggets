"use server";

import { z } from "zod";
import { enquirySchema } from "@/lib/validation/enquiry";

export type EnquiryResult =
  | { status: "delivered" }
  | { status: "preview" }
  | { status: "invalid"; fieldErrors: Record<string, string[] | undefined> }
  | { status: "error"; message: string };

/**
 * Server-side enquiry handling (handoff §10.4).
 *
 * PREVIEW: validates on the server but does NOT deliver anywhere. Email/CRM
 * routing will be added once the client confirms the recipient, sending
 * configuration and CRM (handoff §20). Secrets will live in server-only env
 * vars. Add rate limiting (e.g. Upstash / Vercel KV) when delivery goes live.
 */
export async function submitEnquiry(payload: unknown): Promise<EnquiryResult> {
  const raw = (payload ?? {}) as Record<string, unknown>;

  // Honeypot: real users never fill this hidden field. Pretend success, do nothing.
  if (typeof raw.companyFax === "string" && raw.companyFax.length > 0) {
    return { status: "preview" };
  }

  const parsed = enquirySchema.safeParse(raw.enquiry);
  if (!parsed.success) {
    return { status: "invalid", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  // TODO(Milestone 5): deliver parsed.data + raw.attribution to email/CRM, then
  // return { status: "delivered" } so the client fires `generate_lead` once.
  return { status: "preview" };
}
