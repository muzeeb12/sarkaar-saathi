import { PrivacyClient } from "@/components/PrivacyClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy & Disclosures | Sarkaar Saathi",
  description:
    "How Sarkaar Saathi handles data in this independent citizen-guidance prototype, including zero PII collection and external portal disclosures.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PrivacyClient />;
}
