import { ServicesHubHeader } from "@/components/PageHeaders";
import { LifeEventsSection } from "@/components/LifeEventsSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Citizen Services & Life Events | Sarkaar Saathi",
  description:
    "Explore Indian citizen document guides organized by 9 life stages and 10 public service domains on Sarkaar Saathi.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      <ServicesHubHeader />
      <LifeEventsSection />
      <CategoriesSection />
    </div>
  );
}
