"use client";

import {
  Clock,
  ExternalLink,
  IndianRupee,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { createLocalizer } from "@/lib/i18n";
import { Language } from "@/types/portal";
import { CitizenJourney } from "@/types/saathiAi";

export function JourneyOverviewCard({
  journey,
  completedCount,
  totalSteps,
  progressPct,
  language,
  onRestart,
  onClear,
}: {
  journey: CitizenJourney;
  completedCount: number;
  totalSteps: number;
  progressPct: number;
  language: Language;
  onRestart: () => void;
  onClear: () => void;
}) {
  const L = createLocalizer(language);

  return (
    <section
      aria-labelledby="active-journey-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#0B1F3A]">
              {journey.availabilityMode}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                journey.verificationStatus === "verified"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-amber-300 bg-amber-50 text-amber-950"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {journey.verificationStatus === "verified"
                ? L(
                    "Verified Official Rule",
                    "ధృవీకరించిన అధికారిక నియమం",
                    "सत्यापित आधिकारिक नियम"
                  )
                : L(
                    "Verify Fees / SLA on Official Portal",
                    "అధికారిక పోర్టల్‌లో తనిఖీ అవసరం",
                    "आधिकारिक पोर्टल पर शुल्क / समय सत्यापित करें"
                  )}
            </span>
          </div>
          <h2
            id="active-journey-heading"
            className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl"
          >
            {L(journey.serviceTitle, journey.serviceTitleTe, journey.serviceTitleHi)}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-600">
            {L("Your Goal:", "మీ లక్ష్యం:", "आपका लक्ष्य:")} &ldquo;
            {journey.objective}&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{L("Restart Progress", "రీసెట్", "प्रगति रीसेट करें")}</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-900 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{L("Clear Journey", "ప్రయాణం క్లియర్", "यात्रा हटाएं")}</span>
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#0B1F3A]">
          <span>
            {L(
              `${completedCount} of ${totalSteps} steps completed`,
              `${totalSteps} దశలలో ${completedCount} పూర్తయ్యాయి`,
              `${totalSteps} में से ${completedCount} चरण पूर्ण`
            )}
          </span>
          <span className="text-emerald-900">{progressPct}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={L(
            "Citizen journey completion progress",
            "ప్రయాణ పురోగతి",
            "नागरिक यात्रा पूर्णता प्रगति"
          )}
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-3 w-full overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-[#138808] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Fee & Processing Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
            <IndianRupee className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
            {L("Applicable Fees", "వర్తించే రుసుము", "लागू शुल्क")}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
            {L(journey.feesSummary, journey.feesSummaryTe, journey.feesSummaryHi)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
            <Clock className="h-3.5 w-3.5 text-[#0B1F3A]" aria-hidden="true" />
            {L("Expected Processing Time", "అంచనా సమయం", "अनुमानित प्रोसेसिंग समय")}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
            {L(
              journey.processingSummary,
              journey.processingSummaryTe,
              journey.processingSummaryHi
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
        <p className="text-xs font-medium text-emerald-950">
          {L(
            journey.verificationNote,
            journey.verificationNoteTe,
            journey.verificationNoteHi
          )}
        </p>
        <a
          href={journey.officialPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#138808] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
        >
          <span>{journey.officialPortalName}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
