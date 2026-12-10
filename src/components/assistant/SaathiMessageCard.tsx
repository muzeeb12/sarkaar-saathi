"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  ClipboardCheck,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { createLocalizer } from "@/lib/i18n";
import { Language } from "@/types/portal";
import {
  SaathiAiMode,
  SaathiSourceCitation,
  SaathiSuggestedAction,
  SaathiVerificationStatus,
} from "@/types/saathiAi";

export interface ChatMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  language: Language;
  mode?: SaathiAiMode;
  providerName?: string;
  verificationStatus?: SaathiVerificationStatus;
  verificationNote?: string;
  identifiedDocSlug?: string;
  identifiedUpdateId?: string;
  identifiedSchemeSlugs?: string[];
  sources?: SaathiSourceCitation[];
  suggestedActions?: SaathiSuggestedAction[];
  providerNotice?: string;
}

function verificationBadgeStyle(status?: SaathiVerificationStatus) {
  switch (status) {
    case "verified":
      return "border-emerald-300 bg-emerald-50 text-emerald-900";
    case "mixed":
    case "requires-confirmation":
      return "border-amber-300 bg-amber-50 text-amber-950";
    case "safety-refusal":
      return "border-red-300 bg-red-50 text-red-900";
    default:
      return "border-slate-300 bg-slate-100 text-slate-800";
  }
}

export function SaathiMessageCard({
  msg,
  language,
  copiedId,
  onCopy,
}: {
  msg: ChatMessageItem;
  language: Language;
  copiedId: string | null;
  onCopy: (id: string, content: string) => void;
}) {
  const L = createLocalizer(language);

  return (
    <article
      aria-label="Saathi AI response"
      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4"
    >
      {/* Response Meta Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F3A]">
            <Bot className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
            Saathi AI
          </span>
          {msg.verificationStatus && (
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${verificationBadgeStyle(
                msg.verificationStatus
              )}`}
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              {msg.verificationStatus === "verified"
                ? L("Verified Official Rule", "ధృవీకరించబడింది", "सत्यापित आधिकारिक नियम")
                : msg.verificationStatus === "mixed"
                  ? L(
                      "Verified Rule + State Estimate",
                      "పాక్షిక అంచనా · పోర్టల్ తనిఖీ",
                      "आंशिक अनुमान · पोर्टल जांचें"
                    )
                  : msg.verificationStatus === "unsupported"
                    ? L("Outside Verified Catalog", "పరిధి వెలుపల", "सत्यापित सूची से बाहर")
                    : L("Safety Notice", "భద్రతా నిరాకరణ", "सुरक्षा सूचना")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onCopy(msg.id, msg.content)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 transition cursor-pointer"
        >
          {copiedId === msg.id ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-800" aria-hidden="true" />
              <span>{L("Copied", "కాపీ అయింది", "कॉपी हो गया")}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{L("Copy Answer", "సమాధానం కాపీ", "उत्तर कॉपी करें")}</span>
            </>
          )}
        </button>
      </div>

      {/* Provider Fallback Notice if triggered */}
      {msg.providerNotice && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950">
          {msg.providerNotice}
        </div>
      )}

      {/* Main Body */}
      <div className="text-slate-800">
        <FormattedText text={msg.content} />
      </div>

      {/* Verification Transparency Note */}
      {msg.verificationNote && (
        <p className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
          {msg.verificationNote}
        </p>
      )}

      {/* Quick Navigation Actions */}
      {msg.suggestedActions && msg.suggestedActions.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {msg.identifiedDocSlug && (
            <Link
              href={`/journey?doc=${msg.identifiedDocSlug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#133158] transition"
            >
              <Compass className="h-3.5 w-3.5 text-[#FF9933]" aria-hidden="true" />
              <span>
                {L(
                  "Start 7-Step Journey",
                  "7-అడుగుల ప్రయాణ గైడ్ ప్రారంభించండి",
                  "7-चरणीय यात्रा शुरू करें"
                )}
              </span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
          {msg.suggestedActions.map((act) => {
            const actLabel = L(act.label, act.labelTe, act.labelHi);
            return act.external ? (
              <a
                key={act.href + act.label}
                href={act.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#138808] px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 transition"
              >
                <span>{actLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                key={act.href + act.label}
                href={act.href}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50 transition"
              >
                {act.kind === "checklist" ? (
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
                ) : act.kind === "update" ? (
                  <RefreshCw className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                ) : (
                  <FileText className="h-3.5 w-3.5 text-[#0B1F3A]" aria-hidden="true" />
                )}
                <span>{actLabel}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      )}

      {/* Authoritative Source Citations */}
      {msg.sources && msg.sources.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
            {L("Official Sources & References", "అధికారిక ఆధారాలు", "आधिकारिक स्रोत एवं संदर्भ")}
          </p>
          <ul className="space-y-2 text-xs">
            {msg.sources.map((src) => (
              <li
                key={src.url + src.title}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0"
              >
                <div>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
                  >
                    {src.title}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <p className="text-slate-600">{src.department}</p>
                </div>
                <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                  {src.lastVerified
                    ? `${L("Checked:", "తనిఖీ తేదీ:", "जांच तिथि:")} ${src.lastVerified}`
                    : L(
                        "Verification date unconfirmed",
                        "తేదీ ధృవీకరించబడలేదు",
                        "सत्यापन तिथि अपुष्ट"
                      )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
