import { Suspense } from "react";
import { ReadinessCheckerClient } from "@/components/ReadinessCheckerClient";
import { READINESS_RULES } from "@/data/readinessRules";
import { SCHEMES } from "@/data/schemes";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Citizen Readiness Checker | Sarkaar Saathi",
  description:
    "Check eligibility criteria, proof prerequisites, missing documents, and official application channels before applying for Indian government documents or schemes.",
  path: "/readiness",
});

async function ReadinessLoader({
  searchParams,
}: {
  searchParams: Promise<{ target?: string }>;
}) {
  const params = await searchParams;
  return (
    <ReadinessCheckerClient
      rules={READINESS_RULES}
      schemes={SCHEMES}
      initialTargetId={
        typeof params.target === "string" ? params.target : undefined
      }
    />
  );
}

export default function ReadinessPage({
  searchParams,
}: {
  searchParams: Promise<{ target?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-pulse">
          <div className="h-48 rounded-3xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <ReadinessLoader searchParams={searchParams} />
    </Suspense>
  );
}
