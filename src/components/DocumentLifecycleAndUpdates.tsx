"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  Globe,
  IndianRupee,
  Info,
  Layers,
  ListChecks,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import {
  resolveLocalizedOperationFields,
  resolveLocalizedUpdateOptionFields,
} from "@/lib/documentUpdatesLocalization";
import { useUpdateUiCopy } from "@/lib/useLazyHindiData";
import { useQueryParam } from "@/lib/useLocationSearch";
import {
  DocumentLifecycleBundle,
  DocumentLifecycleHiBundle,
  DocumentUpdateOption,
  LifecycleOperation,
  UpdatePermissionStatus,
} from "@/types/portal";

interface Props {
  bundle: DocumentLifecycleBundle;
  bundleHi?: DocumentLifecycleHiBundle;
  initialUpdateId?: string;
}

function getPermissionStyle(status: UpdatePermissionStatus): { badge: string } {
  switch (status) {
    case "Permitted":
      return {
        badge: "bg-emerald-50 text-emerald-900 border-emerald-300",
      };
    case "Permitted with Conditions":
      return {
        badge: "bg-amber-50 text-amber-950 border-amber-300",
      };
    case "Limited / Exception Only":
      return {
        badge: "bg-orange-50 text-[#9A3412] border-orange-300",
      };
    case "Not Permitted":
      return {
        badge: "bg-red-50 text-red-900 border-red-300",
      };
  }
}

