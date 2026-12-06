import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { mailtoUrl, telUrl, whatsappUrl, isBookingPlaceholder } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { EmailText } from "@/components/ui/email-text";
import { TrackedLink } from "@/components/ui/tracked-link";
import type { AnalyticsEvent } from "@/lib/analytics";

export const metadata: Metadata = pageMetadata({
  title: "Contact Kreative Nuggets",
  absoluteTitle: true,
  description:
    "Let's talk about your next growth opportunity. Send a project enquiry, chat on WhatsApp or email the Kreative Nuggets team.",
  path: "/contact",
});

const channels: {
  icon: typeof Mail;
  label: string;
  value: React.ReactNode;
  href?: string;
  event?: AnalyticsEvent;
}[] = [
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us on WhatsApp", href: whatsappUrl(), event: "whatsapp_click" },
  { icon: Mail, label: "Email", value: <EmailText email={site.contact.email} />, href: mailtoUrl, event: "email_click" },
  { icon: Phone, label: "Phone", value: site.contact.phoneDisplay, href: telUrl, event: "phone_click" },
  { icon: MapPin, label: "Location", value: site.contact.location },
];

/** Contact page — copy from handoff §10.1, details from §10.2. */
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Next Growth Opportunity."
        intro={
          <p>
            Whether you&apos;re launching a new business, improving your existing marketing, or looking to scale
            customer acquisition, we&apos;d love to understand your goals.
          </p>
        }
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section id="enquiry" aria-labelledby="enquiry-title" className="surface-light bg-offwhite py-16 lg:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="rounded-card border border-line bg-white p-6 sm:p-10 lg:col-span-8">
            <h2 id="enquiry-title" className="text-2xl font-bold text-teal sm:text-3xl">
              Tell us about your project
            </h2>
            <p className="mt-2 mb-8 text-muted">Fields marked * are required.</p>
            <EnquiryForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-card bg-teal p-6 text-white sm:p-8">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold text-teal">
                <CalendarDays aria-hidden className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">Book a Strategy Call</h2>
              {isBookingPlaceholder ? (
                // PLACEHOLDER: booking provider/account pending (handoff §10.6).
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">
                  Online booking is coming soon. In the meantime, send an enquiry or message us on WhatsApp and
                  we&apos;ll arrange a call at a time that suits you.
                </p>
              ) : null}
            </div>

            <ul className="divide-y divide-line rounded-card border border-line bg-white">
              {channels.map((c) => {
                const content = (
                  <>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal/[0.06] text-teal">
                      <c.icon aria-hidden className="size-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{c.label}</span>
                      <span className="mt-0.5 block font-medium text-charcoal">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href && c.event ? (
                      <TrackedLink
                        href={c.href}
                        event={c.event}
                        eventParams={{ placement: "contact_page" }}
                        className="flex items-center gap-4 p-5 transition-colors hover:bg-offwhite"
                      >
                        {content}
                      </TrackedLink>
                    ) : (
                      <div className="flex items-center gap-4 p-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
