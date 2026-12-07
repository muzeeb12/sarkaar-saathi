import { Suspense } from "react";
import { SmartChecklistClient } from "@/components/SmartChecklistClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Smart Document Checklist | Sarkaar Saathi",
  description:
    "Generate a state and district readiness checklist for Indian government certificates on this independent citizen-guidance platform.",
  path: "/checklist",
});

async function ChecklistLoader({
  searchParams,
}: {
  searchParams: Promise<{ doc?: string }>;
}) {
  const params = await searchParams;
  return (
    <SmartChecklistClient
      initialDocSlug={typeof params.doc === "string" ? params.doc : undefined}
    />
  );
}

export default function ChecklistPage({
  searchParams,
}: {
  searchParams: Promise<{ doc?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-pulse">
          <div className="h-44 rounded-3xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <ChecklistLoader searchParams={searchParams} />
    </Suspense>
  );
}