export function DocumentLifecycleAndUpdates({
  bundle,
  bundleHi,
  initialUpdateId,
}: Props) {
  const { language } = usePortal();
  const copy = useUpdateUiCopy(language);

  const urlUpdateId = useQueryParam("update");

  const [userSelectedUpdateId, setUserSelectedUpdateId] = useState<string | null>(
    null
  );

  const validUrlUpdateId =
    urlUpdateId && bundle.updateOptions.some((opt) => opt.id === urlUpdateId)
      ? urlUpdateId
      : null;
  const validInitialId =
    initialUpdateId &&
    bundle.updateOptions.some((opt) => opt.id === initialUpdateId)
      ? initialUpdateId
      : null;

  const selectedUpdateId =
    userSelectedUpdateId ??
    validUrlUpdateId ??
    validInitialId ??
    bundle.updateOptions[0]?.id ??
    "";

  useEffect(() => {
    if (!validUrlUpdateId) return;
    const target = document.getElementById("update-explorer");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [validUrlUpdateId]);

  const activeUpdate: DocumentUpdateOption | undefined =
    bundle.updateOptions.find((u) => u.id === selectedUpdateId) ??
    bundle.updateOptions[0];

  const handleSelectFromLifecycle = (op: LifecycleOperation) => {
    if (!op.targetUpdateId) return;
    setUserSelectedUpdateId(op.targetUpdateId);
    const explorerEl = document.getElementById("update-explorer");
    if (explorerEl) {
      explorerEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-8">
      {/* SECTION A: COMPLETE DOCUMENT LIFECYCLE */}
      <section
        id="lifecycle-overview"
        aria-labelledby="lifecycle-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-white">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="lifecycle-heading"
                className="text-xl font-bold text-[#0B1F3A]"
              >
                {copy.lifecycle.sectionTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {copy.lifecycle.sectionSubtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-semibold text-[#0B1F3A]">
              {bundle.operations.length} {copy.lifecycle.applicableCountLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-medium text-emerald-900">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.lifecycle.verifiedLabel}: {bundle.lastVerified}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bundle.operations.map((op) => {
            const hasLinkedUpdate = Boolean(
              op.targetUpdateId &&
                bundle.updateOptions.some((u) => u.id === op.targetUpdateId)
            );
            const locOp = resolveLocalizedOperationFields(
              op,
              language,
              bundleHi?.operations[op.id]
            );
            return (
              <article
                key={op.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#0B1F3A]/40"
              >
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-[#0B1F3A]">
                      {copy.intentLabels[op.intentCategory]}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {op.mode}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">
                    {locOp.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {locOp.summary}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs text-slate-700">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-600">
                      {copy.lifecycle.feeLabel}:
                    </span>
                    <span className="text-right font-medium text-[#0B1F3A]">
                      {locOp.feeNote}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-600">
                      {copy.lifecycle.timelineLabel}:
                    </span>
                    <span className="text-right font-medium text-[#0B1F3A]">
                      {locOp.timelineNote}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {hasLinkedUpdate && (
                      <button
                        type="button"
                        onClick={() => handleSelectFromLifecycle(op)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1a3a66]"
                      >
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {copy.lifecycle.openUpdateBtn}
                      </button>
                    )}
                    <a
                      href={op.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-slate-50"
                      aria-label={`${op.portalName} (${copy.lifecycle.officialPortalBtn}, opens in new tab)`}
                    >
                      {op.portalName}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION B: DOCUMENT UPDATE EXPLORER */}
      {activeUpdate && (
        <section
          id="update-explorer"
          aria-labelledby="update-explorer-heading"
          className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF9933] text-[#0B1F3A]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="update-explorer-heading"
                  className="text-xl font-bold text-[#0B1F3A]"
                >
                  {copy.explorer.sectionTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {copy.explorer.sectionSubtitle}
                </p>
              </div>
            </div>
            <a
              href={bundle.officialSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
            >
              {bundle.officialSourceName}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Selectable Update Options */}
          <div className="mb-6">
            <p
              id="update-options-label"
              className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              {copy.explorer.selectOptionLabel} ({bundle.updateOptions.length})
            </p>
            <div
              role="tablist"
              aria-labelledby="update-options-label"
              className="flex flex-wrap gap-2"
            >
              {bundle.updateOptions.map((opt, idx) => {
                const isSelected = opt.id === activeUpdate.id;
                const locOpt = resolveLocalizedUpdateOptionFields(
                  opt,
                  language,
                  bundleHi?.updateOptions[opt.id]
                );
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    id={`update-tab-${opt.id}`}
                    aria-selected={isSelected}
                    aria-controls={isSelected ? `update-panel-${opt.id}` : undefined}
                    onClick={() => setUserSelectedUpdateId(opt.id)}
                    onKeyDown={(e) => {
                      const opts = bundle.updateOptions;
                      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        e.preventDefault();
                        const next = opts[(idx + 1) % opts.length];
                        setUserSelectedUpdateId(next.id);
                        document.getElementById(`update-tab-${next.id}`)?.focus();
                      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        e.preventDefault();
                        const prev = opts[(idx - 1 + opts.length) % opts.length];
                        setUserSelectedUpdateId(prev.id);
                        document.getElementById(`update-tab-${prev.id}`)?.focus();
                      }
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-left text-sm font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-sm"
                        : "border-slate-300 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-white"
                    }`}
                  >
                    <span>{locOpt.title}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-slate-200 text-slate-800"
                      }`}
                    >
                      {locOpt.shortTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Update Detail Panel */}
          {(() => {
            const locActive = resolveLocalizedUpdateOptionFields(
              activeUpdate,
              language,
              bundleHi?.updateOptions[activeUpdate.id]
            );
            return (
          <div
            role="tabpanel"
            id={`update-panel-${activeUpdate.id}`}
            aria-labelledby={`update-tab-${activeUpdate.id}`}
            className="space-y-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
          >
            {/* Header & 1. Permission Status */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                      getPermissionStyle(activeUpdate.permitted).badge
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.explorer.permissionHeading}:{" "}
                    {copy.explorer.permissionLabels[activeUpdate.permitted]}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1F3A]">
                    {activeUpdate.mode}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  {locActive.title}
                </h3>
              </div>

              <a
                href={activeUpdate.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1a3a66]"
              >
                {copy.explorer.visitPortalCta}: {activeUpdate.officialPortalName}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 6-Card Update Limits, Timelines & Fees Info Grid (Fields 7, 8, 9, 10, 11 + Waiting Period) */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                <Info className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                {copy.explorer.limitsGridHeading}
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <IndianRupee className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                      {copy.explorer.feesHeading}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        activeUpdate.feeVerified
                          ? "bg-emerald-50 text-emerald-900"
                          : "bg-amber-50 text-amber-950"
                      }`}
                    >
                      {activeUpdate.feeVerified
                        ? copy.explorer.verifiedBadge
                        : copy.explorer.verificationBadge}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {locActive.fees}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <Clock className="h-3.5 w-3.5 text-[#0B1F3A]" aria-hidden="true" />
                      {copy.explorer.processingHeading}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        activeUpdate.processingVerified
                          ? "bg-emerald-50 text-emerald-900"
                          : "bg-amber-50 text-amber-950"
                      }`}
                    >
                      {activeUpdate.processingVerified
                        ? copy.explorer.verifiedBadge
                        : copy.explorer.verificationBadge}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {locActive.processingTime}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Repeat className="h-3.5 w-3.5 text-emerald-800" aria-hidden="true" />
                    {copy.explorer.maxUpdatesHeading}
                  </span>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {locActive.maxPermittedUpdates}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <CalendarClock className="h-3.5 w-3.5 text-[#0B1F3A]" aria-hidden="true" />
                    {copy.explorer.waitingPeriodHeading}
                  </span>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {locActive.waitingPeriod}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                    {copy.explorer.restrictionsHeading}
                  </span>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {locActive.lifetimeOrTimeRestrictions}
                  </p>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amber-950">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-900" aria-hidden="true" />
                    {copy.explorer.exceptionsHeading}
                  </span>
                  <p className="text-sm font-medium text-amber-950">
                    {locActive.exceptionsAndSpecialConditions}
                  </p>
                </div>
              </div>
            </div>

            {/* Fields 2, 3, 4: Eligibility, Required Documents, Online/Offline Availability */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  {copy.explorer.eligibilityHeading}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {locActive.eligibility.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-slate-200 pt-3">
                  <h4 className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                    <Globe className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                    {copy.explorer.availabilityHeading}
                  </h4>
                  <p className="text-sm text-slate-700">
                    {locActive.availabilityNote}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                  <FileCheck2 className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                  {copy.explorer.requiredDocsHeading}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {locActive.requiredDocuments.map((docItem, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]"
                        aria-hidden="true"
                      />
                      <span>{docItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Field 5: Complete Step-by-Step Procedure */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                <ListChecks className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                {copy.explorer.stepsHeading}
              </h4>
              <ol className="space-y-2.5 text-sm text-slate-700">
                {locActive.steps.map(
                  (step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </li>
                  )
                )}
              </ol>
            </div>

            {/* Field 6: Official Government Portal & Source Attribution */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
              <div>
                <span className="font-bold text-[#0B1F3A]">
                  {copy.explorer.portalHeading}:{" "}
                </span>
                <a
                  href={activeUpdate.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
                >
                  {activeUpdate.officialPortalName}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <span className="mx-2 text-slate-400" aria-hidden="true">
                  |
                </span>
                <span>
                  {copy.lifecycle.sourceLabel}: {activeUpdate.officialSourceName}
                </span>
              </div>
              <span className="font-semibold text-emerald-900">
                {copy.lifecycle.verifiedLabel}: {activeUpdate.lastVerified}
              </span>
            </div>

            {/* Independent Disclaimer */}
            <p className="rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
              {copy.explorer.independentDisclaimer}
            </p>
          </div>
            );
          })()}
        </section>
      )}
    </div>
  );
}
