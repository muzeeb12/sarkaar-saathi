"use client";

import Link from "next/link";
import {
  DocumentGuide,
  DocumentLifecycleBundle,
  DocumentLifecycleHiBundle,
} from "@/types/portal";
import { usePortal } from "@/context/PortalContext";
import { mapDocumentGuideForLanguage } from "@/lib/documentLocalization";
import { pickLocalized } from "@/lib/i18n";
import { ModeBadge, DemoBadge } from "./StatusBadge";
import { FaqAccordion } from "./FaqAccordion";
import { DocumentLifecycleAndUpdates } from "./DocumentLifecycleAndUpdates";
import {
  ArrowLeft,
  Bookmark,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  ExternalLink,
  FileCheck,
  Files,
  Home,
  IndianRupee,
  Info,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Users,
} from "lucide-react";

export function DocumentDetailClient({
  doc,
  lifecycle,
  lifecycleHi,
}: {
  doc: DocumentGuide;
  lifecycle?: DocumentLifecycleBundle;
  lifecycleHi?: DocumentLifecycleHiBundle;
}) {
  const { language, t, demoUser, toggleSavedDoc } = usePortal();
  const isSaved = demoUser?.savedDocs.includes(doc.slug) ?? false;
  const localizedDoc = mapDocumentGuideForLanguage(doc, language);
  const {
    whatIsIt,
    whyRequired,
    whoIsEligible,
    whereToApply,
    canApplyExplanation,
    requiredDocuments: requiredDocs,
    originalsToCarry: originals,
    photocopySummary,
    applicationFeeAmount: feeAmount,
    applicationFeeNote: feeNote,
    processingDuration,
    processingNote,
    applicationProcedure: procedures,
    faqs,
  } = localizedDoc;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/documents"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.common.backToDirectory}
        </Link>
        <div className="flex items-center gap-2">
          <DemoBadge label={t.detail.informationalPrototypeBadge} />
        </div>
      </div>

      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
                {pickLocalized(language, doc.categoryLabel, doc.categoryLabelTe, doc.categoryLabelHi)}
              </span>
              <ModeBadge mode={doc.mode} />
              {doc.featuredDeepGuide && (
                <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-[#9A3412]">
                  {t.detail.detailedGuideBadge}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}
            </h1>
            {language !== "en" && (
              <p className="mt-1 text-sm font-semibold text-slate-600">{doc.name}</p>
            )}
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {pickLocalized(language, doc.shortDescription, doc.shortDescriptionTe, doc.shortDescriptionHi)}
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-600">
              {t.detail.issuingAuthority}{" "}
              <span className="text-[#0B1F3A]">
                {pickLocalized(language, doc.issuingAuthority, doc.issuingAuthorityTe, doc.issuingAuthorityHi)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleSavedDoc(doc.slug)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                isSaved
                  ? "border-[#B45309] bg-orange-50 text-[#0B1F3A]"
                  : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Bookmark
                aria-hidden="true"
                className={`h-4 w-4 ${isSaved ? "fill-[#FF9933] text-[#B45309]" : ""}`}
              />
              {isSaved ? t.detail.saved : t.detail.saveGuide}
            </button>
            <a
              href={doc.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] transition"
            >
              <span>{t.common.officialPortal}</span>
              <ExternalLink className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left 8 Columns: All 13 Structured Sections */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. What is this document? */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {t.detail.sec1}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {whatIsIt}
            </p>
          </section>

          {/* 2. Why is it required? */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {t.detail.sec2}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {whyRequired.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Who is eligible? */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                {t.detail.sec3}
              </h2>
            </div>
            <ul className="mt-3 space-y-2.5">
              {whoIsEligible.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4 & 5. Where can you apply & Can you apply from home? */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {t.detail.sec4}
                </h2>
              </div>
              <ul className="mt-3 space-y-2.5">
                {whereToApply.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {t.detail.sec5}
                </h2>
              </div>
              <div className="mt-3">
                <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-[#0B1F3A]">
                  {t.detail.canApplyStatus[doc.canApplyFromHome.status]}
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {canApplyExplanation}
                </p>
              </div>
            </section>
          </div>

          {/* 6. Required documents */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {t.detail.sec6}
                </h2>
              </div>
              <DemoBadge label={t.detail.sampleVerifyLocally} />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {requiredDocs.map((req) => (
                <div
                  key={req.key}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{req.name}</p>
                    {req.note && (
                      <p className="text-xs text-slate-600">{req.note}</p>
                    )}
                    {req.isDemo && (
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider text-orange-900">
                        {t.detail.demoReference}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7 & 8. Originals to carry & Photocopy requirements */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                {t.detail.sec7}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {originals.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B1F3A] mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Files className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                    {t.detail.sec8}
                  </h2>
                </div>
                {doc.photocopyRequirements.isDemo && <DemoBadge />}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {photocopySummary}
              </p>
            </section>
          </div>

          {/* 9 & 10. Application Fees & Expected Processing Time */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                    {t.detail.sec9}
                  </h2>
                </div>
                {doc.applicationFees.isDemo && <DemoBadge />}
              </div>
              <p className="mt-3 text-base font-bold text-[#0B1F3A]">
                {feeAmount}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {feeNote}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#138808]" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                    {t.detail.sec10}
                  </h2>
                </div>
                {doc.processingTime.isDemo && <DemoBadge />}
              </div>
              <p className="mt-3 text-base font-bold text-[#0B1F3A]">
                {processingDuration}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {processingNote}
              </p>
            </section>
          </div>

          {/* 11. Application Procedure */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {t.detail.sec11}
            </h2>
            <div className="mt-4 space-y-4">
              {procedures.map((step, index) => (
                <div key={step.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-white">
                      {index + 1}
                    </div>
                    {index < procedures.length - 1 && (
                      <div className="mt-1 h-full w-0.5 bg-slate-200" aria-hidden="true" />
                    )}
                  </div>
                  <div className="pb-4">
                    <h3 className="text-sm font-bold text-[#0B1F3A] sm:text-base">
                      {step.stepTitle}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 12. Official Website */}
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {t.detail.sec12}
            </h2>
            <p className="mt-2 text-sm text-slate-700">
              {t.detail.officialSitePrompt}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-emerald-200">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0B1F3A]">
                  {doc.officialPortalName}
                </p>
                <p className="truncate text-xs font-mono text-slate-600">{doc.officialUrl}</p>
              </div>
              <a
                href={doc.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#138808] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition"
              >
                <span>{t.detail.visitOfficialSite}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 13. Frequently Asked Questions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-extrabold text-[#0B1F3A]">
              {t.detail.sec13}
            </h2>
            <FaqAccordion items={faqs} idPrefix={`doc-${doc.slug}`} variant="compact" />
          </section>

          {/* 14. Complete Document Lifecycle & Document Update Explorer */}
          {lifecycle && (
            <DocumentLifecycleAndUpdates
              bundle={lifecycle}
              bundleHi={lifecycleHi}
            />
          )}
        </div>

        {/* Right 4 Columns: Sticky Action Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                {t.detail.actionToolkit}
              </h2>

              <div className="mt-4 space-y-3">
                <Link
                  href={`/assistant?doc=${doc.slug}`}
                  className="flex w-full items-center justify-between rounded-xl bg-[#FF9933] px-4 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#f58a1f] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Bot className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                    {pickLocalized(
                      language,
                      "Ask Saathi AI About This Doc",
                      "సాథీ AI ని అడగండి",
                      "इस दस्तावेज़ के बारे में साथी AI से पूछें"
                    )}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href={`/journey?doc=${doc.slug}`}
                  className="flex w-full items-center justify-between rounded-xl border border-[#0B1F3A] bg-white px-4 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-slate-50 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                    {pickLocalized(
                      language,
                      "Start 7-Step Journey",
                      "7-అడుగుల ప్రయాణ గైడ్",
                      "7-चरणीय यात्रा शुरू करें"
                    )}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href={`/checklist?doc=${doc.slug}`}
                  className="flex w-full items-center justify-between rounded-xl bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#133158] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
                    {t.detail.openSmartChecklist}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>

                {lifecycle && (
                  <a
                    href="#update-explorer"
                    className="flex w-full items-center justify-between rounded-xl border border-orange-300 bg-orange-50 px-4 py-3 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                      {pickLocalized(
                        language,
                        `Update Existing Document (${lifecycle.updateOptions.length})`,
                        `పత్రాన్ని అప్‌డేట్ చేయండి (${lifecycle.updateOptions.length})`,
                        `दस्तावेज़ अपडेट करें (${lifecycle.updateOptions.length})`
                      )}
                    </span>
                    <span aria-hidden="true">↓</span>
                  </a>
                )}

                <Link
                  href="/offices"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-100 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#138808]" aria-hidden="true" />
                    {t.detail.findNearbyOffice}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>

                <a
                  href={doc.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <ExternalLink className="h-4 w-4 text-slate-600" aria-hidden="true" />
                    {doc.officialPortalName}
                  </span>
                </a>
              </div>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-amber-800 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{t.detail.prototypeNoticeTitle}</strong> {t.detail.prototypeNoticeBody}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Info className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                {t.detail.zeroDataTitle}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {t.detail.zeroDataBodyPrefix}{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5">.gov.in</code>{" "}
                {t.detail.zeroDataBodySuffix}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
