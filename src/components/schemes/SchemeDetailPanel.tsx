"use client";

import Link from "next/link";
import {
  Bot,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Info,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import { getChecklistTemplateBySlug } from "@/data/checklists";
import { createLocalizer, pickLocalized } from "@/lib/i18n";
import { resolveLocalizedScheme } from "@/lib/schemeLocalization";
import { Language } from "@/types/portal";
import { SchemeEligibilityMatch, SchemeHiTranslation } from "@/types/schemes";
import { getVerificationStatusPresentation } from "./schemeBadgeHelpers";

export function SchemeDetailPanel({
  match,
  language,
  schemesHiMap,
}: {
  match: SchemeEligibilityMatch;
  language: Language;
  schemesHiMap?: Record<string, SchemeHiTranslation>;
}) {
  const L = createLocalizer(language);
  const selLoc = resolveLocalizedScheme(
    match.scheme,
    language,
    schemesHiMap?.[match.scheme.slug]
  );
  const detailStatus = getVerificationStatusPresentation(
    match.scheme.verificationStatus,
    language
  );
  const selSatisfied = pickLocalized(
    language,
    match.satisfiedConditions,
    match.satisfiedConditionsTe,
    match.satisfiedConditionsHi
  );
  const selNeedsConf = pickLocalized(
    language,
    match.needsConfirmation,
    match.needsConfirmationTe,
    match.needsConfirmationHi
  );
  const selMissing = pickLocalized(
    language,
    match.missingInformation,
    match.missingInformationTe,
    match.missingInformationHi
  );

  return (
    <div className="lg:col-span-6">
      <section
        id="scheme-details"
        aria-labelledby="scheme-detail-heading"
        className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6"
      >
        {/* Header & Verification Status */}
        <div className="border-b border-slate-200 pb-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
              {selLoc.department}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${detailStatus.badgeClass}`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {detailStatus.label}
            </span>
          </div>

          <h2
            id="scheme-detail-heading"
            className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl"
          >
            {selLoc.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {selLoc.description}
          </p>
        </div>

        {/* Detailed Eligibility Match Audit Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
          <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1F3A]">
            <Info className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
            {L(
              "Eligibility Assessment Breakdown",
              "అర్హత పరిశీలన సారాంశం",
              "पात्रता मूल्यांकन विवरण"
            )}
          </h3>

          {selSatisfied.length > 0 && (
            <div>
              <p className="text-xs font-bold text-emerald-900">
                {L("Appears Satisfied:", "సరిపోలిన అంశాలు:", "मेल खाने वाली शर्तें:")}
              </p>
              <ul className="mt-1 space-y-1 text-xs text-emerald-950">
                {selSatisfied.map((item, i) => (
                  <li key={`${match.scheme.slug}-sat-${i}-${item.slice(0, 20)}`}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-xs font-bold text-amber-950">
              {L(
                "Conditions Requiring Confirmation:",
                "ధృవీకరణ అవసరమైన షరతులు:",
                "पुष्टि आवश्यक वाली शर्तें:"
              )}
            </p>
            <ul className="mt-1 space-y-1 text-xs text-slate-700">
              {selNeedsConf.map((item, i) => (
                <li key={`${match.scheme.slug}-conf-${i}-${item.slice(0, 20)}`}>• {item}</li>
              ))}
            </ul>
          </div>

          {selMissing.length > 0 && (
            <p className="text-xs text-slate-600">
              <strong>
                {L(
                  "Missing Information:",
                  "తెలియని ప్రొఫైల్ అంశాలు:",
                  "अपूर्ण प्रोफ़ाइल जानकारी:"
                )}
              </strong>{" "}
              {selMissing.join(", ")}
            </p>
          )}
        </div>

        {/* Benefits */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#0B1F3A]">
            <CheckCircle2 className="h-4 w-4 text-emerald-800" aria-hidden="true" />
            {L("Benefits", "పథకం ప్రయోజనాలు", "योजना के लाभ")}
          </h3>
          <ul className="space-y-2 text-sm text-slate-700">
            {selLoc.benefits.map((b, i) => (
              <li key={`${match.scheme.slug}-ben-${i}-${b.slice(0, 20)}`} className="flex items-start gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                  aria-hidden="true"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Official Eligibility Criteria */}
        <div>
          <h3 className="mb-2 text-sm font-extrabold text-[#0B1F3A]">
            {L("Eligibility Rules", "అధికారిక అర్హత నిబంధనలు", "आधिकारिक पात्रता नियम")}
          </h3>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {selLoc.eligibilityCriteria.map((el, i) => (
              <li key={`${match.scheme.slug}-elig-${i}-${el.slice(0, 20)}`} className="flex items-start gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]"
                  aria-hidden="true"
                />
                <span>{el}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents with Internal Checklist/Guide Links */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#0B1F3A]">
            <FileText className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
            {L("Required Documents", "అవసరమైన పత్రాలు", "आवश्यक दस्तावेज़")}
          </h3>
          {(() => {
            const checklistLinks: Array<{ docSlug: string; label: string }> = [];
            const seenChecklistSlugs = new Set<string>();
            for (const req of selLoc.requiredDocuments) {
              if (
                req.docSlug &&
                !seenChecklistSlugs.has(req.docSlug) &&
                getChecklistTemplateBySlug(req.docSlug)
              ) {
                seenChecklistSlugs.add(req.docSlug);
                checklistLinks.push({
                  docSlug: req.docSlug,
                  label: req.localizedName,
                });
                if (checklistLinks.length >= 2) break;
              }
            }
            return checklistLinks.length > 0 ? (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {checklistLinks.map((cl) => (
                  <Link
                    key={`top-checklist-${cl.docSlug}`}
                    href={`/checklist?doc=${cl.docSlug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-950 hover:bg-emerald-100"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {L("Checklist:", "చెక్‌లిస్ట్:", "चेकलिस्ट:")} {cl.label}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mb-2 text-xs text-slate-600">
                {L(
                  "No interactive pre-built document checklist maps directly to these proofs — review the required list below.",
                  "ఈ పత్రాలకు ప్రత్యేక చెక్‌లిస్ట్ లేదు — క్రింది జాబితాను పరిశీలించండి.",
                  "इन प्रमाणों के लिए कोई पूर्व-निर्मित चेकलिस्ट उपलब्ध नहीं है — नीचे दी गई सूची देखें।"
                )}
              </p>
            );
          })()}
          <ul className="space-y-2 text-sm text-slate-700">
            {selLoc.requiredDocuments.map((req, idx) => {
              const hasChecklist = Boolean(
                req.docSlug && getChecklistTemplateBySlug(req.docSlug)
              );
              return (
                <li
                  key={`${match.scheme.slug}-req-${req.docSlug ?? idx}-${req.name.slice(0, 20)}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2"
                >
                  <span className="text-xs font-semibold text-[#0B1F3A]">
                    {req.localizedName}
                  </span>
                  {req.docSlug && (
                    <div className="flex items-center gap-2 text-[11px] font-bold">
                      <Link
                        href={`/documents/${req.docSlug}`}
                        className="text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
                      >
                        {L("Guide", "గైడ్", "गाइड")}
                      </Link>
                      {hasChecklist && (
                        <Link
                          href={`/checklist?doc=${req.docSlug}`}
                          className="inline-flex items-center gap-0.5 text-emerald-900 underline underline-offset-2"
                        >
                          <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
                          {L("Checklist", "చెక్‌లిస్ట్", "चेकलिस्ट")}
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Application Steps */}
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#0B1F3A]">
            <ListChecks className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
            {L("Application Procedure", "దరఖాస్తు విధానం", "आवेदन प्रक्रिया")}
          </h3>
          <ol className="space-y-2 text-sm text-slate-700">
            {selLoc.applicationProcedure.map((step, i) => (
              <li key={`${match.scheme.slug}-step-${i}-${step.slice(0, 20)}`} className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-[11px] font-bold text-white mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Official Source Attribution & Actions */}
        <div className="space-y-3 border-t border-slate-200 pt-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 space-y-1.5">
            <p>
              <strong>
                {L("Verification Status:", "ధృవీకరణ స్థితి:", "सत्यापन स्थिति:")}
              </strong>{" "}
              {selLoc.verificationNote}{" "}
              {match.scheme.lastVerified ? (
                <span>
                  ({L("Last checked:", "చివరి తనిఖీ తేదీ:", "अंतिम जांच तिथि:")}{" "}
                  {match.scheme.lastVerified})
                </span>
              ) : (
                <span className="font-semibold text-amber-950">
                  (
                  {L(
                    "Verification date not established — check official portal directly",
                    "ధృవీకరణ తేదీ నిర్ధారించబడలేదు — సంబంధిత పోర్టల్‌లో తనిఖీ చేయండి",
                    "सत्यापन तिथि स्थापित नहीं — सीधे आधिकारिक पोर्टल जांचें"
                  )}
                  )
                </span>
              )}
            </p>

            {selLoc.outdatedWarning && (
              <p className="font-semibold text-amber-950">{selLoc.outdatedWarning}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={match.scheme.officialApplicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#138808] px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
            >
              <span>
                {`${selLoc.actionPortalLabel} (${match.scheme.officialPortalName})`}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={match.scheme.officialInformationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A] transition"
            >
              <span>{selLoc.infoPortalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <Link
              href={`/assistant?scheme=${match.scheme.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF9933] px-4 py-2.5 text-xs font-bold text-[#0B1F3A] hover:bg-[#f58a1f] transition"
            >
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{L("Ask Saathi AI", "Saathi AI తో అడగండి", "साथी AI से पूछें")}</span>
            </Link>
          </div>

          {selLoc.additionalOfficialLinks &&
            selLoc.additionalOfficialLinks.length > 0 && (
              <div className="pt-1">
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {L(
                    "Related Official Portals:",
                    "సంబంధిత అధికారిక పోర్టల్స్:",
                    "संबंधित आधिकारिक पोर्टल:"
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selLoc.additionalOfficialLinks.map((linkItem) => (
                    <a
                      key={linkItem.url}
                      href={linkItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
                    >
                      <span>{linkItem.localizedLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
        </div>
      </section>
    </div>
  );
}
