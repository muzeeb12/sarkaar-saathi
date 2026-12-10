"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  MapPin,
  FileText,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Bot,
  Compass,
  Landmark,
} from "lucide-react";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { SAMPLE_OFFICE_COUNT } from "@/data/officeMeta";
import { resolveLocalizedSearchEntry } from "@/lib/smartSearchLocalization";
import {
  HERO_POPULAR_SUGGESTIONS,
  INTENT_DETECTED_PREFIX,
  SEARCH_INTENT_LABELS,
} from "@/lib/searchIntentCopy";
import { usePortal } from "@/context/PortalContext";
import { ModeBadge } from "./StatusBadge";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";
import { pickLocalized } from "@/lib/i18n";
import { structuredCitizenSearchCore } from "@/lib/smartSearchCore";
import { useSmartSearchHi } from "@/lib/useLazyHindiData";

const POPULAR_CHIPS = [
  { slug: "income-certificate" },
  { slug: "aadhaar-card" },
  { slug: "ews-certificate" },
  { slug: "caste-certificate" },
  { slug: "birth-certificate" },
];

export function HeroSection() {
  const { t, language } = usePortal();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const smartSearchHi = useSmartSearchHi(language, query);
  const smartResponse = useMemo(() => {
    return structuredCitizenSearchCore(query, {
      limit: 6,
      hindiEntries: smartSearchHi,
    });
  }, [query, smartSearchHi]);

  const sensitiveCheck = detectSensitiveInput(query);
  const suggestions = smartResponse.matches.map((m) => m.entry);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sensitiveCheck.isSensitive) {
      setIsOpen(false);
      return;
    }
    if (isOpen && activeIndex >= 0 && suggestions[activeIndex]) {
      setIsOpen(false);
      router.push(suggestions[activeIndex].href);
      return;
    }
    setIsOpen(false);
    if (query.trim()) {
      router.push(`/documents?q=${encodeURIComponent(clampInput(query.trim(), INPUT_LIMITS.search))}`);
    } else {
      router.push("/documents");
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(0);
      } else if (suggestions.length > 0) {
        setActiveIndex((prev) => (prev + 1) % suggestions.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (isOpen && suggestions.length > 0) {
        setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
      }
    }
  };

  const showDropdown = isOpen && !sensitiveCheck.isSensitive;
  const activeOptionId =
    showDropdown && activeIndex >= 0 && suggestions[activeIndex]
      ? `hero-suggestion-${suggestions[activeIndex].id}`
      : undefined;

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/70">
      {/* Subtle Background Ambient Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FF9933]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#138808]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading, Search & CTAs */}
          <div className="lg:col-span-7 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#FF9933]" aria-hidden="true" />
              <span>{t.hero.badge}</span>
              <span className="flex h-2 w-2 rounded-full bg-[#138808]" aria-hidden="true" />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {t.hero.heading}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.hero.description}
            </p>

            {/* Large Document Search Bar with Accessible Combobox Suggestions */}
            <div ref={wrapperRef} className="relative mt-8 max-w-2xl">
              <form
                onSubmit={handleSubmit}
                role="search"
                className="flex flex-col gap-2 rounded-2xl border border-slate-300 bg-white p-2 shadow-[0_12px_36px_-12px_rgba(11,31,58,0.12)] sm:flex-row sm:items-center focus-within:border-[#0B1F3A] focus-within:ring-4 focus-within:ring-[#0B1F3A]/10 transition"
              >
                <div className="flex flex-1 items-center gap-3 px-3 py-1.5 min-w-0">
                  <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                  <input
                    id="hero-document-search"
                    type="text"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={showDropdown}
                    aria-controls={
                      showDropdown && suggestions.length > 0
                        ? "hero-search-listbox"
                        : undefined
                    }
                    aria-activedescendant={activeOptionId}
                    aria-label={t.hero.searchPlaceholder}
                    maxLength={INPUT_LIMITS.search}
                    value={query}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleInputKeyDown}
                    onChange={(e) => {
                      setQuery(clampInput(e.target.value, INPUT_LIMITS.search));
                      setIsOpen(true);
                      setActiveIndex(-1);
                    }}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full min-w-0 bg-transparent text-sm sm:text-base text-[#0B1F3A] placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sensitiveCheck.isSensitive}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#133158] disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <span>{t.common.search}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {sensitiveCheck.warningMessage && (
                <div
                  role="alert"
                  className="mt-2.5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                  <span>{sensitiveCheck.warningMessage}</span>
                </div>
              )}

              {/* Autocomplete Dropdown */}
              {showDropdown && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    <span>
                      {query.trim() ? t.hero.matchingDocs : t.hero.suggestedDocs}
                    </span>
                    {query.trim() && smartResponse.detectedIntent && (
                      <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#0B1F3A]">
                        {INTENT_DETECTED_PREFIX[language]}{" "}
                        {SEARCH_INTENT_LABELS[language][smartResponse.detectedIntent]}
                      </span>
                    )}
                  </div>
                  {suggestions.length === 0 ? (
                    <div className="px-4 py-4 text-sm text-slate-600">
                      {t.hero.noExactMatchPrefix} &ldquo;{query}&rdquo;.{" "}
                      {t.hero.noExactMatchSuffix}
                    </div>
                  ) : (
                    <ul
                      id="hero-search-listbox"
                      role="listbox"
                      aria-label={t.hero.suggestedDocs}
                      className="divide-y divide-slate-100"
                    >
                      {suggestions.map((entry, idx) => {
                        const isHighlighted = idx === activeIndex;
                        const locEntry = resolveLocalizedSearchEntry(
                          entry,
                          language,
                          smartSearchHi?.[entry.id]
                        );
                        return (
                          <li
                            key={entry.id}
                            id={`hero-suggestion-${entry.id}`}
                            role="option"
                            aria-selected={isHighlighted}
                          >
                            <Link
                              href={entry.href}
                              onClick={() => {
                                setIsOpen(false);
                                setActiveIndex(-1);
                              }}
                              className={`flex items-center justify-between gap-3 px-4 py-3 transition ${
                                isHighlighted ? "bg-slate-100" : "hover:bg-slate-50"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A]/8 text-[#0B1F3A]">
                                  <FileText className="h-4 w-4" aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#0B1F3A]">
                                    {locEntry.title}
                                  </p>
                                  <p className="truncate text-xs text-slate-600">
                                    {SEARCH_INTENT_LABELS[language][entry.intentCategory]} ·{" "}
                                    {locEntry.docName}
                                  </p>
                                </div>
                              </div>
                              <ModeBadge mode={entry.mode} />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Search Suggestion Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">
                {t.hero.popularSearches}
              </span>
              {POPULAR_CHIPS.map((chip) => {
                const doc = DOCUMENT_SUMMARIES.find((d) => d.slug === chip.slug);
                if (!doc) return null;
                return (
                  <Link
                    key={chip.slug}
                    href={`/documents/${chip.slug}`}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-800 hover:border-[#0B1F3A] hover:text-[#0B1F3A] transition"
                  >
                    {pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}
                  </Link>
                );
              })}
              {HERO_POPULAR_SUGGESTIONS[language].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setQuery(sample);
                    setIsOpen(true);
                    setActiveIndex(-1);
                  }}
                  className="rounded-full border border-orange-300 bg-orange-50 px-3 py-1 text-xs font-semibold text-[#9A3412] hover:bg-orange-100 transition cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>

            {/* Hero Primary Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/assistant"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-md hover:bg-[#f58a1f] transition"
              >
                <Bot className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                <span>{pickLocalized(language, "Ask Saathi AI", "సాథీ AI ని అడగండి", "साथी AI से पूछें")}</span>
              </Link>
              <Link
                href="/journey"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] shadow-xs hover:border-[#0B1F3A] hover:bg-slate-50 transition"
              >
                <Compass className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                <span>{pickLocalized(language, "Journey Engine", "ప్రయాణ గైడ్", "नागरिक यात्रा गाइड")}</span>
              </Link>
              <Link
                href="/schemes"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-950 shadow-xs hover:bg-emerald-100 transition"
              >
                <Landmark className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                <span>{pickLocalized(language, "Scheme Finder", "పథకాలు", "योजना खोजकर्ता")}</span>
              </Link>
              <Link
                href="/documents"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0B1F3A]/15 hover:bg-[#133158] transition"
              >
                <FileText className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
                <span>{t.hero.exploreBtn}</span>
              </Link>
              <Link
                href="/offices"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] shadow-xs hover:border-[#0B1F3A] hover:bg-slate-50 transition"
              >
                <MapPin className="h-4 w-4 text-[#138808]" aria-hidden="true" />
                <span>{t.hero.officesBtn}</span>
              </Link>
              <Link
                href="/checklist"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#1d4477] transition"
              >
                <Sparkles className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>{t.hero.checklistCta}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Fintech-Grade Indian Document Illustration */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative mx-auto max-w-md">
              <div
                className="absolute -right-3 -top-3 h-full w-full rounded-3xl bg-gradient-to-br from-[#FF9933]/15 via-[#0B1F3A]/5 to-[#138808]/15 blur-[1px]"
                aria-hidden="true"
              />

              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_20px_50px_-15px_rgba(11,31,58,0.14)]">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                      <ShieldCheck className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold uppercase tracking-wider text-slate-600">
                        {t.hero.previewLabel}
                      </p>
                      <p className="truncate text-sm font-bold text-[#0B1F3A]">
                        {t.hero.previewTitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    {t.hero.prototypeTag}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <Link
                    href="/documents/income-certificate"
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 hover:border-[#0B1F3A]/40 hover:bg-white transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white font-bold text-xs">
                        ₹
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0B1F3A] group-hover:underline">
                          {pickLocalized(language, "Income Certificate Guide", "ఆదాయ ధృవీకరణ పత్రం", "आय प्रमाणपत्र गाइड")}
                        </p>
                        <p className="truncate text-xs text-slate-600">
                          MeeSeva • {pickLocalized(language, "Tahsildar Verification", "తహసీల్దార్ పరిశీలన", "तहसीलदार सत्यापन")}
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#138808]" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/documents/aadhaar-card"
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 hover:border-[#0B1F3A]/40 hover:bg-white transition animate-float-slow"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#B45309] ring-1 ring-orange-200">
                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                          <circle cx="12" cy="9" r="3" stroke="currentColor" strokeWidth="1.8" />
                          <path
                            d="M6.5 18.5c1.3-2.4 3.4-3.5 5.5-3.5s4.2 1.1 5.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0B1F3A] group-hover:underline">
                          {pickLocalized(language, "Aadhaar Enrolment & Update", "ఆధార్ నమోదు & అప్‌డేట్", "आधार नामांकन व अपडेट")}
                        </p>
                        <p className="truncate text-xs text-slate-600">
                          UIDAI • PoI / PoA / DoB
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      e-KYC
                    </span>
                  </Link>

                  <Link
                    href="/offices"
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 hover:border-[#0B1F3A]/40 hover:bg-white transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#138808] ring-1 ring-emerald-200">
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0B1F3A] group-hover:underline">
                          {pickLocalized(language, "Sample Office & CSC Locators", "నమూనా కార్యాలయ & CSC శోధన", "नमूना कार्यालय व CSC लोकेटर")}
                        </p>
                        <p className="truncate text-xs text-slate-600">
                          {pickLocalized(
                            language,
                            `${SAMPLE_OFFICE_COUNT} AP Demo Centres + National Portals`,
                            `${SAMPLE_OFFICE_COUNT} AP డెమో కేంద్రాలు + అధికారిక పోర్టల్స్`,
                            `${SAMPLE_OFFICE_COUNT} AP डेमो केंद्र + आधिकारिक पोर्टल`
                          )}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-600 group-hover:translate-x-0.5 transition" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#0B1F3A] p-3.5 text-center text-white">
                  <div>
                    <div className="text-lg font-extrabold">10</div>
                    <div className="text-[10px] text-slate-200">{t.hero.categoriesMetric}</div>
                  </div>
                  <div className="border-x border-white/15">
                    <div className="text-lg font-extrabold text-[#FF9933]">18</div>
                    <div className="text-[10px] text-slate-200">{t.hero.docGuidesMetric}</div>
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-emerald-300">9</div>
                    <div className="text-[10px] text-slate-200">{t.hero.lifeStagesMetric}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
