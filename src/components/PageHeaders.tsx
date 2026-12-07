"use client";

import Link from "next/link";
import { ClipboardCheck, MapPin, ArrowRight, ShieldCheck, Lock, ExternalLink } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function ServicesHubHeader() {
  const { language, t } = usePortal();
  const isTe = language === "te";

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
              {isTe ? "పౌర సేవల కేంద్రం" : "Citizen Services Hub"}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {isTe
                ? "మీ జీవిత దశలు & అవసరాల ప్రకారం సేవలు"
                : "Services Organized Around Your Life & Needs"}
            </h1>
            <p className="mt-2 text-base text-slate-600">
              {isTe
                ? "జీవిత దశల వారీగా ప్రభుత్వ పత్రాలను అన్వేషించండి, 10 సేవా విభాగాలను చూడండి లేదా ప్రత్యేక చెక్‌లిస్ట్ రూపొందించండి."
                : "Explore government documentation by life stage, browse 10 public service domains, or generate a custom readiness checklist."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/checklist"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#133158] transition"
            >
              <ClipboardCheck className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
              <span>{t.nav.checklist}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/offices"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition"
            >
              <MapPin className="h-4 w-4 text-[#138808]" aria-hidden="true" />
              <span>{t.nav.offices}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksHeader() {
  const { language } = usePortal();
  const isTe = language === "te";

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]">
            {isTe ? "వేదిక మార్గదర్శి & విశ్వసనీయత" : "Platform Guide & Trust Standards"}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {isTe
              ? "Sarkaar Saathi ప్రభుత్వ పత్రాలను ఎలా సులభతరం చేస్తుంది"
              : "How Sarkaar Saathi Simplifies Government Documentation"}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            {isTe
              ? "మీసేవ లేదా ప్రభుత్వ కార్యాలయానికి వెళ్ళే ముందు గందరగోళం లేకుండా అవసరమైన అన్ని ఆధారాలను సిద్ధం చేసుకోవడానికి మరియు అధికారిక పోర్టల్‌లకు నేరుగా వెళ్ళడానికి Sarkaar Saathi సహాయపడుతుంది."
              : "Instead of navigating fragmented circulars before visiting a MeeSeva or government office, Sarkaar Saathi helps you prepare every proof in advance and routes you directly to official portals."}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <ShieldCheck className="h-6 w-6 text-[#138808]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {isTe ? "స్వతంత్ర సమాచార ప్రోటోటైప్" : "Independent Informational Prototype"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {isTe
                ? "భారత ప్రభుత్వం లేదా రాష్ట్ర ప్రభుత్వాలతో అనుబంధం లేదు. నమూనా అంచనాలు స్పష్టంగా గుర్తించబడ్డాయి."
                : "Not affiliated with the Government of India or any State Government. Demonstration estimates are clearly labeled."}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <Lock className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {isTe ? "సున్నితమైన డేటా సేకరణ లేదు" : "Zero Sensitive Data Collection"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {isTe
                ? "మేము ఎప్పుడూ ఆధార్ సంఖ్యలు, పాన్ సంఖ్యలు, OTPలు లేదా బ్యాంక్ వివరాలను అడగము."
                : "We never ask for Aadhaar numbers, PAN numbers, OTPs, or financial credentials."}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <ExternalLink className="h-6 w-6 text-[#B45309]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {isTe ? "అధికారిక పోర్టల్‌లకు నేరుగా లింక్‌లు" : "Direct Official Portal Handoff"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {isTe
                ? "ప్రతి దరఖాస్తు లింక్ ధృవీకరించబడిన కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పోర్టల్‌లకు మాత్రమే తీసుకెళ్తుంది."
                : "Every application link points directly to verified official central and state portals."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
