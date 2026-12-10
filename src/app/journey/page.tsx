import type { Metadata } from "next";
import { JourneyEngineClient } from "@/components/JourneyEngineClient";
import { getSaathiRuntimeStatus } from "@/lib/ai/saathiService";
import { buildPageMetadata } from "@/lib/seo";

const baseMeta = buildPageMetadata({
  title: "Smart Citizen Journey Engine | Sarkaar Saathi",
  description:
    "Describe any Indian government document objective in natural language to generate a trackable 7-step official journey powered by Saathi AI.",
  path: "/journey",
});

export const metadata: Metadata = {
  ...baseMeta,
  keywords: [
    "Smart Citizen Journey",
    "Lost PAN Card Steps",
    "Aadhaar Address Update Journey",
    "Apply Income Certificate Steps",
    "Sarkaar Saathi Journey",
  ],
};

export default function JourneyPage() {
  const status = getSaathiRuntimeStatus();
  return (
    <JourneyEngineClient
      initialRuntimeMode={status.mode}
      initialProviderName={status.providerName}
    />
  );
}
