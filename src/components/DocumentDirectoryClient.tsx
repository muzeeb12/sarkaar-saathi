"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { CATEGORIES } from "@/data/categories";
import { ApplicationMode, CategorySlug } from "@/types/portal";
import { usePortal } from "@/context/PortalContext";
import { ModeBadge } from "./StatusBadge";
import { PortalIcon } from "./CategoryIcon";
import {
  Search,
  Filter,
  ArrowRight,
  RotateCcw,
  Bookmark,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";

interface Props {
  initialQuery?: string;
  initialCategory?: string;
}

export function DocumentDirectoryClient({
  initialQuery = "",
  initialCategory = "all",
}: Props) {
  const { language, t, demoUser, toggleSavedDoc } = usePortal();
  const sanitizedInitialQuery = detectSensitiveInput(initialQuery).isSensitive
    ? ""
    : clampInput(initialQuery, INPUT_LIMITS.search);
  const [search, setSearch] = useState(sanitizedInitialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : "all"
  );
  const [selectedMode, setSelectedMode] = useState<"all" | ApplicationMode>("all");

  const sensitiveCheck = detectSensitiveInput(search);

  const filteredDocs = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : search.trim().toLowerCase();
    return DOCUMENT_SUMMARIES.filter((doc) => {
      const matchesCategory =
        selectedCategory === "all" || doc.category === (selectedCategory as CategorySlug);
      const matchesMode = selectedMode === "all" || doc.mode === selectedMode;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.nameTe.toLowerCase().includes(q) ||
        doc.shortDescription.toLowerCase().includes(q) ||
        doc.shortDescriptionTe.toLowerCase().includes(q) ||
        doc.categoryLabel.toLowerCase().includes(q) ||
        doc.issuingAuthority.toLowerCase().includes(q);
      return matchesCategory && matchesMode && matchesQuery;
    });
  }, [search, selectedCategory, selectedMode, sensitiveCheck.isSensitive]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSelectedMode("all");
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
                    <span>{language === "te" ? cat.nameTe : cat.name}</span>
                    <span className={active ? "text-slate-200" : "text-slate-600"}>
                      ({count})
                    </span>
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

            {(search || selectedCategory !== "all" || selectedMode !== "all") && (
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
            const docTitle = language === "te" ? doc.nameTe : doc.name;
            return (
              <article
                key={doc.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_18px_-6px_rgba(11,31,58,0.06)] hover:-translate-y-0.5 hover:border-[#0B1F3A]/40 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0B1F3A]">
                      {language === "te" ? doc.categoryLabelTe : doc.categoryLabel}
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
                    {language === "te" ? doc.shortDescriptionTe : doc.shortDescription}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="truncate text-[11px] font-medium text-slate-600 mb-3">
                    {t.directory.authorityPrefix}{" "}
                    {language === "te" ? doc.issuingAuthorityTe : doc.issuingAuthority}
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
