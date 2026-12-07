import { Suspense } from "react";
import { DocumentDirectoryClient } from "@/components/DocumentDirectoryClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Document Directory | Sarkaar Saathi",
  description:
    "Browse 18 Indian government document guides with eligibility, required proofs, and verified official portal links on this independent citizen-guidance platform.",
  path: "/documents",
});

async function DocumentsLoader({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  return (
    <DocumentDirectoryClient
      initialQuery={typeof params.q === "string" ? params.q : ""}
      initialCategory={typeof params.category === "string" ? params.category : "all"}
    />
  );
}

export default function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-pulse">
          <div className="h-44 rounded-3xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <DocumentsLoader searchParams={searchParams} />
    </Suspense>
  );
}
