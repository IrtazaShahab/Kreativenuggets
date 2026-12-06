import { z } from "zod";
import { industries } from "@/data/industries";
import { services } from "@/data/services";

/** Enquiry form schema — fields from Developer Handoff §10.3. Shared by client and server. */

export const industryOptions = [...industries.map((i) => i.name), "Other"] as const;
export const serviceOptions = services.map((s) => s.title);

// PLACEHOLDER ranges — currency and bands to be confirmed by the client.
export const budgetOptions = [
  "Under US$1,000",
  "US$1,000 – 2,500",
  "US$2,500 – 5,000",
  "US$5,000 – 10,000",
  "US$10,000+",
  "Not sure yet",
] as const;

export const countryCodes = [
  { value: "+971", label: "UAE (+971)" },
  { value: "+92", label: "Pakistan (+92)" },
  { value: "+966", label: "Saudi Arabia (+966)" },
  { value: "+974", label: "Qatar (+974)" },
  { value: "+965", label: "Kuwait (+965)" },
  { value: "+973", label: "Bahrain (+973)" },
  { value: "+968", label: "Oman (+968)" },
  { value: "+44", label: "United Kingdom (+44)" },
  { value: "+1", label: "US / Canada (+1)" },
  { value: "+91", label: "India (+91)" },
  { value: "+61", label: "Australia (+61)" },
  { value: "other", label: "Other (include code)" },
] as const;

function isValidUrl(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid business email address.").max(200),
  countryCode: z.string().min(1, "Select a country code."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s()-]{5,18}$/, "Please enter a valid phone / WhatsApp number."),
  company: z.string().trim().min(1, "Please enter your company name.").max(160),
  website: z
    .string()
    .trim()
    .max(200)
    .refine((v) => v === "" || isValidUrl(v), "Please enter a valid website URL, e.g. example.com."),
  industry: z.string().refine((v) => (industryOptions as readonly string[]).includes(v), "Please select your industry."),
  services: z.array(z.string()).min(1, "Select at least one service."),
  budget: z.string(),
  details: z
    .string()
    .trim()
    .min(20, "Please share a little more about your goals (at least 20 characters).")
    .max(3000, "Please keep project details under 3,000 characters."),
  consent: z.boolean().refine((v) => v === true, "Please confirm you agree to be contacted about your enquiry."),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export const enquiryDefaults: EnquiryInput = {
  fullName: "",
  email: "",
  countryCode: "+971",
  phone: "",
  company: "",
  website: "",
  industry: "",
  services: [],
  budget: "",
  details: "",
  consent: false,
};
