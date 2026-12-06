import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { InPreparation } from "@/components/sections/in-preparation";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Kreative Nuggets privacy policy.",
  path: "/privacy-policy",
  noIndex: true,
});

// PLACEHOLDER — Privacy Policy pending client/legal review (handoff §20).
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <InPreparation title="Privacy Policy pending legal review" links={[{ label: "Contact us", href: "/contact" }]}>
        <p>
          The Kreative Nuggets Privacy Policy is being prepared and reviewed. For any privacy question in the
          meantime, please contact us.
        </p>
      </InPreparation>
    </>
  );
}
