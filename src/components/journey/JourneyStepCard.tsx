"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { createLocalizer } from "@/lib/i18n";
import { Language } from "@/types/portal";
import { CitizenJourneyStep } from "@/types/saathiAi";

export function JourneyStepCard({
  step,
  isDone,
  language,
  onToggle,
}: {
  step: CitizenJourneyStep;
  isDone: boolean;
  language: Language;
  onToggle: (stepId: string) => void;
}) {
  const L = createLocalizer(language);
  const stepTitle = L(step.title, step.titleTe, step.titleHi);
  const stepExplanation = L(
    step.explanation,
    step.explanationTe,
    step.explanationHi
  );
  const stepDetails = L(step.details, step.detailsTe, step.detailsHi);

  return (
    <li
      className={`rounded-2xl border p-5 transition-all ${
        isDone
          ? "border-emerald-300 bg-emerald-50/40"
          : "border-slate-200 bg-white shadow-xs"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
              isDone ? "bg-[#138808] text-white" : "bg-[#0B1F3A] text-white"
            }`}
          >
            {step.stepNumber}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-extrabold text-[#0B1F3A] sm:text-lg">
                {stepTitle}
              </h3>
              {isDone && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {L("Completed", "పూర్తయింది", "पूर्ण")}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {stepExplanation}
            </p>
          </div>
        </div>

        <label
          htmlFor={`journey-check-${step.id}`}
          className="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A]"
        >
          <input
            id={`journey-check-${step.id}`}
            type="checkbox"
            checked={isDone}
            onChange={() => onToggle(step.id)}
            className="h-4 w-4 accent-[#138808] cursor-pointer"
          />
          <span>{L("Done", "పూర్తి", "पूर्ण")}</span>
        </label>
      </div>

      {stepDetails.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3 text-sm text-slate-700">
          {stepDetails.map((detail, idx) => (
            <li key={`${step.id}-det-${idx}-${detail.slice(0, 20)}`} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]"
                aria-hidden="true"
              />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      )}

      {step.requiresConfirmation && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-950">
          {L(
            "Requires confirmation: State or counter-level fees and SLAs vary — verify directly on the linked official portal.",
            "రాష్ట్రాన్ని బట్టి రుసుము/సమయం మారవచ్చు — అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.",
            "पुष्टि आवश्यक: राज्य या केंद्र स्तर पर शुल्क और समय भिन्न हो सकते हैं — सीधे संलग्न आधिकारिक पोर्टल पर जांचें।"
          )}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 text-xs">
        <a
          href={step.officialSource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
        >
          <span>
            {L("Source:", "అధికారిక ఆధారం:", "स्रोत:")} {step.officialSource.title} (
            {step.officialSource.lastVerified ??
              L("Date unconfirmed", "తేదీ నిర్ధారించబడలేదు", "तिथि अपुष्ट")}
            )
          </span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={step.internalGuideLink.href}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50"
          >
            <span>
              {L(
                step.internalGuideLink.label,
                step.internalGuideLink.labelTe,
                step.internalGuideLink.labelHi
              )}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {step.secondaryGuideLinks?.map((secLink) => (
            <Link
              key={secLink.href}
              href={secLink.href}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-950 hover:bg-emerald-100"
            >
              <span>
                {L(secLink.label, secLink.labelTe, secLink.labelHi)}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}
