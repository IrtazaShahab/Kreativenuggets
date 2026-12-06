import { site } from "@/data/site";

/** WhatsApp click-to-chat URL with the approved prefilled message (handoff §10.5). */
export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mailtoUrl = `mailto:${site.contact.email}`;
export const telUrl = `tel:${site.contact.phoneE164}`;

/**
 * Where "Book a Strategy Call" CTAs point.
 * PLACEHOLDER: until a booking provider is confirmed, CTAs route to the
 * enquiry section of the contact page, which explains booking is coming soon.
 */
export const bookingHref = site.bookingUrl ?? "/contact?intent=strategy-call#enquiry";
export const isBookingPlaceholder = site.bookingUrl === null;
