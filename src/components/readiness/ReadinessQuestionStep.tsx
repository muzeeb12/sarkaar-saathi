"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import { createLocalizer } from "@/lib/i18n";
import { Language } from "@/types/portal";
import {
  ProofRequirementGroup,
  ReadinessAnswerValue,
  ReadinessRule,
  ReadinessRuleHiTranslation,
} from "@/types/readiness";

export type UiProofState = "original" | "digital" | "missing" | "not-sure";

interface ReadinessQuestionStepProps {
  rule: ReadinessRule;
  hiRule?: ReadinessRuleHiTranslation;
  language: Language;
  stepPhase: "questions" | "proofs";
  questionAnswers: Record<string, ReadinessAnswerValue>;
  proofStates: Record<string, UiProofState>;
  validationError: string | null;
  onAnswerChange: (questionId: string, value: ReadinessAnswerValue) => void;
  onProofChange: (optionId: string, state: UiProofState) => void;
  onBack: () => void;
  onNext: () => void;
}

function isGroupApplicable(
  group: ProofRequirementGroup,
  answers: Record<string, ReadinessAnswerValue>
): boolean {
  if (!group.conditionalWhen) return true;
  const val = answers[group.conditionalWhen.questionId];
  return Boolean(val && group.conditionalWhen.answerIn.includes(val));
}

