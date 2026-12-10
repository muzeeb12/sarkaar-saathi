"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { CATEGORIES } from "@/data/categories";
import {
  ALL_INTENTS_LABEL,
  INTENT_DETECTED_PREFIX,
  MATCHING_ACTION_GUIDES_LABEL,
  OPEN_UPDATE_GUIDE_LABEL,
  SEARCH_INTENT_LABELS,
} from "@/lib/searchIntentCopy";
import { resolveLocalizedSearchEntry } from "@/lib/smartSearchLocalization";
import { ApplicationMode, CategorySlug, SearchIntentCategory } from "@/types/portal";
import { usePortal } from "@/context/PortalContext";
import { ModeBadge } from "./StatusBadge";
import { PortalIcon } from "./CategoryIcon";
import { pickLocalized } from "@/lib/i18n";
import { useLocationSearch } from "@/lib/useLocationSearch";
import {
  Search,
  Filter,
  ArrowRight,
  RotateCcw,
  Bookmark,
  FileText,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";
import { structuredCitizenSearchCore } from "@/lib/smartSearchCore";
import { useSmartSearchHi } from "@/lib/useLazyHindiData";

interface Props {
  initialQuery?: string;
  initialCategory?: string;
}

export function DocumentDirectoryClient({
  initialQuery = "",
  initialCategory = "all",
}: Props) {
  const { language, t, demoUser, toggleSavedDoc } = usePortal();
  const locationSearch = useLocationSearch();
  const urlParams = useMemo(() => new URLSearchParams(locationSearch), [locationSearch]);
  const rawUrlQ = urlParams.get("q");
  const rawUrlCat = urlParams.get("category");

  const resolvedQuery = rawUrlQ !== null ? rawUrlQ : initialQuery;
  const resolvedCategoryRaw = rawUrlCat !== null ? rawUrlCat : initialCategory;

  const sanitizeQuery = (raw: string) =>
    detectSensitiveInput(raw).isSensitive
      ? ""
      : clampInput(raw, INPUT_LIMITS.search);
  const validateCategory = (raw: string) =>
    CATEGORIES.some((c) => c.slug === raw) ? raw : "all";

  const [search, setSearch] = useState(() => sanitizeQuery(resolvedQuery));
  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    validateCategory(resolvedCategoryRaw)
  );
  const [selectedMode, setSelectedMode] = useState<"all" | ApplicationMode>("all");
  const [selectedIntent, setSelectedIntent] = useState<"all" | SearchIntentCategory>("all");

  const syncedUrlRef = useRef<{
    locationSearch: string;
    initialQuery: string;
    initialCategory: string;
  }>({
    locationSearch,
    initialQuery,
    initialCategory,
  });

  useEffect(() => {
    const prev = syncedUrlRef.current;
    if (
      prev.locationSearch === locationSearch &&
      prev.initialQuery === initialQuery &&
      prev.initialCategory === initialCategory
    ) {
      return;
    }
    syncedUrlRef.current = { locationSearch, initialQuery, initialCategory };
    setSearch(sanitizeQuery(resolvedQuery));
    setSelectedCategory(validateCategory(resolvedCategoryRaw));
  }, [
    locationSearch,
    initialQuery,
    initialCategory,
    resolvedQuery,
    resolvedCategoryRaw,
  ]);

  const sensitiveCheck = detectSensitiveInput(search);
  const smartSearchHi = useSmartSearchHi(language, search);

  const smartSearchResponse = useMemo(() => {
    return structuredCitizenSearchCore(search, {
      intentFilter: selectedIntent,
      limit: 30,
      hindiEntries: smartSearchHi,
    });
  }, [search, selectedIntent, smartSearchHi]);

  const matchedActionGuides = useMemo(() => {
    const hasFilter = Boolean(search.trim()) || selectedIntent !== "all";
    if (!hasFilter || smartSearchResponse.blocked) return [];
    return smartSearchResponse.matches
      .filter((m) => m.entry.kind !== "document")
      .slice(0, 6);
  }, [search, selectedIntent, smartSearchResponse]);

  const filteredDocs = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : search.trim().toLowerCase();
    const matchedDocSlugs = new Set(
      smartSearchResponse.matches.map((m) => m.entry.docSlug)
    );

    return DOCUMENT_SUMMARIES.filter((doc) => {
      const matchesCategory =
        selectedCategory === "all" || doc.category === (selectedCategory as CategorySlug);
      const matchesMode = selectedMode === "all" || doc.mode === selectedMode;
      const matchesIntentOrQuery =
        (!q && selectedIntent === "all") ||
        matchedDocSlugs.has(doc.slug) ||
        (selectedIntent === "all" &&
          Boolean(q) &&
          (doc.name.toLowerCase().includes(q) ||
            doc.nameTe.toLowerCase().includes(q) ||
            (doc.nameHi?.toLowerCase().includes(q) ?? false) ||
            doc.shortDescription.toLowerCase().includes(q) ||
            doc.shortDescriptionTe.toLowerCase().includes(q) ||
            (doc.shortDescriptionHi?.toLowerCase().includes(q) ?? false) ||
            doc.categoryLabel.toLowerCase().includes(q) ||
            doc.categoryLabelTe.toLowerCase().includes(q) ||
            (doc.categoryLabelHi?.toLowerCase().includes(q) ?? false) ||
            doc.issuingAuthority.toLowerCase().includes(q) ||
            doc.issuingAuthorityTe.toLowerCase().includes(q) ||
            (doc.issuingAuthorityHi?.toLowerCase().includes(q) ?? false)));
      return matchesCategory && matchesMode && matchesIntentOrQuery;
    });
  }, [
    search,
    selectedCategory,
    selectedMode,
    selectedIntent,
    sensitiveCheck.isSensitive,
    smartSearchResponse.matches,
  ]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSelectedMode("all");
    setSelectedIntent("all");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
              <FileText className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
              {DOCUMENT_SUMMARIES.length} {t.directory.badgeCountSuffix}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {t.directory.heading}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.directory.subtitle}
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-96">
            <label htmlFor="directory-search-input" className="sr-only">
              {t.directory.searchPlaceholder}
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 focus-within:border-[#0B1F3A] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#0B1F3A]/10 transition">
              <Search className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <input
                id="directory-search-input"
                type="text"
                maxLength={INPUT_LIMITS.search}
                value={search}
                onChange={(e) => setSearch(clampInput(e.target.value, INPUT_LIMITS.search))}
                placeholder={t.directory.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            {sensitiveCheck.warningMessage && (
              <div
                role="alert"
                className="mt-2 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-900"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                <span>{sensitiveCheck.warningMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 border-t border-slate-100 pt-5 space-y-4">
          {/* Category Pills */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              {t.directory.filterByCategory}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#0B1F3A] text-white shadow-xs"
                    : "border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
                }`}
              >
                {t.directory.allCategories} ({DOCUMENT_SUMMARIES.length})
              </button>
              {CATEGORIES.map((cat) => {
                const count = DOCUMENT_SUMMARIES.filter((d) => d.category === cat.slug).length;
                if (count === 0) return null;
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#0B1F3A] text-white shadow-xs"
                        : "border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <PortalIcon name={cat.iconName} className="h-3.5 w-3.5" />
                    <span>{pickLocalized(language, cat.name, cat.nameTe, cat.nameHi)}</span>
                    <span className={active ? "text-slate-200" : "text-slate-600"}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Intent / Problem Type Filter */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
              {pickLocalized(
                language,
                "Filter by Citizen Intent",
                "అవసరం ప్రకారం ఫిల్టర్ (Smart Intent)",
                "नागरिक आवश्यकता के अनुसार फ़िल्टर करें"
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedIntent === "all"}
                onClick={() => setSelectedIntent("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedIntent === "all"
                    ? "bg-[#0B1F3A] text-white shadow-xs"
                    : "border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
                }`}
              >
                {ALL_INTENTS_LABEL[language]}
              </button>
              {(
                [
                  "apply",
                  "update",
                  "correct",
                  "download",
                  "renew",
                  "replace-lost",
                  "check-status",
                ] as SearchIntentCategory[]
              ).map((intentKey) => {
                const active = selectedIntent === intentKey;
                return (
                  <button
                    key={intentKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedIntent(intentKey)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#FF9933] text-[#0B1F3A] shadow-xs"
                        : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {SEARCH_INTENT_LABELS[language][intentKey]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Application Mode Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 mr-1">
                {t.directory.availability}
              </span>
              {(["all", "Online", "Partially Online", "Offline"] as const).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={selectedMode === mode}
                    onClick={() => setSelectedMode(mode)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      selectedMode === mode
                        ? "bg-[#138808] text-white"
                        : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {mode === "all" ? t.directory.allModes : t.common.modes[mode]}
                  </button>
                )
              )}
            </div>

            {(search || selectedCategory !== "all" || selectedMode !== "all" || selectedIntent !== "all") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0B1F3A] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.directory.resetFilters}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Natural Language Action & Update Results */}
      {matchedActionGuides.length > 0 && (
        <section
          aria-labelledby="smart-action-results-heading"
          className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/50 p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="smart-action-results-heading"
              className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#0B1F3A]"
            >
              <Sparkles className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              {MATCHING_ACTION_GUIDES_LABEL[language]}
            </h2>
            {smartSearchResponse.detectedIntent && (
              <span className="rounded-full border border-blue-200 bg-white px-3 py-0.5 text-xs font-semibold text-[#0B1F3A]">
                {INTENT_DETECTED_PREFIX[language]}{" "}
                {SEARCH_INTENT_LABELS[language][smartSearchResponse.detectedIntent]}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {matchedActionGuides.map(({ entry }) => {
              const locEntry = resolveLocalizedSearchEntry(
                entry,
                language,
                smartSearchHi?.[entry.id]
              );
              return (
              <Link
                key={entry.id}
                href={entry.href}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-[#0B1F3A] hover:shadow-sm"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#0B1F3A]">
                      {SEARCH_INTENT_LABELS[language][entry.intentCategory]}
                    </span>
                    <ModeBadge mode={entry.mode} />
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    {locEntry.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {locEntry.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#9A3412]">
                  {OPEN_UPDATE_GUIDE_LABEL[language]}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>
          {t.directory.showingPrefix} {filteredDocs.length} {t.directory.showingOf}{" "}
          {DOCUMENT_SUMMARIES.length} {t.directory.showingSuffix}
        </span>
      </div>

      {/* Document Cards Grid */}
      {filteredDocs.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-bold text-[#0B1F3A]">
            {t.directory.noMatchesTitle}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {t.directory.noMatchesDesc}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.directory.showAllBtn}
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => {
            const isSaved = demoUser?.savedDocs.includes(doc.slug) ?? false;
            const docTitle = pickLocalized(language, doc.name, doc.nameTe, doc.nameHi);
            return (
              <article
                key={doc.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_18px_-6px_rgba(11,31,58,0.06)] hover:-translate-y-0.5 hover:border-[#0B1F3A]/40 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0B1F3A]">
                      {pickLocalized(language, doc.categoryLabel, doc.categoryLabelTe, doc.categoryLabelHi)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <ModeBadge mode={doc.mode} />
                      <button
                        type="button"
                        onClick={() => toggleSavedDoc(doc.slug)}
                        aria-pressed={isSaved}
                        aria-label={`${isSaved ? t.detail.saved : t.detail.saveGuide}: ${docTitle}`}
                        className={`rounded-lg p-1.5 transition cursor-pointer ${
                          isSaved
                            ? "bg-orange-50 text-[#B45309]"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-[#0B1F3A]">
                    {docTitle}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {pickLocalized(language, doc.shortDescription, doc.shortDescriptionTe, doc.shortDescriptionHi)}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="truncate text-[11px] font-medium text-slate-600 mb-3">
                    {t.directory.authorityPrefix}{" "}
                    {pickLocalized(language, doc.issuingAuthority, doc.issuingAuthorityTe, doc.issuingAuthorityHi)}
                  </p>
                  <Link
                    href={`/documents/${doc.slug}`}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] transition"
                  >
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
