"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Bot, Landmark, RotateCcw, ShieldAlert } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { SchemeCardList } from "@/components/schemes/SchemeCardList";
import { SchemeDetailPanel } from "@/components/schemes/SchemeDetailPanel";
import { SchemeFilterPanel } from "@/components/schemes/SchemeFilterPanel";
import { usePortal } from "@/context/PortalContext";
import { SCHEME_CATEGORIES } from "@/data/schemeCategories";
import { createLocalizer } from "@/lib/i18n";
import { detectSensitiveInput } from "@/lib/inputSafety";
import { resolveLocalizedSchemeCategory } from "@/lib/schemeLocalization";
import {
  createEmptySchemeProfile,
  hasActiveProfileFilters,
  matchSchemesToProfileWithHi,
} from "@/lib/schemeMatcherCore";
import { useSchemesHi } from "@/lib/useLazyHindiData";
import { useQueryParam } from "@/lib/useLocationSearch";
import {
  GovernmentLevel,
  GovernmentScheme,
  SchemeCategoryMeta,
  SchemeCategorySlug,
  SchemeProfileInput,
} from "@/types/schemes";

const EMPTY_SCHEMES: GovernmentScheme[] = [];

export function SchemeFinderClient({
  schemes = EMPTY_SCHEMES,
  categories = SCHEME_CATEGORIES,
}: {
  schemes?: GovernmentScheme[];
  categories?: SchemeCategoryMeta[];
}) {
  const { language } = usePortal();
  const L = createLocalizer(language);

  const urlSchemeSlug = useQueryParam("scheme");

  const [searchQuery, setSearchQuery] = useState("");
  const schemesHiBundle = useSchemesHi(language, searchQuery);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | SchemeCategorySlug
  >("all");
  const [selectedLevel, setSelectedLevel] = useState<"all" | GovernmentLevel>(
    "all"
  );
  const [profile, setProfile] = useState<SchemeProfileInput>(() =>
    createEmptySchemeProfile()
  );
  const [userExpandedSlug, setUserExpandedSlug] = useState<string | null>(null);

  const sensitiveCheck = detectSensitiveInput(searchQuery);
  const hasProfile = hasActiveProfileFilters(profile);

  const centralCount = useMemo(
    () => schemes.filter((s) => s.governmentLevel === "Central").length,
    [schemes]
  );
  const apCount = useMemo(
    () =>
      schemes.filter(
        (s) => s.governmentLevel === "State" && s.stateName === "Andhra Pradesh"
      ).length,
    [schemes]
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<SchemeCategorySlug, number>();
    for (const s of schemes) {
      for (const catSlug of s.categories) {
        map.set(catSlug, (map.get(catSlug) ?? 0) + 1);
      }
    }
    return map;
  }, [schemes]);

  const expandedSlug =
    userExpandedSlug ??
    (urlSchemeSlug && schemes.some((s) => s.slug === urlSchemeSlug)
      ? urlSchemeSlug
      : schemes[0]?.slug ?? null);

  const profileEvaluations = useMemo(
    () =>
      matchSchemesToProfileWithHi(schemes, profile, schemesHiBundle?.schemes),
    [schemes, profile, schemesHiBundle]
  );

  const evaluatedMatches = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : searchQuery.trim().toLowerCase();

    return profileEvaluations.filter(({ scheme }) => {
      const matchesCat =
        selectedCategory === "all" ||
        scheme.categories.includes(selectedCategory);
      const matchesLvl =
        selectedLevel === "all" || scheme.governmentLevel === selectedLevel;
      const hiScheme = schemesHiBundle?.schemes[scheme.slug];
      const matchesQuery =
        !q ||
        scheme.name.toLowerCase().includes(q) ||
        scheme.nameTe.toLowerCase().includes(q) ||
        (hiScheme?.name.toLowerCase().includes(q) ?? false) ||
        scheme.description.toLowerCase().includes(q) ||
        scheme.descriptionTe.toLowerCase().includes(q) ||
        (hiScheme?.description.toLowerCase().includes(q) ?? false) ||
        scheme.department.toLowerCase().includes(q) ||
        (hiScheme?.department.toLowerCase().includes(q) ?? false) ||
        scheme.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesCat && matchesLvl && matchesQuery;
    });
  }, [
    profileEvaluations,
    schemesHiBundle,
    searchQuery,
    selectedCategory,
    selectedLevel,
    sensitiveCheck.isSensitive,
  ]);

  const selectedDetailMatch = useMemo(
    () =>
      evaluatedMatches.find((m) => m.scheme.slug === expandedSlug) ??
      evaluatedMatches[0],
    [evaluatedMatches, expandedSlug]
  );

  const handleResetAll = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLevel("all");
    setProfile(createEmptySchemeProfile());
    setUserExpandedSlug(null);
  };

  const handleSelectScheme = (slug: string) => {
    setUserExpandedSlug(slug);
    const detailsEl = document.getElementById("scheme-details");
    if (detailsEl && window.innerWidth < 1024) {
      detailsEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white shadow-sm">
                <Landmark className="h-6 w-6 text-[#FF9933]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                    {L(
                      "Government Scheme Finder",
                      "ప్రభుత్వ పథకాల అన్వేషణ (Scheme Finder)",
                      "सरकारी योजना खोजकर्ता (Scheme Finder)"
                    )}
                  </h1>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                    {schemes.length}{" "}
                    {L(
                      `Schemes (${centralCount} Central · ${apCount} AP)`,
                      `పథకాలు (${centralCount} కేంద్రం · ${apCount} AP)`,
                      `योजनाएं (${centralCount} केंद्रीय · ${apCount} AP)`
                    )}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {L(
                    "Explore Central and Andhra Pradesh welfare schemes across 10 citizen categories with non-sensitive eligibility checking and direct .gov.in portal links.",
                    "విద్యార్థులు, రైతులు, మహిళలు, వృద్ధులు మరియు గృహ అవసరాలకు సంబంధించి కేంద్ర & ఆంధ్రప్రదేశ్ ప్రభుత్వ సంక్షేమ పథకాలను అన్వేషించండి.",
                    "गैर-संवेदनशील पात्रता जांच और सीधे .gov.in पोर्टल लिंक के साथ 10 नागरिक श्रेणियों में केंद्रीय और आंध्र प्रदेश कल्याणकारी योजनाओं का अन्वेषण करें।"
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LanguageSelector compact />
              <Link
                href="/assistant"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FF9933] px-4 py-2 text-xs font-bold text-[#0B1F3A] hover:bg-[#f58a1f] transition"
              >
                <Bot className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
                <span>{L("Ask Saathi AI", "Saathi AI ని అడగండి", "साथी AI से पूछें")}</span>
              </Link>
            </div>
          </div>

          {/* Safety & No-Guarantee Disclosure */}
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <span>
              {L(
                "Independent citizen guidance only: We never request Aadhaar, PAN, bank details, or OTPs. Eligibility results do not guarantee approval — final eligibility and benefit sanction are determined solely by the responsible government authority.",
                "స్వతంత్ర సమాచార మార్గదర్శకం మాత్రమే: మేము ఆధార్, పాన్, బ్యాంక్ వివరాలు లేదా OTPలు సేకరించము. అర్హత సూచికలు హామీ కాదు — తుది అర్హతను సంబంధిత ప్రభుత్వ శాఖ మాత్రమే నిర్ణయిస్తుంది.",
                "केवल स्वतंत्र नागरिक मार्गदर्शन: हम कभी भी आधार, पैन, बैंक विवरण या OTP नहीं मांगते। पात्रता परिणाम स्वीकृति की गारंटी नहीं देते — अंतिम पात्रता और लाभ स्वीकृति केवल संबंधित सरकारी प्राधिकरण तय करता है।"
              )}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 space-y-8">
        {/* 10 Category Cards */}
        <section aria-labelledby="scheme-categories-heading">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="scheme-categories-heading"
              className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]"
            >
              {L("Explore by Citizen Category", "10 పథక వర్గాల వారీగా చూడండి", "10 नागरिक श्रेणियों के अनुसार देखें")}
            </h2>
            {selectedCategory !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="text-xs font-bold text-[#9A3412] underline underline-offset-2 cursor-pointer"
              >
                {L("Show All Categories", "అన్ని వర్గాలు చూపించు", "सभी श्रेणियां दिखाएं")}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => {
              const count = categoryCounts.get(cat.slug) ?? 0;
              const isSelected = selectedCategory === cat.slug;
              const locCat = resolveLocalizedSchemeCategory(
                cat,
                language,
                schemesHiBundle?.categories[cat.slug]
              );
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedCategory(isSelected ? "all" : cat.slug)
                  }
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-sm"
                      : "border-slate-200 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/50"
                  }`}
                >
                  <div>
                    <p className="text-xs font-extrabold sm:text-sm">
                      {locCat.name}
                    </p>
                    <p
                      className={`mt-1 text-[11px] leading-snug line-clamp-2 ${
                        isSelected ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {locCat.description}
                    </p>
                  </div>
                  <span
                    className={`mt-2 text-[11px] font-bold ${
                      isSelected ? "text-[#FF9933]" : "text-slate-700"
                    }`}
                  >
                    {count}{" "}
                    {L(
                      count === 1 ? "scheme" : "schemes",
                      "పథకాలు",
                      count === 1 ? "योजना" : "योजनाएं"
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Non-Sensitive Eligibility Matcher + Search & Filter Bar */}
        <SchemeFilterPanel
          language={language}
          profile={profile}
          onProfileChange={setProfile}
          hasProfile={hasProfile}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
          sensitiveCheck={sensitiveCheck}
          onResetAll={handleResetAll}
        />

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-600">
          <span>
            {L(
              `Showing ${evaluatedMatches.length} of ${schemes.length} schemes`,
              `మొత్తం ${schemes.length} లో ${evaluatedMatches.length} పథకాలు చూపబడుతున్నాయి`,
              `कुल ${schemes.length} में से ${evaluatedMatches.length} योजनाएं दिखाई जा रही हैं`
            )}
          </span>
        </div>

        {/* Main Split Layout: Scheme Cards + Full Details Panel */}
        {evaluatedMatches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-base font-bold text-[#0B1F3A]">
              {L(
                "No schemes match your current search or category filters",
                "మీ ఫిల్టర్లకు సరిపోయే పథకాలు కనుగొనబడలేదు",
                "आपकी खोज या श्रेणी फ़िल्टर से कोई योजना मेल नहीं खाती"
              )}
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {L("Show All Schemes", "అన్ని పథకాలు చూపించు", "सभी योजनाएं दिखाएं")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <SchemeCardList
              matches={evaluatedMatches}
              activeSlug={selectedDetailMatch?.scheme.slug ?? null}
              hasProfile={hasProfile}
              language={language}
              schemesHiMap={schemesHiBundle?.schemes}
              onSelectScheme={handleSelectScheme}
            />
            {selectedDetailMatch && (
              <SchemeDetailPanel
                match={selectedDetailMatch}
                language={language}
                schemesHiMap={schemesHiBundle?.schemes}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
