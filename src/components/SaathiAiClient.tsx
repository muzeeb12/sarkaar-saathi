"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bot,
  FileText,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  ChatMessageItem,
  SaathiMessageCard,
} from "@/components/assistant/SaathiMessageCard";
import { createUniqueMessageId } from "@/components/journey/journeyStorage";
import { LanguageSelector } from "@/components/LanguageSelector";
import { usePortal } from "@/context/PortalContext";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { clampInput } from "@/lib/inputSafety";
import { createLocalizer } from "@/lib/i18n";
import { checkSaathiPromptSafety, SAATHI_LIMITS } from "@/lib/saathiSafety";
import { useLocationSearch } from "@/lib/useLocationSearch";
import { Language } from "@/types/portal";
import {
  SaathiAiMode,
  SaathiChatResponse,
  SaathiChatTurn,
} from "@/types/saathiAi";

const SUGGESTED_QUESTIONS: Record<Language, string[]> = {
  en: [
    "Can I change my address in Aadhaar?",
    "Can I change my Aadhaar photograph?",
    "What scholarships are available for students?",
    "Which schemes may be relevant to farmers in Andhra Pradesh?",
    "Are there housing assistance schemes?",
    "I lost my PAN card. What should I do?",
    "Am I eligible for an income certificate?",
  ],
  te: [
    "ఆధార్‌లో చిరునామా మార్చుకోవచ్చా?",
    "ఆధార్‌లో ఫోటో మార్పు విధానం ఏమిటి?",
    "విద్యార్థులకు ఏ స్కాలర్‌షిప్‌లు అందుబాటులో ఉన్నాయి?",
    "ఆంధ్రప్రదేశ్ రైతులకు ఏ పథకాలు వర్తిస్తాయి?",
    "గృహ నిర్మాణ సహాయ పథకాలు ఉన్నాయా?",
    "నా పాన్ కార్డ్ పోయింది. నేను ఏమి చేయాలి?",
    "ఆదాయ ధృవీకరణ పత్రానికి నేను అర్హుడినా?",
  ],
  hi: [
    "क्या मैं आधार में अपना पता बदल सकता हूँ?",
    "क्या मैं आधार में अपनी फोटो बदल सकता हूँ?",
    "छात्रों के लिए कौन सी छात्रवृत्ति योजनाएं उपलब्ध हैं?",
    "आंध्र प्रदेश के किसानों के लिए कौन सी योजनाएं प्रासंगिक हो सकती हैं?",
    "क्या कोई आवास सहायता योजनाएं हैं?",
    "मेरा पैन कार्ड खो गया है। मुझे क्या करना चाहिए?",
    "क्या मैं आय प्रमाणपत्र के लिए पात्र हूँ?",
  ],
};

