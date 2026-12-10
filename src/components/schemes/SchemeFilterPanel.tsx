"use client";

import {
  AlertTriangle,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { CHECKLIST_STATES } from "@/data/checklists";
import { createLocalizer } from "@/lib/i18n";
import { clampInput, INPUT_LIMITS, SensitiveCheckResult } from "@/lib/inputSafety";
import { Language } from "@/types/portal";
import {
  GovernmentLevel,
  SchemeAgeBand,
  SchemeCategorySlug,
  SchemeIncomeBand,
  SchemeOccupation,
  SchemeProfileInput,
} from "@/types/schemes";

const STATE_OPTIONS = [...CHECKLIST_STATES, "Other State / UT"] as const;

interface SchemeFilterPanelProps {
  language: Language;
  profile: SchemeProfileInput;
  onProfileChange: (updater: (prev: SchemeProfileInput) => SchemeProfileInput) => void;
  hasProfile: boolean;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: "all" | SchemeCategorySlug;
  selectedLevel: "all" | GovernmentLevel;
  onLevelChange: (level: "all" | GovernmentLevel) => void;
  sensitiveCheck: SensitiveCheckResult;
  onResetAll: () => void;
}

export function SchemeFilterPanel({
  language,
  profile,
  onProfileChange,
  hasProfile,
  searchQuery,
  onSearchChange,
  selectedCategory,
  selectedLevel,
  onLevelChange,
  sensitiveCheck,
  onResetAll,
}: SchemeFilterPanelProps) {
  const L = createLocalizer(language);

  const hasAnyFilter =
    hasProfile ||
    Boolean(searchQuery) ||
    selectedCategory !== "all" ||
    selectedLevel !== "all";

  return (
    <section
      aria-labelledby="eligibility-matcher-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-2.5">
          <SlidersHorizontal
            className="mt-0.5 h-5 w-5 text-[#9A3412]"
            aria-hidden="true"
          />
          <div>
            <h2
              id="eligibility-matcher-heading"
              className="text-base font-extrabold text-[#0B1F3A] sm:text-lg"
            >
              {L(
                "Non-Sensitive Eligibility Matcher",
                "సురక్షిత అర్హత సరిపోలిక (వ్యక్తిగత వివరాలు అవసరం లేదు)",
                "गैर-संवेदनशील पात्रता मिलानकर्ता"
              )}
            </h2>
            <p className="text-xs text-slate-600">
              {L(
                "Select broad optional attributes to highlight potentially relevant schemes and see what still needs confirmation.",
                "సంబంధిత పథకాలను పైకి తీసుకురావడానికి సాధారణ వర్గాలను ఎంచుకోండి.",
                "संभावित रूप से प्रासंगिक योजनाओं को हाइलाइट करने और किन शर्तों की पुष्टि बाकी है यह देखने के लिए सामान्य विकल्प चुनें।"
              )}
            </p>
          </div>
        </div>

        {hasAnyFilter && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{L("Reset Profile & Filters", "అన్నీ రీసెట్ చేయండి", "प्रोफ़ाइल व फ़िल्टर रीसेट करें")}</span>
          </button>
        )}
      </div>

      {/* 5 Non-Sensitive Eligibility Selectors */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="scheme-state-select"
            className="mb-1 block text-xs font-bold text-[#0B1F3A]"
          >
            {L("State", "రాష్ట్రం", "राज्य")}
          </label>
          <select
            id="scheme-state-select"
            value={profile.state}
            onChange={(e) =>
              onProfileChange((prev) => ({ ...prev, state: e.target.value }))
            }
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="">{L("Any / Not specified", "ఏదైనా / ఎంచుకోలేదు", "कोई भी / निर्दिष्ट नहीं")}</option>
            {STATE_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="scheme-age-select"
            className="mb-1 block text-xs font-bold text-[#0B1F3A]"
          >
            {L("Age Range", "వయో వర్గం", "आयु वर्ग")}
          </label>
          <select
            id="scheme-age-select"
            value={profile.ageBand}
            onChange={(e) =>
              onProfileChange((prev) => ({
                ...prev,
                ageBand: e.target.value as "" | SchemeAgeBand,
              }))
            }
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="">{L("Any age", "ఏదైనా వయస్సు", "कोई भी आयु")}</option>
            <option value="under-18">{L("Under 18", "18 లోపు", "18 वर्ष से कम")}</option>
            <option value="18-25">{L("18–25 years", "18–25 సంవత్సరాలు", "18–25 वर्ष")}</option>
            <option value="26-40">{L("26–40 years", "26–40 సంవత్సరాలు", "26–40 वर्ष")}</option>
            <option value="41-59">{L("41–59 years", "41–59 సంవత్సరాలు", "41–59 वर्ष")}</option>
            <option value="60-69">{L("60–69 years", "60–69 సంవత్సరాలు", "60–69 वर्ष")}</option>
            <option value="70-plus">{L("70+ years", "70+ సంవత్సరాలు", "70+ वर्ष")}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="scheme-occupation-select"
            className="mb-1 block text-xs font-bold text-[#0B1F3A]"
          >
            {L("Occupation", "వృత్తి", "व्यवसाय")}
          </label>
          <select
            id="scheme-occupation-select"
            value={profile.occupation}
            onChange={(e) =>
              onProfileChange((prev) => ({
                ...prev,
                occupation: e.target.value as "" | SchemeOccupation,
              }))
            }
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="">{L("Any / Not specified", "ఏదైనా / ఎంచుకోలేదు", "कोई भी / निर्दिष्ट नहीं")}</option>
            <option value="student">{L("Student", "విద్యార్థి", "छात्र (Student)")}</option>
            <option value="farmer">{L("Farmer", "రైతు", "किसान")}</option>
            <option value="artisan">{L("Traditional Artisan", "చేతివృత్తిదారు", "पारंपरिक कारीगर")}</option>
            <option value="self-employed">{L("Self-Employed / Business", "స్వయం ఉపాధి / వ్యాపారం", "स्वरोजगार / व्यवसाय")}</option>
            <option value="salaried">{L("Salaried Employee", "ఉద్యోగి", "वेतनभोगी कर्मचारी")}</option>
            <option value="homemaker">{L("Homemaker", "గృహిణి", "गृहिणी")}</option>
            <option value="unemployed">{L("Job Seeker / Unemployed", "ఉద్యోగ అన్వేషకుడు", "नौकरी के इच्छुक / बेरोजगार")}</option>
            <option value="retired">{L("Senior Citizen / Retired", "విశ్రాంత / వృద్ధులు", "वरिष्ठ नागरिक / सेवानिवृत्त")}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="scheme-student-select"
            className="mb-1 block text-xs font-bold text-[#0B1F3A]"
          >
            {L("Student Status", "విద్యార్థి స్థితి", "छात्र स्थिति")}
          </label>
          <select
            id="scheme-student-select"
            value={profile.isStudent}
            onChange={(e) =>
              onProfileChange((prev) => ({
                ...prev,
                isStudent: e.target.value as SchemeProfileInput["isStudent"],
              }))
            }
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="unknown">{L("Not specified", "తెలియజేయలేదు", "निर्दिष्ट नहीं")}</option>
            <option value="yes">{L("Yes (Enrolled student)", "అవును (విద్యార్థి)", "हाँ (नामांकित छात्र)")}</option>
            <option value="no">{L("No (Not a student)", "కాదు (విద్యార్థి కాదు)", "नहीं (छात्र नहीं)")}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="scheme-income-select"
            className="mb-1 block text-xs font-bold text-[#0B1F3A]"
          >
            {L("General Income Category", "సాధారణ ఆదాయ వర్గం", "सामान्य आय श्रेणी")}
          </label>
          <select
            id="scheme-income-select"
            value={profile.incomeBand}
            onChange={(e) =>
              onProfileChange((prev) => ({
                ...prev,
                incomeBand: e.target.value as "" | SchemeIncomeBand,
              }))
            }
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            <option value="">{L("Not specified", "ఎంచుకోలేదు", "निर्दिष्ट नहीं")}</option>
            <option value="low-under-3l">{L("Under ₹3 Lakh/year", "₹3 లక్షల లోపు", "₹3 लाख/वर्ष से कम")}</option>
            <option value="ews-under-8l">{L("₹3 Lakh – ₹8 Lakh/year", "₹3L – ₹8L (EWS పరిధి)", "₹3 लाख – ₹8 लाख/वर्ष")}</option>
            <option value="above-8l">{L("Above ₹8 Lakh/year", "₹8 లక్షల పైన", "₹8 लाख/वर्ष से अधिक")}</option>
          </select>
        </div>
      </div>

      {/* Search Box & Government Level Filter */}
      <div className="flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-600 mr-1">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            {L("Level:", "స్థాయి:", "स्तर:")}
          </span>
          {(["all", "Central", "State"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={selectedLevel === lvl}
              onClick={() => onLevelChange(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedLevel === lvl
                  ? "bg-[#0B1F3A] text-white"
                  : "border border-slate-300 bg-white text-[#0B1F3A] hover:bg-slate-50"
              }`}
            >
              {lvl === "all"
                ? L("All Levels", "అన్నీ", "सभी स्तर")
                : lvl === "Central"
                  ? L("Central Govt", "కేంద్ర ప్రభుత్వం", "केंद्र सरकार")
                  : L("Andhra Pradesh State", "ఆంధ్రప్రదేశ్ రాష్ట్రం", "आंध्र प्रदेश राज्य")}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-80">
          <label htmlFor="scheme-search-input" className="sr-only">
            {L("Search schemes", "పథకం పేరు లేదా ప్రయోజనం వెతకండి", "योजना खोजें")}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 focus-within:border-[#0B1F3A] focus-within:bg-white">
            <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <input
              id="scheme-search-input"
              type="text"
              maxLength={INPUT_LIMITS.search}
              value={searchQuery}
              onChange={(e) =>
                onSearchChange(clampInput(e.target.value, INPUT_LIMITS.search))
              }
              placeholder={L(
                "Search schemes (e.g., PM-KISAN, solar, pension)",
                "పథకం వెతకండి (ఉదా: PM-KISAN, స్కాలర్‌షిప్)",
                "योजना खोजें (उदा: PM-KISAN, सोलर, पेंशन)"
              )}
              className="w-full bg-transparent text-xs text-[#0B1F3A] placeholder:text-slate-500 focus:outline-none sm:text-sm"
            />
          </div>
          {sensitiveCheck.warningMessage && (
            <div
              role="alert"
              className="mt-2 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] font-semibold text-red-900"
            >
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700" aria-hidden="true" />
              <span>{sensitiveCheck.warningMessage}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
