import { HowItWorksHeader } from "@/components/PageHeaders";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PortalsAndFaqSection } from "@/components/PortalsAndFaqSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "How It Works & FAQs | Sarkaar Saathi",
  description:
    "Learn how Sarkaar Saathi, an independent citizen-guidance platform, helps citizens prepare documentation and access official government portals safely.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <div>
      <HowItWorksHeader />
      <HowItWorksSection />
      <PortalsAndFaqSection />
    </div>
  );
}