export function ReadinessQuestionStep({
  rule,
  hiRule,
  language,
  stepPhase,
  questionAnswers,
  proofStates,
  validationError,
  onAnswerChange,
  onProofChange,
  onBack,
  onNext,
}: ReadinessQuestionStepProps) {
  const L = createLocalizer(language);

  const visibleQuestions = rule.questions;
  const answeredCount = visibleQuestions.filter((q) =>
    Boolean(questionAnswers[q.id]?.trim())
  ).length;

  const applicableGroups = rule.proofGroups.filter((grp) =>
    isGroupApplicable(grp, questionAnswers)
  );
  const completedGroupsCount = applicableGroups.filter((grp) =>
    grp.options.some((opt) => {
      const s = proofStates[opt.id] ?? proofStates[grp.id];
      return Boolean(s);
    })
  ).length;

  const progressCurrent =
    stepPhase === "questions" ? answeredCount : completedGroupsCount;
  const progressTotal =
    stepPhase === "questions"
      ? Math.max(1, visibleQuestions.length)
      : Math.max(1, applicableGroups.length);
  const progressPct = Math.round((progressCurrent / progressTotal) * 100);

  return (
    <section
      aria-labelledby="readiness-step-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6 animate-fade-in-up"
    >
      {/* Header & Progress Bar */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
            {stepPhase === "questions" ? (
              <HelpCircle className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
            ) : (
              <FileCheck2 className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
            )}
            <span>
              {stepPhase === "questions"
                ? L(
                    "Step 2 of 3 · Eligibility & Channel Questions",
                    "దశ 2/3 · అర్హత మరియు విధాన ప్రశ్నలు",
                    "चरण 2/3 · पात्रता एवं माध्यम प्रश्न"
                  )
                : L(
                    "Step 3 of 3 · Document & Proof Check",
                    "దశ 3/3 · అవసరమైన పత్రాల తనిఖీ",
                    "चरण 3/3 · दस्तावेज़ और प्रमाण जांच"
                  )}
            </span>
          </span>

          <span className="text-xs font-bold text-slate-600">
            {progressCurrent} / {progressTotal}{" "}
            {L("completed", "పూర్తయింది", "पूर्ण")}
          </span>
        </div>

        <h2
          id="readiness-step-heading"
          className="mt-3 text-xl font-extrabold text-[#0B1F3A] sm:text-2xl"
        >
          {L(rule.title, rule.titleTe, hiRule?.title ?? rule.title)}
        </h2>

        <div
          role="progressbar"
          aria-label={L(
            "Readiness step completion",
            "సంసిద్ధత దశ పురోగతి",
            "तैयारी चरण प्रगति"
          )}
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-[#0B1F3A] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Validation Alert */}
      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Phase 1: Questions */}
      {stepPhase === "questions" && (
        <div className="space-y-5">
          {visibleQuestions.map((q, idx) => {
            const hiQ = hiRule?.questions[q.id];
            const selected = questionAnswers[q.id] ?? "";
            const options =
              q.kind === "yes-no-unsure"
                ? [
                    {
                      value: "yes",
                      label: L("Yes", "అవును", "हाँ"),
                    },
                    {
                      value: "no",
                      label: L("No", "కాదు", "नहीं"),
                    },
                    {
                      value: "not-sure",
                      label: L("Not Sure", "ఖచ్చితంగా తెలియదు", "निश्चित नहीं"),
                    },
                  ]
                : (q.options ?? []).map((opt) => ({
                    value: opt.value,
                    label: L(
                      opt.label,
                      opt.labelTe,
                      hiQ?.options?.[opt.value] ?? opt.label
                    ),
                  }));

            return (
              <fieldset
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <legend className="text-sm font-bold text-[#0B1F3A] sm:text-base">
                    <span className="mr-1.5 text-[#9A3412]">{idx + 1}.</span>
                    {L(q.prompt, q.promptTe, hiQ?.prompt ?? q.prompt)}
                  </legend>
                  {q.verificationStatus === "requires-confirmation" && (
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-950">
                      {L(
                        "Verify on official portal",
                        "పోర్టల్‌లో తనిఖీ అవసరం",
                        "आधिकारिक पोर्टल पर जांचें"
                      )}
                    </span>
                  )}
                </div>

                {(q.helpText || hiQ?.helpText) && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    {L(
                      q.helpText ?? "",
                      q.helpTextTe ?? q.helpText ?? "",
                      hiQ?.helpText ?? q.helpText ?? ""
                    )}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-1">
                  {options.map((opt) => {
                    const isSelected = selected === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onAnswerChange(q.id, opt.value)}
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition cursor-pointer sm:text-sm ${
                          isSelected
                            ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-xs"
                            : "border-slate-300 bg-white text-slate-800 hover:border-[#0B1F3A]/50"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isSelected && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#FF9933]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>
      )}

      {/* Phase 2: Proof Requirements */}
      {stepPhase === "proofs" && (
        <div className="space-y-5">
          {applicableGroups.map((group) => {
            const hiGroup = hiRule?.proofGroups[group.id];
            const isMandatory = group.requirementKind === "mandatory";
            return (
              <fieldset
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <legend className="text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                      {L(group.title, group.titleTe, hiGroup?.title ?? group.title)}
                    </legend>
                    {(group.description || hiGroup?.description) && (
                      <p className="mt-1 text-xs text-slate-600">
                        {L(
                          group.description ?? "",
                          group.descriptionTe ?? group.description ?? "",
                          hiGroup?.description ?? group.description ?? ""
                        )}
                      </p>
                    )}
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      isMandatory
                        ? "border-blue-300 bg-blue-50 text-[#0B1F3A]"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {isMandatory
                      ? L(
                          `Mandatory (Any ${group.minimumRequired} required)`,
                          `తప్పనిసరి (ఏదైనా ${group.minimumRequired})`,
                          `अनिवार्य (कोई भी ${group.minimumRequired})`
                        )
                      : L(
                          "Optional Supporting Proof",
                          "ఐచ్ఛిక సహాయక పత్రం",
                          "वैकल्पिक सहायक प्रमाण"
                        )}
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {group.options.map((opt) => {
                    const currentState =
                      proofStates[opt.id] ?? proofStates[group.id] ?? null;
                    const optLabel = L(
                      opt.label,
                      opt.labelTe,
                      hiGroup?.options[opt.id] ?? opt.label
                    );
                    const stateButtons: Array<{
                      key: UiProofState;
                      label: string;
                      activeClass: string;
                    }> = [
                      {
                        key: "original",
                        label: L("Original Ready", "అసలు ఉంది", "मूल दस्तावेज़ है"),
                        activeClass: "border-[#138808] bg-[#138808] text-white",
                      },
                      {
                        key: "digital",
                        label: L("Digital / Copy", "డిజిటల్ / కాపీ", "डिजिटल / कॉपी"),
                        activeClass: "border-[#0B1F3A] bg-[#0B1F3A] text-white",
                      },
                      {
                        key: "missing",
                        label: L("Missing", "లేదు", "उपलब्ध नहीं"),
                        activeClass: "border-amber-700 bg-amber-700 text-white",
                      },
                      {
                        key: "not-sure",
                        label: L("Not Sure", "తెలియదు", "निश्चित नहीं"),
                        activeClass: "border-slate-700 bg-slate-700 text-white",
                      },
                    ];

                    return (
                      <div
                        key={opt.id}
                        className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0B1F3A] sm:text-sm">
                            {optLabel}
                          </span>
                          {opt.docSlug && (
                            <div className="flex items-center gap-2 text-[11px] font-bold">
                              <Link
                                href={`/documents/${opt.docSlug}`}
                                className="text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
                              >
                                {L("Guide", "గైడ్", "गाइड")}
                              </Link>
                              <Link
                                href={`/checklist?doc=${opt.docSlug}`}
                                className="inline-flex items-center gap-0.5 text-emerald-900 underline underline-offset-2"
                              >
                                <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
                                <span>{L("Checklist", "చెక్‌లిస్ట్", "चेकलिस्ट")}</span>
                              </Link>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {stateButtons.map((btn) => {
                            const active = currentState === btn.key;
                            return (
                              <button
                                key={btn.key}
                                type="button"
                                aria-pressed={active}
                                aria-label={`${optLabel}: ${btn.label}`}
                                onClick={() => onProofChange(opt.id, btn.key)}
                                className={`min-h-[40px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                                  active
                                    ? btn.activeClass
                                    : "border-slate-300 bg-slate-50 text-slate-800 hover:border-[#0B1F3A]/40 hover:bg-white"
                                }`}
                              >
                                {btn.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>
      )}

      {/* Footer Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{L("Back", "వెనుకకు", "वापस")}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#133158] transition cursor-pointer"
        >
          <span>
            {stepPhase === "questions"
              ? L(
                  "Continue to Documents",
                  "పత్రాల తనిఖీకి వెళ్ళండి",
                  "दस्तावेज़ जांच पर आगे बढ़ें"
                )
              : L(
                  "View Readiness Result",
                  "సంసిద్ధత ఫలితం చూడండి",
                  "तैयारी परिणाम देखें"
                )}
          </span>
          <ArrowRight className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
        </button>
      </div>

      {/* Independent Guidance Tag */}
      <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
        <ShieldCheck className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
        <span>
          {L(
            "All answers remain privately in your browser session and are never transmitted or stored as personal identifiers.",
            "మీ సమాధానాలు మీ బ్రౌజర్‌లో మాత్రమే ఉంటాయి — ఎక్కడా సేవ్/పంపబడవు.",
            "आपके सभी उत्तर केवल आपके ब्राउज़र सत्र में रहते हैं और किसी सर्वर पर नहीं भेजे जाते।"
          )}
        </span>
      </p>
    </section>
  );
}