export function SaathiAiClient({
  initialRuntimeMode,
  initialProviderName,
}: {
  initialRuntimeMode: SaathiAiMode;
  initialProviderName: string;
}) {
  const { language } = usePortal();
  const L = createLocalizer(language);

  const locationSearch = useLocationSearch();
  const { docContextSlug, schemeContextSlug } = useMemo(() => {
    const urlParams = new URLSearchParams(locationSearch);
    return {
      docContextSlug: urlParams.get("doc") ?? undefined,
      schemeContextSlug: urlParams.get("scheme") ?? undefined,
    };
  }, [locationSearch]);

  const docSummary = docContextSlug
    ? DOCUMENT_SUMMARIES.find((d) => d.slug === docContextSlug)
    : undefined;

  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [runtimeMode, setRuntimeMode] = useState<SaathiAiMode>(initialRuntimeMode);
  const [providerName, setProviderName] = useState<string>(initialProviderName);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const requestAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      requestAbortRef.current?.abort();
    };
  }, []);

  const safetyCheck = checkSaathiPromptSafety(input, language);

  useEffect(() => {
    if (
      messages.length > 0 &&
      typeof chatEndRef.current?.scrollIntoView === "function"
    ) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, isLoading]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = clampInput(rawQuestion.trim(), SAATHI_LIMITS.maxMessageLength);
    if (!trimmed || isLoading) return;

    const clientSafety = checkSaathiPromptSafety(trimmed, language);
    if (clientSafety.blocked) {
      return;
    }

    requestAbortRef.current?.abort();
    const controller = new AbortController();
    requestAbortRef.current = controller;

    setApiError(null);
    const userMessage: ChatMessageItem = {
      id: createUniqueMessageId("user"),
      role: "user",
      content: trimmed,
      language,
    };

    const historyTurns: SaathiChatTurn[] = messages
      .slice(-SAATHI_LIMITS.maxHistoryTurns)
      .map((m) => ({
        role: m.role,
        content: m.content,
        docSlug: m.identifiedDocSlug,
        updateId: m.identifiedUpdateId,
        schemeSlugs: m.identifiedSchemeSlugs,
      }));

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/saathi-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          language,
          history: historyTurns,
          contextDocSlug: docSummary?.slug,
          contextSchemeSlug: schemeContextSlug,
        }),
      });

      const payload = (await response.json()) as
        | SaathiChatResponse
        | { error?: string };

      if (controller.signal.aborted) return;

      if (!response.ok || !("answer" in payload)) {
        const errMsg =
          ("error" in payload && payload.error) ||
          L(
            "Unable to get a response right now. Please try again.",
            "సమాధానం పొందడంలో సమస్య వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
            "अभी उत्तर प्राप्त करने में समस्या हुई। कृपया पुनः प्रयास करें।"
          );
        setApiError(errMsg);
        return;
      }

      setRuntimeMode(payload.mode);
      setProviderName(payload.providerName);

      const assistantMsg: ChatMessageItem = {
        id: createUniqueMessageId("assistant"),
        role: "assistant",
        content: payload.answer,
        language: payload.language,
        mode: payload.mode,
        providerName: payload.providerName,
        verificationStatus: payload.verificationStatus,
        verificationNote: payload.verificationNote,
        identifiedDocSlug: payload.identifiedDocSlug,
        identifiedUpdateId: payload.identifiedUpdateId,
        identifiedSchemeSlugs: payload.identifiedSchemeSlugs,
        sources: payload.sources,
        suggestedActions: payload.suggestedActions,
        providerNotice: payload.providerNotice,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setApiError(
        L(
          "Network error reaching Saathi AI. Please check your connection and try again.",
          "నెట్‌వర్క్ లోపం ఏర్పడింది. దయచేసి మీ కనెక్షన్ తనిఖీ చేసి మళ్ళీ ప్రయత్నించండి.",
          "Saathi AI तक पहुंचने में नेटवर्क त्रुटि हुई। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।"
        )
      );
    } finally {
      if (requestAbortRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleClearChat = () => {
    requestAbortRef.current?.abort();
    setIsLoading(false);
    setMessages([]);
    setApiError(null);
    setInput("");
    inputRef.current?.focus();
  };

  const handleCopyAnswer = (id: string, text: string) => {
    void (async () => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 2000);
      } catch {
        // Clipboard API unavailable in restricted browsers
      }
    })();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white shadow-sm">
                <Bot className="h-6 w-6 text-[#FF9933]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                    Saathi AI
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
                      ? L("Live AI Active", "లైవ్ AI మోడ్", "लाइव AI सक्रिय")
                      : L(
                          "Demo Mode · Verified KB",
                          "డెమో మోడ్ (ధృవీకరించిన సమాచారం)",
                          "डेमो मोड · सत्यापित ज्ञान आधार"
                        )}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                  {L(
                    "Independent AI Citizen Assistant grounded in Sarkaar Saathi's verified government document & update guides.",
                    "భారత ప్రభుత్వ పత్రాలు, అర్హత, ఫీజులు మరియు అప్‌డేట్ విధానాల కోసం స్వతంత్ర AI పౌర మార్గదర్శి.",
                    "Sarkaar Saathi के सत्यापित सरकारी दस्तावेज़ और अपडेट गाइड पर आधारित स्वतंत्र AI नागरिक सहायक।"
                  )}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {L("Engine:", "ఇంజిన్:", "इंजन:")} {providerName}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LanguageSelector compact />

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-900 transition cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>{L("Clear Chat", "చాట్ క్లియర్ చేయండి", "चैट साफ़ करें")}</span>
                </button>
              )}
            </div>
          </div>

          {/* Safety & Context Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
              <span>
                {L(
                  "Independent guidance only — Saathi AI cannot submit forms or issue certificates. Never share Aadhaar, PAN, OTPs, or passwords.",
                  "స్వతంత్ర మార్గదర్శకం మాత్రమే. ఆధార్ నంబర్లు, పాన్ నంబర్లు, OTPలు లేదా పాస్‌వర్డ్‌లు షేర్ చేయవద్దు.",
                  "केवल स्वतंत्र मार्गदर्शन — Saathi AI फॉर्म जमा नहीं कर सकता या प्रमाणपत्र जारी नहीं कर सकता। कभी भी आधार, पैन, OTP या पासवर्ड साझा न करें।"
                )}
              </span>
            </div>
            {docSummary && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-3 py-1 text-[11px] font-bold text-white">
                <FileText className="h-3 w-3 text-[#FF9933]" aria-hidden="true" />
                {L(
                  `Topic Context: ${docSummary.name}`,
                  `సందర్భం: ${docSummary.nameTe}`,
                  `विषय संदर्भ: ${docSummary.nameHi ?? docSummary.name}`
                )}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Main Conversational Workspace */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Messages Log */}
          <div
            role="log"
            aria-label={L(
              "Saathi AI conversation",
              "Saathi AI సంభాషణ చరిత్ర",
              "Saathi AI बातचीत"
            )}
            aria-live="polite"
            aria-busy={isLoading}
            className="max-h-[600px] min-h-[340px] space-y-5 overflow-y-auto p-4 sm:p-6"
          >
            {/* Welcome Card */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                  <Bot className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <h2 className="text-base font-extrabold text-[#0B1F3A]">
                    {L(
                      "Namaste! I am Saathi AI — your independent citizen-services assistant.",
                      "నమస్కారం! నేను సాథీ AI — మీ పౌర సేవల సహాయకుడిని.",
                      "नमस्ते! मैं साथी AI हूँ — आपका स्वतंत्र नागरिक-सेवा सहायक।"
                    )}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {L(
                      "Ask natural-language questions about Indian government certificates, Aadhaar/PAN/Voter ID/DL updates, lost document replacements, eligibility, and official portals. You can also ask follow-up questions in context.",
                      "భారత ప్రభుత్వ పత్రాల దరఖాస్తు విధానాలు, అర్హత, అవసరమైన ఆధారాలు, ఆధార్/పాన్ అప్‌డేట్ పరిమితులు మరియు అధికారిక పోర్టల్స్ గురించి సహజ భాషలో అడగండి. మీరు తదుపరి అనుబంధ ప్రశ్నలను (follow-ups) కూడా అడగవచ్చు.",
                      "भारतीय सरकारी प्रमाणपत्रों, आधार/पैन/वोटर ID/ड्राइविंग लाइसेंस अपडेट, खोए हुए दस्तावेज़ बदलवाने, पात्रता, सरकारी योजनाओं और आधिकारिक पोर्टलों के बारे में अपनी भाषा में प्रश्न पूछें।"
                    )}
                  </p>
                </div>
              </div>

              {/* Suggested Question Chips */}
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                  {L("Try asking:", "ఉదాహరణ ప్రశ్నలు:", "उदाहरण प्रश्न पूछें:")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS[language].map((qText) => (
                    <button
                      key={qText}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendQuestion(qText)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-left text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
                    >
                      {qText}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Session Turns */}
            {messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0B1F3A] px-4 py-3 text-sm font-medium text-white shadow-xs sm:max-w-[75%]">
                      {msg.content}
                    </div>
                  </div>
                );
              }
              return (
                <SaathiMessageCard
                  key={msg.id}
                  msg={msg}
                  language={language}
                  copiedId={copiedId}
                  onCopy={handleCopyAnswer}
                />
              );
            })}

            {/* Loading / Typing Indicator */}
            {isLoading && (
              <div
                role="status"
                aria-label={L(
                  "Saathi AI is preparing your answer",
                  "సాథీ AI ఆలోచిస్తోంది",
                  "Saathi AI आपका उत्तर तैयार कर रहा है"
                )}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-[#0B1F3A]"
              >
                <span
                  className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#FF9933]"
                  aria-hidden="true"
                />
                <span>
                  {L(
                    "Retrieving verified guidance...",
                    "ధృవీకరించబడిన సమాచారంతో సమాధానం సిద్ధం చేస్తోంది...",
                    "सत्यापित जानकारी से उत्तर तैयार किया जा रहा है..."
                  )}
                </span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Composer */}
          <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
            {safetyCheck.blocked && safetyCheck.warningMessage && (
              <div
                role="alert"
                className="mb-3 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-900"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{safetyCheck.warningMessage}</span>
              </div>
            )}

            {apiError && (
              <div
                role="alert"
                className="mb-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-950"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-900" aria-hidden="true" />
                <span>{apiError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="saathi-ai-input" className="sr-only">
                {L(
                  "Ask Saathi AI a government services question",
                  "సాథీ AI ని ప్రభుత్వ సేవల గురించి ప్రశ్న అడగండి",
                  "साथी AI से सरकारी सेवाओं के बारे में प्रश्न पूछें"
                )}
              </label>
              <input
                ref={inputRef}
                id="saathi-ai-input"
                type="text"
                maxLength={SAATHI_LIMITS.maxMessageLength}
                value={input}
                onChange={(e) =>
                  setInput(clampInput(e.target.value, SAATHI_LIMITS.maxMessageLength))
                }
                placeholder={L(
                  "Ask a question (e.g., Can I change my address in Aadhaar?)",
                  "ప్రశ్న అడగండి (ఉదా: ఆధార్‌లో చిరునామా మార్చుకోవచ్చా?)",
                  "प्रश्न पूछें (उदा: क्या मैं आधार में पता बदल सकता हूँ?)"
                )}
                className="min-h-[46px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:border-[#0B1F3A] focus:outline-none focus:ring-4 focus:ring-[#0B1F3A]/10"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim() || safetyCheck.blocked}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] disabled:cursor-not-allowed disabled:opacity-50 transition cursor-pointer"
              >
                <span>{L("Ask Saathi AI", "పంపండి", "पूछें")}</span>
                <Send className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
              <span>
                {input.length}/{SAATHI_LIMITS.maxMessageLength}{" "}
                {L("characters", "అక్షరాలు", "अक्षर")}
              </span>
              <span>
                {L(
                  "Active-session conversation context only · Zero personal credentials stored.",
                  "సెషన్ చరిత్ర సర్వర్‌లో శాశ్వతంగా సేవ్ చేయబడదు.",
                  "केवल सक्रिय सत्र संदर्भ · कोई व्यक्तिगत क्रेडेंशियल सहेजा नहीं जाता।"
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
