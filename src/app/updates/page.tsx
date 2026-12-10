import type { Metadata } from "next";
import { UpdateExplorerHubClient } from "@/components/UpdateExplorerHubClient";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { DOCUMENT_LIFECYCLES } from "@/data/documentUpdates";
import { DOCUMENT_LIFECYCLES_HI } from "@/data/documentUpdatesHi";
import { buildPageMetadata } from "@/lib/seo";

const baseMeta = buildPageMetadata({
  title: "Document Update & Lifecycle Explorer | Sarkaar Saathi",
  description:
    "Explore verified Indian government rules for updating Aadhaar photo, mobile number, address, PAN corrections, Voter ID replacement, Driving Licence renewal, and certificate corrections.",
  path: "/updates",
});

export const metadata: Metadata = {
  ...baseMeta,
  keywords: [
    "Update Aadhaar Photo",
    "Change Mobile in Aadhaar",
    "Correct Name in PAN",
    "Renew Driving Licence",
    "Lost Voter ID Replacement",
    "Document Lifecycle India",
    "Sarkaar Saathi Updates",
  ],
};

export default function UpdatesPage() {
  const updateCounts = Object.fromEntries(
    Object.entries(DOCUMENT_LIFECYCLES).map(([slug, bundle]) => [
      slug,
      bundle.updateOptions.length,
    ])
  );

  return (
    <UpdateExplorerHubClient
      summaries={DOCUMENT_SUMMARIES}
      updateCounts={updateCounts}
      initialBundle={DOCUMENT_LIFECYCLES["aadhaar-card"]}
      initialBundleHi={DOCUMENT_LIFECYCLES_HI["aadhaar-card"]}
    />
  );
}
