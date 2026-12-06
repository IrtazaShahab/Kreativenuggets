import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { footerExplore, legalNav } from "@/data/navigation";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { TrackedLink } from "@/components/ui/tracked-link";
import { Wordmark } from "@/components/ui/wordmark";
import { EmailText } from "@/components/ui/email-text";
import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/links";

/** Global footer — Developer Handoff §11. */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-teal-900 text-white">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-page relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Wordmark tone="dark" className="text-2xl" />
            <p className="mt-5 font-display text-lg font-medium text-gold">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-white/60">
              {site.description}
            </p>
            <p className="mt-6 text-sm text-white/50">{site.supportingLine}</p>
          </div>

          <FooterColumn title="Explore" className="lg:col-span-2">
            {footerExplore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact" className="lg:col-span-3">
            <li>
              <TrackedLink
                href={mailtoUrl}
                event="email_click"
                eventParams={{ placement: "footer" }}
                className={`${linkClass} inline-flex items-start gap-2.5`}
              >
                <Mail aria-hidden className="mt-1 size-4 shrink-0 text-gold" />
                <span className="min-w-0"><EmailText email={site.contact.email} /></span>
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={telUrl}
                event="phone_click"
                eventParams={{ placement: "footer" }}
                className={`${linkClass} inline-flex items-center gap-2.5`}
              >
                <Phone aria-hidden className="size-4 shrink-0 text-gold" />
                {site.contact.phoneDisplay}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={whatsappUrl()}
                event="whatsapp_click"
                eventParams={{ placement: "footer" }}
                className={`${linkClass} inline-flex items-center gap-2.5`}
              >
                <MessageCircle aria-hidden className="size-4 shrink-0 text-gold" />
                Chat on WhatsApp
              </TrackedLink>
            </li>
            <li className="inline-flex items-start gap-2.5 text-[0.9375rem] text-white/65">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.contact.location}
            </li>
            <li className="pt-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">Follow</p>
              {site.socials.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-4">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                // PLACEHOLDER: approved social profile URLs pending from client (handoff §20).
                <p className="mt-2 text-sm text-white/45">Social profiles coming soon.</p>
              )}
            </li>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Kreative Nuggets. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

const linkClass = "text-[0.9375rem] text-white/65 transition-colors hover:text-white";

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">
        {title}
      </h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}
