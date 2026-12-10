import { OfficeLocatorClient } from "@/components/OfficeLocatorClient";
import { OFFICES } from "@/data/offices";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Government Office Locator | Sarkaar Saathi",
  description:
    "Explore sample demonstration entries for MeeSeva Centres, Tahsildar Offices, MROs, and District Collectorates on Sarkaar Saathi.",
  path: "/offices",
});

export default function OfficesPage() {
  return <OfficeLocatorClient offices={OFFICES} />;
}
