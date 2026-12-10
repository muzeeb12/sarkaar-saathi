import type { Metadata } from "next";
import { SaathiAiClient } from "@/components/SaathiAiClient";
import { getSaathiRuntimeStatus } from "@/lib/ai/saathiService";
import { buildPageMetadata } from "@/lib/seo";

const baseMeta = buildPageMetadata({
  title: "Saathi AI — Intelligent Citizen Assistant | Sarkaar Saathi",
  description:
    "Ask Saathi AI natural-language questions about Indian government certificates, welfare schemes, Aadhaar/PAN updates, required documents, eligibility, and official portals in English, Telugu, or Hindi.",
  path: "/assistant",
});

export const metadata: Metadata = {
  ...baseMeta,
  keywords: [
    "Saathi AI",
    "Sarkaar Saathi Assistant",
    "Aadhaar Update Assistant",
    "Indian Government Services AI Guide",
    "Telugu Citizen Services Assistant",
    "Hindi Citizen Services Assistant",
  ],
};

export default function AssistantPage() {
  const status = getSaathiRuntimeStatus();
  return (
    <SaathiAiClient
      initialRuntimeMode={status.mode}
      initialProviderName={status.providerName}
    />
  );
}
