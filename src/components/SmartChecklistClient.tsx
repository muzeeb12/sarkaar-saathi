"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CHECKLIST_STATES,
  CHECKLIST_TEMPLATES,
  DISTRICTS_BY_STATE,
  getChecklistTemplateBySlug,
} from "@/data/checklists";
import { CHECKLIST_LABELS_TE } from "@/data/checklistsTe";
import {
  CHECKLIST_DEPT_HI,
  CHECKLIST_LABELS_HI,
  getChecklistStateNoteHi,
} from "@/data/checklistsHi";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";
import { useLocationSearch } from "@/lib/useLocationSearch";
import { Language } from "@/types/portal";
import { ModeBadge, DemoBadge } from "./StatusBadge";
import {
  AlertTriangle,
  Building2,
  CheckSquare,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  Files,
  Printer,
  RotateCcw,
  Square,
} from "lucide-react";

export function SmartChecklistClient({ initialDocSlug }: { initialDocSlug?: string }) {
  const { language, t } = usePortal();
  const locationSearch = useLocationSearch();
  const urlDocParam = useMemo(
    () => new URLSearchParams(locationSearch).get("doc")?.trim() || undefined,
    [locationSearch]
  );

  const initialTrimmed = (urlDocParam ?? initialDocSlug?.trim()) || undefined;
  const initialTemplate = initialTrimmed
    ? getChecklistTemplateBySlug(initialTrimmed)
    : CHECKLIST_TEMPLATES[0];

  const [selectedState, setSelectedState] = useState<string>(CHECKLIST_STATES[0]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>(
    DISTRICTS_BY_STATE[CHECKLIST_STATES[0]][0]
  );
  const [selectedDocSlug, setSelectedDocSlug] = useState<string>(
    initialTemplate?.docSlug ?? ""
  );

  // Active generated state (null docSlug when requested document has no checklist)
  const [generatedConfig, setGeneratedConfig] = useState<{
    state: string;
    district: string;
    docSlug: string | null;
    unavailableSlug?: string;
  }>({
    state: CHECKLIST_STATES[0],
    district: DISTRICTS_BY_STATE[CHECKLIST_STATES[0]][0],
    docSlug: initialTemplate ? initialTemplate.docSlug : null,
    unavailableSlug: initialTrimmed && !initialTemplate ? initialTrimmed : undefined,
  });
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  // Sync checklist selection strictly when URL query or Server Component prop changes
  // (e.g. Next.js navigation or browser Back/Forward), never overwriting manual user picks.
  const syncedNavRef = useRef<{
    locationSearch: string;
    initialDocSlug?: string;
  }>({
    locationSearch,
    initialDocSlug,
  });

  useEffect(() => {
    const prev = syncedNavRef.current;
    if (
      prev.locationSearch === locationSearch &&
      prev.initialDocSlug === initialDocSlug
    ) {
      return;
    }
    syncedNavRef.current = { locationSearch, initialDocSlug };

    const targetSlug = urlDocParam ?? initialDocSlug?.trim() ?? undefined;
    const nextTemplate = targetSlug
      ? getChecklistTemplateBySlug(targetSlug)
      : CHECKLIST_TEMPLATES[0];

    setSelectedDocSlug(nextTemplate?.docSlug ?? "");
    setGeneratedConfig((curr) => ({
      ...curr,
      docSlug: nextTemplate ? nextTemplate.docSlug : null,
      unavailableSlug: targetSlug && !nextTemplate ? targetSlug : undefined,
    }));
    setCheckedIds({});
  }, [locationSearch, urlDocParam, initialDocSlug]);

  const districtsForState = DISTRICTS_BY_STATE[selectedState] ?? ["District HQ"];

  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    const list = DISTRICTS_BY_STATE[newState] ?? ["District HQ"];
    setSelectedDistrict(list[0]);
    setGeneratedConfig((prev) => ({
      ...prev,
      state: newState,
      district: list[0],
    }));
  };

  const handleDistrictChange = (newDistrict: string) => {
    setSelectedDistrict(newDistrict);
    setGeneratedConfig((prev) => ({
      ...prev,
      district: newDistrict,
    }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDocSlug) {
      setGeneratedConfig({
        state: selectedState,
        district: selectedDistrict,
        docSlug: null,
        unavailableSlug: t.checklist.selectDocPlaceholder,
      });
      return;
    }
    const found = getChecklistTemplateBySlug(selectedDocSlug);
    setGeneratedConfig({
      state: selectedState,
      district: selectedDistrict,
      docSlug: found ? found.docSlug : null,
      unavailableSlug: found ? undefined : selectedDocSlug,
    });
    setCheckedIds({});
  };

  const template = useMemo(
    () =>
      generatedConfig.docSlug
        ? getChecklistTemplateBySlug(generatedConfig.docSlug)
        : undefined,
    [generatedConfig.docSlug]
  );

  const summary = template ? getDocumentSummaryBySlug(template.docSlug) : undefined;
  const displayDocName = template
    ? pickLocalized(language, template.docName, summary?.nameTe, summary?.nameHi)
    : "";
  const displayDept = template
    ? pickLocalized(
        language,
        template.department,
        summary?.issuingAuthorityTe,
        CHECKLIST_DEPT_HI[template.docSlug] ?? summary?.issuingAuthorityHi
      )
    : "";

  const allItems = useMemo(
    () =>
      template
        ? [
            ...template.requiredDocs,
            ...template.supportingDocs,
            ...template.originalsToCarry,
          ]
        : [],
    [template]
  );

  const completedCount = allItems.filter((item) => checkedIds[item.id]).length;
  const progressPercent =
    allItems.length > 0 ? Math.round((completedCount / allItems.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stateNote = template
    ? language === "te"
      ? template.stateNotesTe?.[generatedConfig.state] ??
        `నమూనా డెమో నియమం: ${generatedConfig.state} రాష్ట్ర రెవెన్యూ/పోర్టల్ నిబంధనలు వర్తిస్తాయి; ఖచ్చితమైన పత్రాల వివరాలను అధికారిక రాష్ట్ర పోర్టల్‌లో తనిఖీ చేయండి.`
      : language === "hi"
        ? getChecklistStateNoteHi(template.docSlug, generatedConfig.state)
        : template.stateNotes[generatedConfig.state] ??
          `Sample Demo Note: Standard ${generatedConfig.state} revenue/portal verification rules apply; verify exact local document norms on your state portal.`
    : "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]">
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {t.checklist.badge}
          </span>
          <DemoBadge label={t.checklist.ruleBadge} />
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
          {t.checklist.heading}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          {t.checklist.subtitle}
        </p>

        {/* Generator Form */}
        <form
          onSubmit={handleGenerate}
          className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 md:grid-cols-4 md:items-end"
        >
          <div>
            <label
              htmlFor="checklist-state-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.checklist.stateLabel}
            </label>
            <select
              id="checklist-state-select"
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              {CHECKLIST_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="checklist-district-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.checklist.districtLabel}
            </label>
            <select
              id="checklist-district-select"
              value={selectedDistrict}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              {districtsForState.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="checklist-document-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.checklist.docTypeLabel}
            </label>
            <select
              id="checklist-document-select"
              value={selectedDocSlug}
              onChange={(e) => setSelectedDocSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              <option value="" disabled>
                {t.checklist.selectDocPlaceholder}
              </option>
              {CHECKLIST_TEMPLATES.map((tpl) => {
                const tplSummary = getDocumentSummaryBySlug(tpl.docSlug);
                return (
                  <option key={tpl.docSlug} value={tpl.docSlug}>
                    {pickLocalized(language, tpl.docName, tplSummary?.nameTe, tplSummary?.nameHi)}
                  </option>
                );
              })}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex h-[42px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#133158] transition cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
            <span>{t.checklist.generateBtn}</span>
          </button>
        </form>
      </div>

      {/* Generated Checklist Output */}
      {!template ? (
        <div
          role="status"
          className="mt-8 rounded-3xl border border-amber-200 bg-amber-50/70 p-8 text-center animate-fade-in-up"
        >
          <AlertTriangle className="mx-auto h-9 w-9 text-amber-700" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-extrabold text-[#0B1F3A]">
            {t.checklist.unavailableTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-700">
            {t.checklist.unavailableDescPrefix}{" "}
            <span className="font-semibold">
              &ldquo;{generatedConfig.unavailableSlug ?? t.checklist.docTypeLabel}&rdquo;
            </span>
            . {t.checklist.unavailableDescSuffix}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/documents"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] transition"
            >
              {t.checklist.browseDirectoryBtn}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 animate-fade-in-up">
          {/* Left 8 cols: Interactive Checklist Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* Progress Header Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {generatedConfig.district}, {generatedConfig.state}
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0B1F3A]">
                    {displayDocName} — {t.checklist.readinessSuffix}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckedIds({})}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.reset}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.print}
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#0B1F3A]">
                    {completedCount} {t.checklist.itemsOf} {allItems.length} {t.checklist.itemsReady}
                  </span>
                  <span
                    className={
                      progressPercent === 100 ? "text-emerald-800" : "text-slate-700"
                    }
                  >
                    {progressPercent}{t.checklist.completeSuffix}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`${displayDocName} ${t.checklist.readinessSuffix}`}
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF9933] via-[#0B1F3A] to-[#138808] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 1. Required Documents */}
            <ChecklistGroup
              title={t.checklist.requiredTitle}
              icon={<FileCheck2 className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />}
              items={template.requiredDocs}
              checkedIds={checkedIds}
              language={language}
              onToggle={toggleItem}
            />

            {/* 2. Supporting Documents */}
            <ChecklistGroup
              title={t.checklist.supportingTitle}
              icon={<Files className="h-5 w-5 text-[#B45309]" aria-hidden="true" />}
              items={template.supportingDocs}
              checkedIds={checkedIds}
              language={language}
              onToggle={toggleItem}
            />

            {/* 3. Originals to Carry */}
            <ChecklistGroup
              title={t.checklist.originalsTitle}
              icon={<Building2 className="h-5 w-5 text-[#138808]" aria-hidden="true" />}
              items={template.originalsToCarry}
              checkedIds={checkedIds}
              language={language}
              onToggle={toggleItem}
            />
          </div>

          {/* Right 4 cols: Department & Official Link Summary */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {t.checklist.onlineAvailability}
                </span>
                <ModeBadge mode={template.onlineAvailable} />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {t.checklist.relevantDept}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0B1F3A]">
                  {displayDept}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200/70">
                {stateNote}
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={template.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#138808] px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition"
                >
                  <span>
                    {t.checklist.applyOnPrefix} {template.officialPortalName}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href={`/documents/${template.docSlug}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition"
                >
                  {t.checklist.readFullGuide}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function ChecklistGroup({
  title,
  icon,
  items,
  checkedIds,
  language,
  onToggle,
}: {
  title: string;
  icon: React.ReactNode;
  items: { id: string; label: string; labelTe?: string; note?: string }[];
  checkedIds: Record<string, boolean>;
  language: Language;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
        {icon}
        <h3 className="text-base font-extrabold text-[#0B1F3A]">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => {
          const checked = Boolean(checkedIds[item.id]);
          const displayLabel = pickLocalized(
            language,
            item.label,
            item.labelTe ?? CHECKLIST_LABELS_TE[item.id],
            CHECKLIST_LABELS_HI[item.id]
          );
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => onToggle(item.id)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  checked
                    ? "border-emerald-300 bg-emerald-50/70"
                    : "border-slate-200 bg-[#F8FAFC] hover:bg-white"
                }`}
              >
                {checked ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-slate-600 mt-0.5" aria-hidden="true" />
                )}
                <span
                  className={`text-sm font-medium ${
                    checked ? "text-emerald-950 line-through" : "text-[#0B1F3A]"
                  }`}
                >
                  {displayLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
