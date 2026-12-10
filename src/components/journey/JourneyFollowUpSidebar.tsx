"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Bot,
  ExternalLink,
  MessageSquare,
  Send,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { createLocalizer } from "@/lib/i18n";
import { clampInput } from "@/lib/inputSafety";
import { SAATHI_LIMITS, SaathiSensitiveResult } from "@/lib/saathiSafety";
import { Language } from "@/types/portal";
import { CitizenJourney } from "@/types/saathiAi";
import { FollowUpBubble } from "./journeyStorage";

const FOLLOWUP_SUGGESTIONS: Record<Language, string[]> = {
  en: [
    "Can I do it online?",
    "What documents are required?",
    "What are the official fees and timeline?",
    "How do I check application status?",
  ],
  te: [
    "దీనిని ఆన్‌లైన్‌లో చేయవచ్చా?",
    "ఏ పత్రాలు అవసరం?",
    "రుసుము మరియు సమయం ఎంత?",
    "దరఖాస్తు స్థితి ఎలా తనిఖీ చేయాలి?",
  ],
  hi: [
    "क्या मैं इसे ऑनलाइन कर सकता हूँ?",
    "कौन से दस्तावेज़ आवश्यक हैं?",
    "आधिकारिक शुल्क और समय क्या है?",
    "मैं आवेदन की स्थिति कैसे जांचूं?",
  ],
};

interface JourneyFollowUpSidebarProps {
  activeJourney: CitizenJourney;
  followUps: FollowUpBubble[];
  followUpInput: string;
  onFollowUpInputChange: (val: string) => void;
  followUpSafety: SaathiSensitiveResult;
  isAnsweringFollowUp: boolean;
  onAskFollowUp: (q: string) => Promise<void>;
  language: Language;
}

export function JourneyFollowUpSidebar({
  activeJourney,
  followUps,
  followUpInput,
  onFollowUpInputChange,
  followUpSafety,
  isAnsweringFollowUp,
  onAskFollowUp,
  language,
}: JourneyFollowUpSidebarProps) {
  const L = createLocalizer(language);

  return (
    <aside className="lg:col-span-4 space-y-5">
      <section
        aria-labelledby="journey-followup-heading"
        className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
            <Bot className="h-5 w-5 text-[#FF9933]" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="journey-followup-heading"
              className="text-sm font-extrabold text-[#0B1F3A]"
            >
              {L(
                "Ask Follow-Up About This Journey",
                "ఈ ప్రయాణంపై తదుపరి ప్రశ్నలు",
                "इस यात्रा के बारे में प्रश्न पूछें"
              )}
            </h2>
            <p className="text-xs text-slate-600">
              {L(
                `Active Context: ${activeJourney.docName}`,
                `ప్రస్తుత సేవ: ${activeJourney.docNameTe}`,
                `सक्रिय सेवा: ${activeJourney.docNameHi ?? activeJourney.docName}`
              )}
            </p>
          </div>
        </div>

        {/* Follow-up Thread */}
        <div
          role="log"
          aria-label={L(
            "Journey follow-up conversation",
            "ప్రయాణ అనుబంధ సంభాషణ",
            "यात्रा अनुवर्ती बातचीत"
          )}
          aria-live="polite"
          aria-busy={isAnsweringFollowUp}
          className="max-h-[360px] space-y-3 overflow-y-auto pr-1"
        >
          {followUps.map((item) => (
            <div
              key={item.id}
              className={
                item.role === "user"
                  ? "ml-6 rounded-xl bg-[#0B1F3A] px-3.5 py-2.5 text-xs font-medium text-white"
                  : "rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-800 space-y-2"
              }
            >
              {item.role === "user" ? (
                <p className="whitespace-pre-line leading-relaxed">{item.content}</p>
              ) : (
                <FormattedText
                  text={item.content}
                  className="space-y-1 text-xs leading-relaxed"
                />
              )}
              {item.sources && item.sources.length > 0 && (
                <div className="border-t border-slate-200 pt-2">
                  {item.sources.slice(0, 2).map((src) => (
                    <a
                      key={src.url + src.title}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412] mr-3"
                    >
                      {src.title}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Follow-Up Chips */}
        <div className="flex flex-wrap gap-1.5">
          {FOLLOWUP_SUGGESTIONS[language].map((qText) => (
            <button
              key={qText}
              type="button"
              disabled={isAnsweringFollowUp}
              onClick={() => void onAskFollowUp(qText)}
              className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-2.5 py-1 text-left text-[11px] font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] disabled:opacity-50 cursor-pointer"
            >
              {qText}
            </button>
          ))}
        </div>

        {followUpSafety.blocked && followUpSafety.warningMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-900"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            <span>{followUpSafety.warningMessage}</span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void onAskFollowUp(followUpInput);
          }}
          className="flex gap-2"
        >
          <label htmlFor="journey-followup-input" className="sr-only">
            {L(
              "Ask a follow-up question about your active journey",
              "ఈ ప్రయాణం గురించి తదుపరి ప్రశ్న అడగండి",
              "अपनी सक्रिय यात्रा के बारे में अनुवर्ती प्रश्न पूछें"
            )}
          </label>
          <input
            id="journey-followup-input"
            type="text"
            maxLength={SAATHI_LIMITS.maxMessageLength}
            value={followUpInput}
            onChange={(e) =>
              onFollowUpInputChange(
                clampInput(e.target.value, SAATHI_LIMITS.maxMessageLength)
              )
            }
            placeholder={L(
              "Ask follow-up (e.g., Can I do it online?)",
              "తదుపరి ప్రశ్న అడగండి...",
              "अनुवर्ती प्रश्न पूछें (उदा: क्या यह ऑनलाइन हो सकता है?)"
            )}
            className="min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1F3A] placeholder:text-slate-500 focus:border-[#0B1F3A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={
              isAnsweringFollowUp ||
              !followUpInput.trim() ||
              followUpSafety.blocked
            }
            aria-label={L("Send follow-up question", "ప్రశ్న పంపండి", "प्रश्न भेजें")}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#0B1F3A] px-3.5 text-white hover:bg-[#133158] disabled:opacity-50 cursor-pointer"
          >
            <Send className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
          </button>
        </form>

        <Link
          href={
            activeJourney.schemeSlug
              ? `/assistant?scheme=${activeJourney.schemeSlug}`
              : `/assistant?doc=${activeJourney.docSlug}`
          }
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0B1F3A] hover:border-[#0B1F3A]"
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {L(
              "Open Full Saathi AI Chat",
              "పూర్తి Saathi AI చాట్‌లో తెరవండి",
              "पूर्ण Saathi AI चैट खोलें"
            )}
          </span>
        </Link>
      </section>
    </aside>
  );
}
