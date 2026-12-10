"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { JourneyFollowUpSidebar } from "@/components/journey/JourneyFollowUpSidebar";
import { JourneyOverviewCard } from "@/components/journey/JourneyOverviewCard";
import { JourneyStepCard } from "@/components/journey/JourneyStepCard";
import {
  createUniqueMessageId,
  FollowUpBubble,
  parsePersistedJourneyJson,
  PersistedJourneyPayload,
  readPersistedJourney,
  readPersistedJourneyJson,
  subscribeToJourneyStore,
  updatePersistedJourney,
  writePersistedJourney,
} from "@/components/journey/journeyStorage";
import { usePortal } from "@/context/PortalContext";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { createLocalizer, pickLocalized } from "@/lib/i18n";
import { clampInput } from "@/lib/inputSafety";
import { checkSaathiPromptSafety, SAATHI_LIMITS } from "@/lib/saathiSafety";
import { useLocationSearch } from "@/lib/useLocationSearch";
import { Language } from "@/types/portal";
import {
  SaathiAiMode,
  SaathiChatResponse,
  SaathiChatTurn,
} from "@/types/saathiAi";

const SAMPLE_OBJECTIVES: Record<Language, string[]> = {
  en: [
    "I lost my PAN card.",
    "I want to update my Aadhaar address.",
    "I need an income certificate.",
    "I want to apply for a passport.",
    "I need to correct my name on a certificate.",
  ],
  te: [
    "నా పాన్ కార్డ్ పోయింది.",
    "నా ఆధార్ చిరునామా అప్‌డేట్ చేయాలి.",
    "నాకు ఆదాయ ధృవీకరణ పత్రం కావాలి.",
    "నేను పాస్‌పోర్ట్ కోసం దరఖాస్తు చేయాలనుకుంటున్నాను.",
    "నా సర్టిఫికెట్‌లో పేరు సవరించాలి.",
  ],
  hi: [
    "मेरा पैन कार्ड खो गया है।",
    "मैं अपने आधार का पता अपडेट करना चाहता हूँ।",
    "मुझे आय प्रमाणपत्र चाहिए।",
    "मैं पासपोर्ट के लिए आवेदन करना चाहता हूँ।",
    "मुझे प्रमाणपत्र में अपना नाम सही कराना है।",
  ],
};

