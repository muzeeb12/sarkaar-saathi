"use client";

import Link from "next/link";
import { ClipboardCheck, MapPin, ArrowRight, ShieldCheck, Lock, ExternalLink } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";

export function ServicesHubHeader() {
  const { language, t } = usePortal();

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
              {pickLocalized(language, "Citizen Services Hub", "పౌర సేవల కేంద్రం", "नागरिक सेवा केंद्र")}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {pickLocalized(
                language,
                "Services Organized Around Your Life & Needs",
                "మీ జీవిత దశలు & అవసరాల ప్రకారం సేవలు",
                "आपके जीवन चरणों और आवश्यकताओं के अनुसार व्यवस्थित सेवाएं"
              )}
            </h1>
            <p className="mt-2 text-base text-slate-600">
              {pickLocalized(
                language,
                "Explore government documentation by life stage, browse 10 public service domains, or generate a custom readiness checklist.",
                "జీవిత దశల వారీగా ప్రభుత్వ పత్రాలను అన్వేషించండి, 10 సేవా విభాగాలను చూడండి లేదా ప్రత్యేక చెక్‌లిస్ట్ రూపొందించండి.",
                "जीवन चरण के अनुसार सरकारी दस्तावेज़ देखें, 10 सार्वजनिक सेवा श्रेणियां ब्राउज़ करें या अपनी तैयारी चेकलिस्ट बनाएं।"
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/readiness"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#f58a1f] transition"
            >
              <span>{t.nav.readiness}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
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

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]">
            {pickLocalized(
              language,
              "Platform Guide & Trust Standards",
              "వేదిక మార్గదర్శి & విశ్వసనీయత",
              "प्लेटफ़ॉर्म गाइड एवं विश्वसनीयता मानक"
            )}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {pickLocalized(
              language,
              "How Sarkaar Saathi Simplifies Government Documentation",
              "Sarkaar Saathi ప్రభుత్వ పత్రాలను ఎలా సులభతరం చేస్తుంది",
              "Sarkaar Saathi सरकारी दस्तावेज़ प्रक्रियाओं को कैसे सरल बनाता है"
            )}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            {pickLocalized(
              language,
              "Instead of navigating fragmented circulars before visiting a MeeSeva or government office, Sarkaar Saathi helps you prepare every proof in advance and routes you directly to official portals.",
              "మీసేవ లేదా ప్రభుత్వ కార్యాలయానికి వెళ్ళే ముందు గందరగోళం లేకుండా అవసరమైన అన్ని ఆధారాలను సిద్ధం చేసుకోవడానికి మరియు అధికారిక పోర్టల్‌లకు నేరుగా వెళ్ళడానికి Sarkaar Saathi సహాయపడుతుంది.",
              "MeeSeva या सरकारी कार्यालय जाने से पहले अलग-अलग परिपत्र खोजने के बजाय, Sarkaar Saathi आपको सभी प्रमाण पहले से तैयार करने में मदद करता है और सीधे आधिकारिक पोर्टलों तक पहुंचाता है।"
            )}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <ShieldCheck className="h-6 w-6 text-[#138808]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {pickLocalized(
                language,
                "Independent Informational Prototype",
                "స్వతంత్ర సమాచార ప్రోటోటైప్",
                "स्वतंत्र सूचनात्मक प्रोटोटाइप"
              )}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {pickLocalized(
                language,
                "Not affiliated with the Government of India or any State Government. Demonstration estimates are clearly labeled.",
                "భారత ప్రభుత్వం లేదా రాష్ట్ర ప్రభుత్వాలతో అనుబంధం లేదు. నమూనా అంచనాలు స్పష్టంగా గుర్తించబడ్డాయి.",
                "भारत सरकार या किसी राज्य सरकार से संबद्ध नहीं। सांकेतिक अनुमान स्पष्ट रूप से चिह्नित हैं।"
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <Lock className="h-6 w-6 text-[#0B1F3A]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {pickLocalized(
                language,
                "Zero Sensitive Data Collection",
                "సున్నితమైన డేటా సేకరణ లేదు",
                "शून्य संवेदनशील डेटा संग्रह"
              )}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {pickLocalized(
                language,
                "We never ask for Aadhaar numbers, PAN numbers, OTPs, or financial credentials.",
                "మేము ఎప్పుడూ ఆధార్ సంఖ్యలు, పాన్ సంఖ్యలు, OTPలు లేదా బ్యాంక్ వివరాలను అడగము.",
                "हम कभी भी आधार नंबर, पैन नंबर, OTP या वित्तीय क्रेडेंशियल नहीं मांगते।"
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <ExternalLink className="h-6 w-6 text-[#B45309]" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-[#0B1F3A]">
              {pickLocalized(
                language,
                "Direct Official Portal Handoff",
                "అధికారిక పోర్టల్‌లకు నేరుగా లింక్‌లు",
                "सीधे आधिकारिक पोर्टल लिंक"
              )}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {pickLocalized(
                language,
                "Every application link points directly to verified official central and state portals.",
                "ప్రతి దరఖాస్తు లింక్ ధృవీకరించబడిన కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పోర్టల్‌లకు మాత్రమే తీసుకెళ్తుంది.",
                "प्रत्येक आवेदन लिंक केवल सत्यापित आधिकारिक केंद्रीय और राज्य पोर्टलों पर ही ले जाता है।"
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
