"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileWarning,
  Globe,
  HelpCircle,
  Info,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { isApprovedOfficialUrl, SAFE_PORTAL_FALLBACK_URL } from "@/lib/approvedPortals";
import { createLocalizer } from "@/lib/i18n";
import { Language } from "@/types/portal";
import { ReadinessAssessment } from "@/types/readiness";

interface ReadinessVerdictCardProps {
  assessment: ReadinessAssessment;
  targetTitle: string;
  selectedState: string;
  stateNote: string;
  language: Language;
  journeyHref: string;
  schemeHref?: string;
  onEditAnswers: () => void;
  onReset: () => void;
}

export function ReadinessVerdictCard({
  assessment,
  targetTitle,
  selectedState,
  stateNote,
  language,
  journeyHref,
  schemeHref,
  onEditAnswers,
  onReset,
}: ReadinessVerdictCardProps) {
  const L = createLocalizer(language);

  const verdictStyle = (() => {
    switch (assessment.verdict) {
      case "ready":
        return {
          container: "border-emerald-300 bg-emerald-50/70",
          badge: "border-emerald-300 bg-white text-emerald-950",
          label: L(
            "Ready to Proceed (Indicative)",
            "దరఖాస్తుకు సిద్ధంగా ఉన్నారు",
            "आवेदन के लिए तैयार (संकेतक)"
          ),
        };
      case "action-needed":
        return {
          container: "border-amber-300 bg-amber-50/75",
          badge: "border-amber-300 bg-white text-amber-950",
          label: L(
            "Action Needed — Missing Prerequisites",
            "చర్య అవసరం — పత్రాలు/పూర్వషరతులు లేవు",
            "कार्रवाई आवश्यक — दस्तावेज़ / शर्तें अधूरी"
          ),
        };
      case "confirmation-required":
        return {
          container: "border-blue-200 bg-blue-50/70",
          badge: "border-blue-300 bg-white text-[#0B1F3A]",
          label: L(
            "Additional Confirmation Required",
            "అదనపు నిర్ధారణ అవసరం",
            "अतिरिक्त पुष्टि आवश्यक"
          ),
        };
      case "not-eligible-indicative":
        return {
          container: "border-slate-300 bg-slate-100",
          badge: "border-slate-300 bg-white text-slate-900",
          label: L(
            "Not Indicatively Eligible",
            "ప్రస్తుత వివరాల ప్రకారం అర్హత కనిపించలేదు",
            "प्रारंभिक पात्रता मानदंड पूरे नहीं"
          ),
        };
    }
  })();

  const channelLabel = (() => {
    switch (assessment.channelRecommendation) {
      case "online-eligible":
        return L(
          "Online Self-Service Portal Eligible",
          "ఆన్‌లైన్ పోర్టల్ ద్వారా నేరుగా దరఖాస్తు చేయవచ్చు",
          "ऑनलाइन स्व-सेवा पोर्टल द्वारा आवेदन योग्य"
        );
      case "offline-required":
        return L(
          "In-Person Counter / Biometric Visit Required",
          "కేంద్రంలో ప్రత్యక్ష / బయోమెట్రిక్ హాజరు తప్పనిసరి",
          "अधिकृत केंद्र पर व्यक्तिगत / बायोमेट्रिक उपस्थिति अनिवार्य"
        );
      case "hybrid-portal-plus-office":
        return L(
          "Hybrid: Online Filing + Office / Field Verification",
          "ఆన్‌లైన్ నమోదు + కార్యాలయ / VRO పరిశీలన",
          "हाइब्रिड: ऑनलाइन आवेदन + कार्यालय / फील्ड सत्यापन"
        );
      case "confirm-channel":
        return L(
          "Verify Online vs Offline Channel on Portal",
          "ఆన్‌లైన్ లేదా కేంద్ర విధానాన్ని పోర్టల్‌లో తనిఖీ చేయండి",
          "पोर्टल पर ऑनलाइन या ऑफलाइन माध्यम जांचें"
        );
    }
  })();

  const eligStatusLabel = (() => {
    switch (assessment.eligibilityStatus) {
      case "indicative-eligible":
        return L(
          "Indicatively Eligible",
          "అర్హత సూచనలు సరిపోతున్నాయి",
          "प्रारंभिक पात्रता अनुकूल"
        );
      case "ineligible-indicative":
        return L(
          "Indicative Exclusion Triggered",
          "అనర్హత నియమం వర్తిస్తోంది",
          "अपवर्जन / अपात्रता शर्त लागू"
        );
      case "needs-confirmation":
        return L(
          "Requires Official Confirmation",
          "అధికారిక నిర్ధారణ అవసరం",
          "आधिकारिक पुष्टि आवश्यक"
        );
    }
  })();

  const docStatusLabel = (() => {
    switch (assessment.documentReadinessStatus) {
      case "documents-ready":
        return L(
          "All Mandatory Proofs Ready",
          "అవసరమైన పత్రాలన్నీ సిద్ధంగా ఉన్నాయి",
          "सभी अनिवार्य दस्तावेज़ तैयार हैं"
        );
      case "missing-mandatory":
        return L(
          "Missing Mandatory Documents",
          "తప్పనిసరి పత్రాలు లేవు",
          "अनिवार्य दस्तावेज़ उपलब्ध नहीं हैं"
        );
      case "optional-only-missing":
        return L(
          "Mandatory Ready (Optional Proofs Missing)",
          "తప్పనిసరి పత్రాలు సిద్ధం (ఐచ్ఛిక పత్రాలు లేవు)",
          "अनिवार्य तैयार (वैकल्पिक प्रमाण अनुपस्थित)"
        );
      case "documents-unconfirmed":
        return L(
          "Proof Availability Unconfirmed",
          "పత్రాల లభ్యత నిర్ధారించబడలేదు",
          "दस्तावेज़ उपलब्धता अपुष्ट"
        );
    }
  })();

  const confirmations = L(
    assessment.conditionsRequiringConfirmation,
    assessment.conditionsRequiringConfirmationTe,
    assessment.conditionsRequiringConfirmationHi
  );

  return (
    <section
      aria-labelledby="readiness-verdict-heading"
      className="space-y-6 animate-fade-in-up"
    >
      {/* Top Verdict Banner */}
      <div className={`rounded-3xl border p-6 sm:p-8 ${verdictStyle.container}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${verdictStyle.badge}`}
              >
                {assessment.verdict === "ready" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
                ) : (
                  <Info className="h-3.5 w-3.5 text-[#0B1F3A]" aria-hidden="true" />
                )}
                <span>{verdictStyle.label}</span>
              </span>
              <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700">
                {assessment.verificationStatus === "verified" &&
                assessment.lastVerified
                  ? `${L("Verified source rule:", "ధృవీకరణ:", "सत्यापित नियम:")} ${
                      assessment.lastVerified
                    }`
                  : assessment.verificationStatus === "outdated"
                    ? L(
                        "Information may be outdated — verify latest official circular",
                        "సమాచారం పాతదిగా ఉండవచ్చు — తాజా ఉత్తర్వులు చూడండి",
                        "जानकारी पुरानी हो सकती है — नवीनतम परिपत्र जांचें"
                      )
                    : assessment.verificationStatus === "unavailable"
                      ? L(
                          "Official information currently unavailable — confirm with authority",
                          "అధికారిక వివరాలు ప్రస్తుతం అందుబాటులో లేవు",
                          "आधिकारिक जानकारी वर्तमान में अनुपलब्ध है"
                        )
                      : L(
                          "Confirmation required against current official circular",
                          "తాజా ప్రభుత్వ ఉత్తర్వుల్లో తనిఖీ అవసరం",
                          "नवीनतम सरकारी परिपत्र पर पुष्टि आवश्यक"
                        )}
              </span>
            </div>

            <h2
              id="readiness-verdict-heading"
              className="mt-3 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl"
            >
              {targetTitle}
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {L("Application Channel:", "దరఖాస్తు విధానం:", "आवेदन माध्यम:")}{" "}
              {channelLabel}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onEditAnswers}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{L("Edit Answers", "సమాధానాలు మార్చు", "उत्तर बदलें")}</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{L("Start Over", "మళ్ళీ ప్రారంభించు", "रीसेट करें")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Integrity Warnings (if any custom/edge broken refs) */}
      {assessment.integrityWarnings.length > 0 && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold text-amber-950"
        >
          {assessment.integrityWarnings.join(" ")}
        </div>
      )}

      {/* Strictly Separated Eligibility vs Document Readiness Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Panel 1: Eligibility Dimension */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-extrabold text-[#0B1F3A]">
              {L(
                "1. Eligibility & Channel Assessment",
                "1. అర్హత మరియు విధాన పరిశీలన",
                "1. पात्रता और माध्यम मूल्यांकन"
              )}
            </h3>
            <span className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs font-bold text-[#0B1F3A]">
              {eligStatusLabel}
            </span>
          </div>

          <ul className="space-y-2.5 text-xs">
            {assessment.eligibilityChecks.map((chk) => (
              <li
                key={chk.questionId}
                className={`rounded-xl border p-3 ${
                  chk.status === "passed"
                    ? "border-emerald-200 bg-emerald-50/50 text-emerald-950"
                    : chk.status === "failed"
                      ? "border-red-200 bg-red-50/60 text-red-950"
                      : "border-amber-200 bg-amber-50/50 text-amber-950"
                }`}
              >
                <p className="font-bold">
                  {chk.status === "passed"
                    ? "✓ "
                    : chk.status === "failed"
                      ? "✕ "
                      : "? "}
                  {L(chk.label, chk.labelTe, chk.labelHi)}
                </p>
                <p className="mt-1 leading-relaxed">
                  {L(chk.detail, chk.detailTe, chk.detailHi)}
                </p>
              </li>
            ))}
          </ul>

          {confirmations.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 space-y-1">
              <p className="flex items-center gap-1.5 font-extrabold">
                <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {L(
                    "Conditions Requiring Confirmation:",
                    "నిర్ధారణ అవసరమైన అంశాలు:",
                    "पुष्टि आवश्यक शर्तें:"
                  )}
                </span>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                {confirmations.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </article>

        {/* Panel 2: Document Readiness & Missing Prerequisites */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-extrabold text-[#0B1F3A]">
              {L(
                "2. Document & Prerequisite Readiness",
                "2. పత్రాలు & పూర్వషరతుల సిద్ధత",
                "2. दस्तावेज़ और पूर्वापेक्षा तैयारी"
              )}
            </h3>
            <span className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs font-bold text-[#0B1F3A]">
              {docStatusLabel}
            </span>
          </div>

          {assessment.satisfiedProofGroups.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                {L("Satisfied Proof Groups", "సిద్ధంగా ఉన్న పత్రాలు", "तैयार प्रमाण समूह")}
              </p>
              <ul className="space-y-1.5 text-xs">
                {assessment.satisfiedProofGroups.map((g) => (
                  <li
                    key={g.groupId}
                    className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 font-semibold text-emerald-950"
                  >
                    ✓ {L(g.title, g.titleTe, g.titleHi)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {assessment.missingPrerequisites.length > 0 && (
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {L(
                    "Missing Mandatory Documents & Prerequisite Path",
                    "లేని తప్పనిసరి పత్రాలు & ముందుగా పొందాల్సినవి",
                    "अनुपस्थित अनिवार्य दस्तावेज़ एवं पूर्वापेक्षा मार्ग"
                  )}
                </span>
              </p>
              <ul className="space-y-2.5 text-xs">
                {assessment.missingPrerequisites.map((missing) => (
                  <li
                    key={`${missing.proofGroupId}-${missing.prerequisiteDocSlug ?? "none"}`}
                    className="rounded-xl border border-amber-300 bg-amber-50/60 p-3 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#0B1F3A]">
                        {L(missing.title, missing.titleTe, missing.titleHi)}
                      </span>
                      {missing.depth > 1 && (
                        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200">
                          {L(
                            `Step-${missing.depth} Prerequisite`,
                            `దశ-${missing.depth} పూర్వ పత్రం`,
                            `चरण-${missing.depth} पूर्वापेक्षा`
                          )}
                        </span>
                      )}
                    </div>

                    {!missing.isInvalidReference && !missing.isCircularReference && (
                      <div className="flex flex-wrap gap-2">
                        {missing.readinessTargetId && (
                          <Link
                            href={`/readiness?target=${missing.readinessTargetId}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#133158]"
                          >
                            <span>
                              {L(
                                "Check Prerequisite Readiness",
                                "దీని సంసిద్ధత చూడండి",
                                "इसकी तैयारी जांचें"
                              )}
                            </span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )}
                        {missing.checklistHref && (
                          <Link
                            href={missing.checklistHref}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-950 hover:bg-emerald-50"
                          >
                            <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
                            <span>{L("Open Checklist", "చెక్‌లిస్ట్", "चेकलिस्ट खोलें")}</span>
                          </Link>
                        )}
                        {missing.guideHref && (
                          <Link
                            href={missing.guideHref}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1F3A] hover:bg-slate-50"
                          >
                            <span>{L("Read Document Guide", "పత్రం గైడ్", "दस्तावेज़ गाइड")}</span>
                          </Link>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {assessment.missingOptionalDocs.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
              <p className="font-bold text-[#0B1F3A]">
                {L(
                  "Optional / Case-Specific Documents Missing:",
                  "ఐచ్ఛిక పత్రాలు (వర్తిస్తే అవసరం):",
                  "वैकल्पिक / परिस्थिति-विशेष दस्तावेज़:"
                )}
              </p>
              <ul className="list-disc pl-5">
                {assessment.missingOptionalDocs.map((opt) => (
                  <li key={opt.groupId}>{L(opt.title, opt.titleTe, opt.titleHi)}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>

      {/* State Guidance & Recommended Next Actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-700">
          <strong className="text-[#0B1F3A]">
            {L(
              `${selectedState} Note:`,
              `${selectedState} గమనిక:`,
              `${selectedState} निर्देश:`
            )}
          </strong>{" "}
          {stateNote}
        </div>

        <div>
          <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-[#0B1F3A]">
            {L("Recommended Next Actions", "తదుపరి సూచించిన చర్యలు", "अनुशंसित अगले कदम")}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {assessment.recommendedActions.map((act) =>
              act.external ? (
                <a
                  key={act.href + act.label}
                  href={act.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#138808] px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{L(act.label, act.labelTe, act.labelHi)}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={act.href + act.label}
                  href={act.href}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50 transition"
                >
                  <span>{L(act.label, act.labelTe, act.labelHi)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )
            )}

            <Link
              href={journeyHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF9933] px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:bg-[#f58a1f] transition"
            >
              <span>
                {L(
                  "Open 7-Step Guided Journey",
                  "7-అడుగుల ప్రయాణ గైడ్",
                  "7-चरणीय निर्देशित यात्रा खोलें"
                )}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {schemeHref && (
              <Link
                href={schemeHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A]"
              >
                <span>
                  {L(
                    "View Scheme in Finder",
                    "పథకం వివరాలు చూడండి",
                    "Scheme Finder में देखें"
                  )}
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Strictly Mandatory Independent Disclaimer */}
        <p className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]"
            aria-hidden="true"
          />
          <span>
            {L(
              assessment.disclaimer,
              assessment.disclaimerTe,
              assessment.disclaimerHi
            )}
          </span>
        </p>

        <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
          <ShieldCheck className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
          <span>
            {L("Source Reference:", "ఆధార పోర్టల్:", "स्रोत संदर्भ:")}{" "}
            <a
              href={
                isApprovedOfficialUrl(assessment.sourceUrl)
                  ? assessment.sourceUrl
                  : SAFE_PORTAL_FALLBACK_URL
              }
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B1F3A] underline underline-offset-2"
            >
              {isApprovedOfficialUrl(assessment.sourceUrl)
                ? assessment.sourceUrl
                : SAFE_PORTAL_FALLBACK_URL}
            </a>
          </span>
        </p>
      </div>
    </section>
  );
}
