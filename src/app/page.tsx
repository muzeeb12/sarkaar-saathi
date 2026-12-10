import { HeroSection } from "@/components/HeroSection";
import { QuickAccessSection } from "@/components/QuickAccessSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { LifeEventsSection } from "@/components/LifeEventsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PortalsAndFaqSection } from "@/components/PortalsAndFaqSection";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Sarkaar Saathi | An AI-Powered Citizen Services Guidance Platform",
  description:
    "Independent citizen-guidance prototype (not an official government website) for discovering Indian document procedures, smart checklists, and verified official portal links.",
  path: "/",
});

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sarkaar Saathi",
    url: siteUrl,
    description:
      "Independent informational citizen-guidance platform prototype for Indian government documentation and official portal links. Not affiliated with any government body.",
    inLanguage: ["en-IN", "te-IN", "hi-IN"],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
      <HeroSection />
      <QuickAccessSection />
      <CategoriesSection />
      <LifeEventsSection />
      <HowItWorksSection />
      <PortalsAndFaqSection />
    </div>
  );
}
