"use client";

import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { createLocalizer } from "@/lib/i18n";
import { resolveLocalizedScheme } from "@/lib/schemeLocalization";
import { Language } from "@/types/portal";
import { SchemeEligibilityMatch, SchemeHiTranslation } from "@/types/schemes";
import {
  getRelevanceBadgeStyle,
  getVerificationStatusPresentation,
} from "./schemeBadgeHelpers";

interface SchemeCardListProps {
  matches: SchemeEligibilityMatch[];
  activeSlug: string | null;
  hasProfile: boolean;
  language: Language;
  schemesHiMap?: Record<string, SchemeHiTranslation>;
  onSelectScheme: (slug: string) => void;
}

export function SchemeCardList({
  matches,
  activeSlug,
  hasProfile,
  language,
  schemesHiMap,
  onSelectScheme,
}: SchemeCardListProps) {
  const L = createLocalizer(language);

  return (
    <div className="lg:col-span-6 space-y-4">
      {matches.map((match) => {
        const { scheme } = match;
        const locScheme = resolveLocalizedScheme(
          scheme,
          language,
          schemesHiMap?.[scheme.slug]
        );
        const isActive = activeSlug === scheme.slug;
        const statusInfo = getVerificationStatusPresentation(
          scheme.verificationStatus,
          language
        );
        const locSatisfied = L(
          match.satisfiedConditions,
          match.satisfiedConditionsTe,
          match.satisfiedConditionsHi
        );
        const locMissing = L(
          match.missingInformation,
          match.missingInformationTe,
          match.missingInformationHi
        );

        return (
          <article
            key={scheme.slug}
            className={`rounded-2xl border p-5 transition-all ${
              isActive
                ? "border-[#0B1F3A] bg-white shadow-md ring-2 ring-[#0B1F3A]/10"
                : "border-slate-200 bg-white hover:border-[#0B1F3A]/50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#0B1F3A]">
                  {scheme.governmentLevel === "Central"
                    ? L("Central Govt", "కేంద్రం", "केंद्र सरकार")
                    : L("Andhra Pradesh", "ఆంధ్రప్రదేశ్", "आंध्र प्रदेश")}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${statusInfo.badgeClass}`}
                >
                  {statusInfo.label}
                </span>
              </div>

              {hasProfile && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getRelevanceBadgeStyle(
                    match.relevance
                  )}`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {match.relevance === "strong-match"
                    ? L("Strong Fit", "అధిక సంభావ్యత", "मजबूत मिलान")
                    : match.relevance === "possible-match"
                      ? L("Possible Fit", "పరిశీలించదగినది", "संभावित मिलान")
                      : L("Outside Profile", "సరిపోలకపోవచ్చు", "प्रोफ़ाइल से बाहर")}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-lg font-extrabold text-[#0B1F3A]">
              {locScheme.name}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {locScheme.description}
            </p>

            {/* Match Explanation Box */}
            <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs text-slate-700 space-y-1.5">
              <p className="font-semibold text-[#0B1F3A]">
                {L(match.whyRelevant, match.whyRelevantTe, match.whyRelevantHi)}
              </p>
              {locSatisfied.length > 0 && (
                <p className="text-emerald-900 font-medium">✓ {locSatisfied[0]}</p>
              )}
              {locMissing.length > 0 && (
                <p className="text-slate-600">
                  {L("Missing inputs:", "తెలియని అంశాలు:", "अपूर्ण जानकारी:")}{" "}
                  {locMissing.join(", ")}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => onSelectScheme(scheme.slug)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#133158] cursor-pointer"
              >
                <span>
                  {isActive
                    ? L("Viewing Full Details", "వివరాలు తెరిచి ఉన్నాయి", "पूरा विवरण खुल रहा है")
                    : L("View Full Details", "పూర్తి వివరాలు & అర్హత", "पूरा विवरण व पात्रता देखें")}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <a
                href={scheme.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A]"
              >
                <span>{locScheme.actionPortalLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