export function JourneyEngineClient({
  initialRuntimeMode,
  initialProviderName,
  initialQueryParam: propInitialQuery,
  initialDocParam: propInitialDoc,
}: {
  initialRuntimeMode: SaathiAiMode;
  initialProviderName: string;
  initialQueryParam?: string;
  initialDocParam?: string;
}) {
  const { language } = usePortal();
  const L = createLocalizer(language);

  const persistedJson = useSyncExternalStore(
    subscribeToJourneyStore,
    readPersistedJourneyJson,
    () => ""
  );

  const persistedState = useMemo<PersistedJourneyPayload | null>(
    () => parsePersistedJourneyJson(persistedJson),
    [persistedJson]
  );

  const locationSearch = useLocationSearch();
  const { initialQueryParam, initialDocParam, initialSchemeParam } = useMemo(() => {
    const urlParams = new URLSearchParams(locationSearch);
    return {
      initialQueryParam: propInitialQuery ?? urlParams.get("q") ?? "",
      initialDocParam: propInitialDoc ?? urlParams.get("doc") ?? "",
      initialSchemeParam: urlParams.get("scheme") ?? "",
    };
  }, [locationSearch, propInitialQuery, propInitialDoc]);

  const [objectiveInput, setObjectiveInput] = useState("");
  const [followUpInput, setFollowUpInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnsweringFollowUp, setIsAnsweringFollowUp] = useState(false);
  const [runtimeMode, setRuntimeMode] = useState<SaathiAiMode>(initialRuntimeMode);
  const [providerName, setProviderName] = useState<string>(initialProviderName);
  const [unsupportedMessage, setUnsupportedMessage] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const autoTriggeredKeyRef = useRef<string | null>(null);
  const generateAbortRef = useRef<AbortController | null>(null);
  const followUpAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      generateAbortRef.current?.abort();
      followUpAbortRef.current?.abort();
    };
  }, []);

  const activeJourney = persistedState?.journey ?? null;
  const completedStepIds = useMemo(
    () => persistedState?.completedStepIds ?? [],
    [persistedState]
  );
  const followUps = useMemo(
    () => persistedState?.followUps ?? [],
    [persistedState]
  );

  const objectiveSafety = checkSaathiPromptSafety(objectiveInput, language);
  const followUpSafety = checkSaathiPromptSafety(followUpInput, language);

  const generateJourney = useCallback(
    async (rawObjective: string, targetLanguage: Language = language) => {
    const TL = createLocalizer(targetLanguage);
    const trimmed = clampInput(
      rawObjective.trim(),
      SAATHI_LIMITS.maxMessageLength
    );
    if (!trimmed) return;
    if (checkSaathiPromptSafety(trimmed, targetLanguage).blocked) return;

    generateAbortRef.current?.abort();
    followUpAbortRef.current?.abort();
    const controller = new AbortController();
    generateAbortRef.current = controller;

    setApiError(null);
    setUnsupportedMessage(null);
    setIsGenerating(true);

    try {
      const res = await fetch("/api/saathi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          language: targetLanguage,
          includeJourney: true,
        }),
      });

      const data = (await res.json()) as
        | SaathiChatResponse
        | { error?: string };

      if (controller.signal.aborted) return;

      if (!res.ok || !("answer" in data)) {
        setApiError(
          ("error" in data && data.error) ||
            TL(
              "Unable to generate citizen journey right now. Please try again.",
              "ప్రయాణ గైడ్ రూపొందించడంలో సమస్య వచ్చింది.",
              "अभी नागरिक यात्रा तैयार करने में असमर्थ। कृपया पुनः प्रयास करें।"
            )
        );
        return;
      }

      setRuntimeMode(data.mode);
      setProviderName(data.providerName);

      if (!data.journey) {
        setUnsupportedMessage(data.answer);
        writePersistedJourney(null);
        return;
      }

      writePersistedJourney({
        journey: data.journey,
        completedStepIds: [],
        followUps: [
          {
            id: createUniqueMessageId("initial-summary"),
            role: "assistant",
            content: data.answer,
            sources: data.sources,
            verificationNote: data.verificationNote,
          },
        ],
      });
      setObjectiveInput("");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setApiError(
        TL(
          "Network error reaching Journey Engine. Please try again.",
          "నెట్‌వర్క్ లోపం ఏర్పడింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
          "यात्रा इंजन तक पहुंचने में नेटवर्क त्रुटि हुई। कृपया पुनः प्रयास करें।"
        )
      );
    } finally {
      if (generateAbortRef.current === controller) {
        setIsGenerating(false);
      }
    }
  }, [language]);

  // Preserve saved progress across reloads: only auto-generate when URL launch params do NOT match an active saved journey
  useEffect(() => {
    const launchKey = `${initialQueryParam}::${initialDocParam}::${initialSchemeParam}`;
    if (!initialQueryParam && !initialDocParam && !initialSchemeParam) return;
    if (autoTriggeredKeyRef.current === launchKey) return;

    const existing = readPersistedJourney();
    if (existing) {
      const matchesDoc =
        Boolean(initialDocParam) && existing.journey.docSlug === initialDocParam;
      const matchesScheme =
        Boolean(initialSchemeParam) &&
        existing.journey.schemeSlug === initialSchemeParam;
      const matchesQuery =
        Boolean(initialQueryParam) &&
        existing.journey.objective.trim().toLowerCase() ===
          initialQueryParam.trim().toLowerCase();
      if (matchesDoc || matchesScheme || matchesQuery) {
        autoTriggeredKeyRef.current = launchKey;
        return;
      }
    }

    const docSummary = initialDocParam
      ? DOCUMENT_SUMMARIES.find((d) => d.slug === initialDocParam)
      : undefined;
    const docGoal = docSummary
      ? pickLocalized(
          language,
          `I need guidance for ${docSummary.name}`,
          `నాకు ${docSummary.nameTe} గురించి మార్గదర్శనం కావాలి`,
          `मुझे ${docSummary.nameHi} के लिए मार्गदर्शन चाहिए`
        )
      : "";
    const schemeGoal = initialSchemeParam
      ? `Tell me how to apply for scheme ${initialSchemeParam.replace(/-/g, " ")}`
      : "";
    const autoGoal = initialQueryParam || docGoal || schemeGoal;
    if (!autoGoal) return;

    const timer = window.setTimeout(() => {
      autoTriggeredKeyRef.current = launchKey;
      void generateJourney(autoGoal, language);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [
    initialQueryParam,
    initialDocParam,
    initialSchemeParam,
    language,
    generateJourney,
  ]);

  const handleToggleStep = (stepId: string) => {
    updatePersistedJourney((current) => {
      if (!current) return current;
      const exists = current.completedStepIds.includes(stepId);
      const updatedCompleted = exists
        ? current.completedStepIds.filter((id) => id !== stepId)
        : [...current.completedStepIds, stepId];
      return {
        ...current,
        completedStepIds: updatedCompleted,
      };
    });
  };

  const handleRestartProgress = () => {
    updatePersistedJourney((current) => {
      if (!current) return current;
      return {
        ...current,
        completedStepIds: [],
      };
    });
  };

  const handleClearJourney = () => {
    generateAbortRef.current?.abort();
    followUpAbortRef.current?.abort();
    setIsGenerating(false);
    setIsAnsweringFollowUp(false);
    setUnsupportedMessage(null);
    setApiError(null);
    setFollowUpInput("");
    writePersistedJourney(null);
  };

  const handleAskFollowUp = async (rawQuestion: string) => {
    const currentSnapshot = readPersistedJourney();
    if (!currentSnapshot || isAnsweringFollowUp) return;

    const trimmed = clampInput(
      rawQuestion.trim(),
      SAATHI_LIMITS.maxMessageLength
    );
    if (!trimmed) return;
    if (checkSaathiPromptSafety(trimmed, language).blocked) return;

    followUpAbortRef.current?.abort();
    const controller = new AbortController();
    followUpAbortRef.current = controller;

    setApiError(null);
    setIsAnsweringFollowUp(true);
    setFollowUpInput("");

    const userTurn: FollowUpBubble = {
      id: createUniqueMessageId("user"),
      role: "user",
      content: trimmed,
    };

    const historyPayload: SaathiChatTurn[] = currentSnapshot.followUps
      .slice(-SAATHI_LIMITS.maxHistoryTurns)
      .map((item) => ({
        role: item.role,
        content: item.content,
        docSlug: currentSnapshot.journey.schemeSlug
          ? undefined
          : currentSnapshot.journey.docSlug,
        updateId: currentSnapshot.journey.updateId,
        schemeSlugs: currentSnapshot.journey.schemeSlug
          ? [currentSnapshot.journey.schemeSlug]
          : undefined,
      }));

    // Immediately show the user's question while preserving any concurrent step progress
    updatePersistedJourney((latest) => {
      if (!latest) return latest;
      return {
        ...latest,
        followUps: [...latest.followUps, userTurn],
      };
    });

    try {
      const res = await fetch("/api/saathi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          language,
          history: historyPayload,
          contextDocSlug: currentSnapshot.journey.schemeSlug
            ? undefined
            : currentSnapshot.journey.docSlug,
          contextSchemeSlug: currentSnapshot.journey.schemeSlug,
          includeJourney: false,
          activeJourneyContext: {
            docSlug: currentSnapshot.journey.docSlug,
            schemeSlug: currentSnapshot.journey.schemeSlug,
            updateId: currentSnapshot.journey.updateId,
            objective: currentSnapshot.journey.objective,
          },
        }),
      });

      const data = (await res.json()) as
        | SaathiChatResponse
        | { error?: string };

      if (controller.signal.aborted) return;

      if (!res.ok || !("answer" in data)) {
        setApiError(
          ("error" in data && data.error) ||
            L(
              "Could not answer follow-up question. Please try again.",
              "తదుపరి ప్రశ్నకు సమాధానం పొందడంలో సమస్య వచ్చింది.",
              "अनुवर्ती प्रश्न का उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।"
            )
        );
        return;
      }

      const assistantTurn: FollowUpBubble = {
        id: createUniqueMessageId("assistant"),
        role: "assistant",
        content: data.answer,
        sources: data.sources,
        verificationNote: data.verificationNote,
      };

      // Atomic merge against latest storage prevents losing checkbox ticks toggled while waiting
      updatePersistedJourney((latest) => {
        if (!latest || latest.journey.journeyId !== currentSnapshot.journey.journeyId) {
          return latest;
        }
        return {
          ...latest,
          followUps: [...latest.followUps, assistantTurn],
        };
      });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setApiError(
        L(
          "Network error reaching Saathi AI.",
          "నెట్‌వర్క్ లోపం ఏర్పడింది.",
          "Saathi AI तक पहुंचने में नेटवर्क त्रुटि हुई।"
        )
      );
    } finally {
      if (followUpAbortRef.current === controller) {
        setIsAnsweringFollowUp(false);
      }
    }
  };

  const totalSteps = activeJourney?.steps.length ?? 0;
  const completedCount = activeJourney
    ? activeJourney.steps.filter((s) => completedStepIds.includes(s.id)).length
    : 0;
  const progressPct =
    totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header & Objective Input Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white shadow-sm">
                <Compass className="h-6 w-6 text-[#FF9933]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                    {L(
                      "Smart Citizen Journey Engine",
                      "స్మార్ట్ పౌర ప్రయాణ ఇంజిన్ (Citizen Journey)",
                      "स्मार्ट नागरिक यात्रा इंजन (Citizen Journey)"
                    )}
                  </h1>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                      runtimeMode === "live-ai"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : "border-amber-300 bg-amber-50 text-amber-950"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {runtimeMode === "live-ai"
                      ? L("Live AI + Verified KB", "లైవ్ AI + ధృవీకరించిన డేటా", "लाइव AI + सत्यापित KB")
                      : L("Demo Mode · Verified KB", "డెమో మోడ్ · ధృవీకరించిన సమాచారం", "डेमो मोड · सत्यापित ज्ञान आधार")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                  {L(
                    "Describe your citizen-service goal in plain language to generate a trackable 7-step official guidance journey powered by Saathi AI.",
                    "మీ అవసరాన్ని సహజ భాషలో వివరించండి — Saathi AI మీ కోసం దశలవారీ 7-అడుగుల మార్గదర్శి ప్రయాణాన్ని రూపొందిస్తుంది.",
                    "Saathi AI द्वारा संचालित ट्रैक करने योग्य 7-चरणीय आधिकारिक मार्गदर्शन यात्रा बनाने के लिए सरल भाषा में अपनी नागरिक-सेवा आवश्यकता बताएं।"
                  )}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {L("Powered by:", "ఇంజిన్:", "संचालित:")} {providerName}
                </p>
              </div>
            </div>

            <LanguageSelector compact />
          </div>

          {/* Objective Composer Form */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void generateJourney(objectiveInput);
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="journey-objective-input" className="sr-only">
                {L(
                  "Describe your government service objective",
                  "మీ ప్రభుత్వ సేవ అవసరాన్ని వివరించండి",
                  "अपनी सरकारी सेवा आवश्यकता का वर्णन करें"
                )}
              </label>
              <input
                id="journey-objective-input"
                type="text"
                maxLength={SAATHI_LIMITS.maxMessageLength}
                value={objectiveInput}
                onChange={(e) =>
                  setObjectiveInput(
                    clampInput(e.target.value, SAATHI_LIMITS.maxMessageLength)
                  )
                }
                placeholder={L(
                  "Describe your need (e.g., I lost my PAN card / I want to update my Aadhaar address)",
                  "ఉదా: నా పాన్ కార్డ్ పోయింది లేదా నా ఆధార్ చిరునామా అప్‌డేట్ చేయాలి",
                  "अपनी आवश्यकता लिखें (उदा: मेरा पैन कार्ड खो गया है / मुझे आधार पता अपडेट करना है)"
                )}
                className="min-h-[46px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:border-[#0B1F3A] focus:outline-none focus:ring-4 focus:ring-[#0B1F3A]/10"
              />
              <button
                type="submit"
                disabled={
                  isGenerating ||
                  !objectiveInput.trim() ||
                  objectiveSafety.blocked
                }
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] disabled:cursor-not-allowed disabled:opacity-50 transition cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
                <span>
                  {isGenerating
                    ? L("Generating...", "రూపొందిస్తోంది...", "तैयार हो रहा है...")
                    : L("Generate Journey", "ప్రయాణం ప్రారంభించండి", "यात्रा शुरू करें")}
                </span>
              </button>
            </form>

            {objectiveSafety.blocked && objectiveSafety.warningMessage && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-900"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{objectiveSafety.warningMessage}</span>
              </div>
            )}

            {/* Quick Example Goals */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600">
                {L("Try a citizen goal:", "ఉదాహరణ లక్ష్యాలు:", "उदाहरण लक्ष्य चुनें:")}
              </span>
              {SAMPLE_OBJECTIVES[language].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => void generateJourney(sample)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Safety Pledge Bar */}
          <div className="mt-4 flex items-start gap-2 text-xs text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
            <span>
              {L(
                "Independent guidance only — applications must be submitted directly on official .gov.in portals. Step progress optionally persists in local browser storage without personal IDs or credentials.",
                "స్వతంత్ర మార్గదర్శి మాత్రమే — దరఖాస్తులు నేరుగా ప్రభుత్వ పోర్టల్స్‌లో సమర్పించాలి. చెక్‌బాక్స్ ప్రోగ్రెస్ మీ బ్రౌజర్‌లో (వ్యక్తిగత IDలు లేకుండా) మాత్రమే సేవ్ అవుతుంది.",
                "केवल स्वतंत्र मार्गदर्शन — आवेदन सीधे आधिकारिक .gov.in पोर्टलों पर जमा किए जाने चाहिए। चरण प्रगति बिना किसी व्यक्तिगत ID या क्रेडेंशियल के स्थानीय ब्राउज़र में सहेजी जाती है।"
              )}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        {apiError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-900" aria-hidden="true" />
            <span>{apiError}</span>
          </div>
        )}

        {/* Unsupported Service / Unknown Goal Handling */}
        {unsupportedMessage && !activeJourney && (
          <section
            aria-label={L("Unsupported service notice", "పరిధి వెలుపలి సేవ", "असमर्थित सेवा सूचना")}
            className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm space-y-4"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#9A3412]" aria-hidden="true" />
              <div className="space-y-2">
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {L(
                    "Service Outside Verified Catalog",
                    "ధృవీకరించిన జాబితాలో సరిపోలిన సేవ కనుగొనబడలేదు",
                    "सत्यापित सूची से बाहर की सेवा"
                  )}
                </h2>
                <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {unsupportedMessage}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/documents"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133158]"
              >
                <span>{L("Browse All 18 Documents", "అన్ని 18 పత్రాలు చూడండి", "सभी 18 दस्तावेज़ देखें")}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://services.india.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A]"
              >
                <span>National Government Services Portal</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        )}

        {/* Active Interactive 7-Step Journey */}
        {activeJourney ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <JourneyOverviewCard
                journey={activeJourney}
                completedCount={completedCount}
                totalSteps={totalSteps}
                progressPct={progressPct}
                language={language}
                onRestart={handleRestartProgress}
                onClear={handleClearJourney}
              />

              <ol className="space-y-4">
                {activeJourney.steps.map((step) => (
                  <JourneyStepCard
                    key={step.id}
                    step={step}
                    isDone={completedStepIds.includes(step.id)}
                    language={language}
                    onToggle={handleToggleStep}
                  />
                ))}
              </ol>
            </div>

            <JourneyFollowUpSidebar
              activeJourney={activeJourney}
              followUps={followUps}
              followUpInput={followUpInput}
              onFollowUpInputChange={setFollowUpInput}
              followUpSafety={followUpSafety}
              isAnsweringFollowUp={isAnsweringFollowUp}
              onAskFollowUp={handleAskFollowUp}
              language={language}
            />
          </div>
        ) : (
          !unsupportedMessage && (
            <section
              aria-label={L("How Citizen Journey works", "ప్రయాణం ఎలా పనిచేస్తుంది", "नागरिक यात्रा कैसे काम करती है")}
              className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"
            >
              <Compass className="mx-auto h-10 w-10 text-[#0B1F3A]" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-extrabold text-[#0B1F3A]">
                {L(
                  "Start Your Guided 7-Step Citizen Journey",
                  "మీ వ్యక్తిగత ప్రయాణాన్ని ప్రారంభించడానికి పైన మీ లక్ష్యాన్ని నమోదు చేయండి",
                  "अपनी निर्देशित 7-चरणीय नागरिक यात्रा शुरू करें"
                )}
              </h2>
              <p className="mx-auto mt-1.5 max-w-xl text-sm text-slate-600">
                {L(
                  "Pick one of the sample citizen goals above or describe your requirement in plain words to receive step-by-step guidance with progress tracking.",
                  "పైన ఉన్న ఉదాహరణ బటన్లలో ఒకదాన్ని ఎంచుకోండి లేదా మీకు ఏ ప్రభుత్వ పత్రం కావాలో వ్రాయండి.",
                  "प्रगति ट्रैकिंग के साथ चरण-दर-चरण मार्गदर्शन प्राप्त करने के लिए ऊपर दिए गए उदाहरण लक्ष्यों में से चुनें या सरल शब्दों में अपनी आवश्यकता लिखें।"
                )}
              </p>
            </section>
          )
        )}
      </div>
    </div>
  );
}
