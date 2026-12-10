"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  FileQuestion,
  Home,
  RotateCcw,
  Search,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { createLocalizer } from "@/lib/i18n";

export function LocalizedNotFound() {
  const { language } = usePortal();
  const L = createLocalizer(language);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1F3A]/8 text-[#0B1F3A]">
        <FileQuestion className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-6 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
        {L(
          "Page or Document Guide Not Found",
          "పేజీ లేదా పత్రం గైడ్ కనుగొనబడలేదు",
          "पृष्ठ या दस्तावेज़ गाइड नहीं मिला"
        )}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {L(
          "The requested document guide or service page is unavailable in this prototype. Browse our full 18-document directory instead.",
          "మీరు కోరిన పత్రం గైడ్ లేదా పేజీ ఈ ప్రోటోటైప్‌లో అందుబాటులో లేదు. దయచేసి మా 18 పత్రాల డైరెక్టరీని చూడండి.",
          "अनुरोधित दस्तावेज़ गाइड या सेवा पृष्ठ इस प्रोटोटाइप में उपलब्ध नहीं है। कृपया हमारी पूर्ण 18-दस्तावेज़ निर्देशिका देखें।"
        )}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {L("Back to Home", "హోమ్‌కు తిరిగి వెళ్ళండి", "होम पर वापस जाएं")}
        </Link>
        <Link
          href="/documents"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158]"
        >
          <Search className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
          {L("Browse Document Directory", "పత్రాల డైరెక్టరీ చూడండి", "दस्तावेज़ निर्देशिका देखें")}
        </Link>
      </div>
    </div>
  );
}

export function LocalizedError({ onReset }: { onReset: () => void }) {
  const { language } = usePortal();
  const L = createLocalizer(language);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-800 ring-1 ring-amber-200">
        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-[#0B1F3A]">
        {L("Something went wrong", "ఏదో సాంకేతిక లోపం జరిగింది", "कुछ तकनीकी त्रुटि हुई")}
      </h1>
      <p className="mt-2 text-sm text-slate-700">
        {L(
          "An unexpected interface error occurred while rendering this page. No personal information was affected.",
          "ఈ పేజీని లోడ్ చేయడంలో తాత్కాలిక లోపం జరిగింది. ఏ వ్యక్తిగత సమాచారం ప్రభావితం కాలేదు.",
          "इस पृष्ठ को लोड करते समय एक अस्थायी त्रुटि हुई। किसी भी व्यक्तिगत जानकारी पर कोई प्रभाव नहीं पड़ा है।"
        )}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] transition cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {L("Try Again", "మళ్ళీ ప్రయత్నించండి", "पुनः प्रयास करें")}
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          {L("Back to Home", "హోమ్‌కు తిరిగి వెళ్ళండి", "होम पर वापस जाएं")}
        </Link>
      </div>
    </div>
  );
}
