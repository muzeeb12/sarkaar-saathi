import type { Metadata } from "next";
import { SchemeFinderClient } from "@/components/SchemeFinderClient";
import { SCHEME_CATEGORIES, SCHEMES } from "@/data/schemes";
import { buildPageMetadata } from "@/lib/seo";

const baseMeta = buildPageMetadata({
  title: "Government Scheme Finder | Sarkaar Saathi",
  description:
    "Discover verified Central and Andhra Pradesh government welfare schemes across 10 citizen categories with non-sensitive eligibility checking and official .gov.in portal links.",
  path: "/schemes",
});

export const metadata: Metadata = {
  ...baseMeta,
  keywords: [
    "Government Scheme Finder India",
    "Andhra Pradesh Welfare Schemes",
    "PM-KISAN Eligibility",
    "NSP Scholarship Portal",
    "NTR Bharosa Pension",
    "Annadata Sukhibhava",
    "PMAY Housing Scheme",
  ],
};

export default function SchemesPage() {
  return <SchemeFinderClient schemes={SCHEMES} categories={SCHEME_CATEGORIES} />;
}
