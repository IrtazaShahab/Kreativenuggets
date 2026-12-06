import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { InPreparation } from "@/components/sections/in-preparation";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Kreative Nuggets terms and conditions.",
  path: "/terms-and-conditions",
  noIndex: true,
});

// PLACEHOLDER — Terms & Conditions pending client/legal review (handoff §20).
export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" crumbs={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]} />
      <InPreparation title="Terms & Conditions pending legal review" links={[{ label: "Contact us", href: "/contact" }]}>
        <p>The Kreative Nuggets Terms &amp; Conditions are being prepared and reviewed.</p>
      </InPreparation>
    </>
  );
}
