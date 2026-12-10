"use client";

import Link from "next/link";
import { ArrowUpRight, Fingerprint, CreditCard, IndianRupee, Award, Shield, Baby } from "lucide-react";
import { DOCUMENT_SUMMARIES, QUICK_ACCESS_SLUGS } from "@/data/documentSummaries";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";
import { ModeBadge } from "./StatusBadge";

function QuickIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "aadhaar-card":
      return <Fingerprint className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
    case "pan-card":
      return <CreditCard className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
    case "income-certificate":
      return <IndianRupee className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
    case "caste-certificate":
      return <Award className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
    case "ews-certificate":
      return <Shield className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
    default:
      return <Baby className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />;
  }
}

export function QuickAccessSection() {
  const { t, language } = usePortal();
  const quickDocs = QUICK_ACCESS_SLUGS.map((slug) =>
    DOCUMENT_SUMMARIES.find((d) => d.slug === slug)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
            {t.sections.mostRequestedTag}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
            {t.sections.quickAccessTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {t.sections.quickAccessSubtitle}
          </p>
        </div>
        <Link
          href="/documents"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#1d4477] transition"
        >
          <span>{t.sections.viewAll18}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {quickDocs.map((doc) => (
          <Link
            key={doc.slug}
            href={`/documents/${doc.slug}`}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_-6px_rgba(11,31,58,0.06)] hover:-translate-y-0.5 hover:border-[#0B1F3A]/40 hover:shadow-[0_12px_30px_-10px_rgba(11,31,58,0.12)] transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 group-hover:bg-[#0B1F3A]/8 transition">
                  <QuickIcon slug={doc.slug} />
                </div>
                <ModeBadge mode={doc.mode} />
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#0B1F3A] group-hover:text-[#1d4477] transition">
                {pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {pickLocalized(language, doc.shortDescription, doc.shortDescriptionTe, doc.shortDescriptionHi)}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-[#0B1F3A]">
              <span className="text-slate-600">
                {pickLocalized(language, doc.categoryLabel, doc.categoryLabelTe, doc.categoryLabelHi)}
              </span>
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                {t.common.viewDetails}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
