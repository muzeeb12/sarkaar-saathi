"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ExternalLink,
  AlertCircle,
  DatabaseZap,
  ArrowLeft,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function PrivacyClient() {
  const { language, t } = usePortal();
  const isTe = language === "te";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.common.backToHome}
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-8">
        <div className="border-b border-slate-100 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {isTe ? "గోప్యత & పారదర్శకత" : "Privacy & Transparency"}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {isTe
              ? "గోప్యతా విధానం & వేదిక వివరణలు"
              : "Privacy Policy & Platform Disclosures"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            {isTe ? (
              <>
                <strong>Sarkaar Saathi</strong> అనేది AI-ఆధారిత పౌర సేవల మార్గదర్శి వేదిక ప్రోటోటైప్. ఈ ప్రోటోటైప్ మీ బ్రౌజర్‌లో సమాచారాన్ని ఎలా నిర్వహిస్తుందో మరియు ఏమి చేయదో ఇక్కడ స్పష్టంగా వివరించబడింది.
              </>
            ) : (
              <>
                <strong>Sarkaar Saathi</strong> is an AI-powered citizen services guidance platform prototype. This page explains clearly how this prototype handles information in your browser and what it does not do.
              </>
            )}
          </p>
        </div>

        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-800 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold text-[#0B1F3A]">
                {isTe
                  ? "1. స్వతంత్ర మార్గదర్శి వేదిక — ప్రభుత్వ వెబ్‌సైట్ కాదు"
                  : "1. Independent Guidance Platform — Not a Government Website"}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {isTe ? (
                  <>
                    Sarkaar Saathi ఒక స్వతంత్ర ప్రదర్శన ప్రోటోటైప్ మాత్రమే; ఇది{" "}
                    <strong>భారత ప్రభుత్వం లేదా ఏ రాష్ట్ర ప్రభుత్వంతోనూ అనుబంధించబడలేదు</strong>. ఈ సైట్ ద్వారా మీరు అధికారిక ప్రభుత్వ సర్టిఫికెట్లకు దరఖాస్తు చేయలేరు లేదా పొందలేరు.
                  </>
                ) : (
                  <>
                    Sarkaar Saathi is an independent demonstration prototype and is{" "}
                    <strong>
                      not affiliated with, endorsed by, or operated by the Government of India or any State Government
                    </strong>
                    . You cannot apply for, pay for, or download official government certificates through this site.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-[#0B1F3A]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {isTe
                ? "2. మేము సేకరించని వివరాలు vs తాత్కాలిక బ్రౌజర్ మెమరీ"
                : "2. Information We Do Not Collect vs. Temporary In-Memory State"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="text-sm font-bold text-[#0B1F3A]">
                {isTe
                  ? "Sarkaar Saathi సేకరించని సమాచారం"
                  : "What Sarkaar Saathi Does NOT Collect"}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {isTe ? (
                  <>
                    <li>• ఆధార్ సంఖ్యలు, పాన్ సంఖ్యలు, ఓటర్ ID లేదా పాస్‌పోర్ట్ సంఖ్యలు సేకరించబడవు.</li>
                    <li>• పాస్‌వర్డ్‌లు, OTPలు, బ్యాంక్ ఖాతా లేదా చెల్లింపు వివరాలు తీసుకోబడవు.</li>
                    <li>• బ్యాకెండ్ డేటాబేస్ ఖాతాలు, అనలిటిక్స్ లేదా ప్రకటన ట్రాకర్లు లేవు.</li>
                    <li>• నిరంతర బ్రౌజర్ కుకీలు, localStorage లేదా sessionStorage రాయబడవు.</li>
                  </>
                ) : (
                  <>
                    <li>• No Aadhaar numbers, PAN numbers, Voter IDs, or Passport numbers.</li>
                    <li>• No passwords, OTPs, bank account numbers, or payment details.</li>
                    <li>• No backend database accounts, analytics SDKs, or advertising trackers.</li>
                    <li>
                      • No persistent browser cookies,{" "}
                      <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs">localStorage</code>, or{" "}
                      <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs">sessionStorage</code> writes in the current codebase.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="text-sm font-bold text-[#0B1F3A]">
                {isTe
                  ? "తాత్కాలిక బ్రౌజర్ సెషన్ స్థితి"
                  : "Temporary In-Browser Session State"}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {isTe ? (
                  <>
                    <li>• శోధన పదాలు మరియు కార్యాలయ ఫిల్టర్లు మీ యాక్టివ్ ట్యాబ్‌లోనే ఉంటాయి.</li>
                    <li>• డెమో లాగిన్ పేరు, బుక్‌మార్క్‌లు మరియు చెక్‌లిస్ట్ టిక్‌లు తాత్కాలిక React మెమరీలో మాత్రమే ఉండి, పేజీ రీఫ్రెష్ చేస్తే తొలగిపోతాయి.</li>
                    <li>• శోధన బాక్స్‌లలో వ్యక్తిగత గుర్తింపు సంఖ్యలను ఎప్పుడూ నమోదు చేయకండి.</li>
                  </>
                ) : (
                  <>
                    <li>• Search keywords and office filters stay locally inside your active browser tab.</li>
                    <li>
                      • Optional Demo Login display name, city, saved guide bookmarks, and Smart Checklist ticks live only in temporary React memory and reset when you refresh or close the tab.
                    </li>
                    <li>
                      • Search queries passed to{" "}
                      <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs break-all">/documents?q=...</code>{" "}
                      appear in your local browser URL bar; never enter sensitive personal numbers into search boxes.
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <ExternalLink className="h-5 w-5 text-[#138808]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              {isTe
                ? "3. బాహ్య ప్రభుత్వ పోర్టల్‌లు & మూడవ పక్ష లింక్‌లు"
                : "3. External Government Portals & Third-Party Links"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {isTe ? (
              <>
                పత్రాల మార్గదర్శులు మరియు స్మార్ట్ చెక్‌లిస్ట్ అధికారిక కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పోర్టల్‌లకు (ఉదా. myaadhaar.uidai.gov.in, incometax.gov.in, voters.eci.gov.in, passportindia.gov.in, parivahan.gov.in, ap.meeseva.gov.in) లింక్ చేస్తాయి. కార్యాలయాల శోధనలో నమూనా కార్యాలయ రకం, మండలం మరియు జిల్లా ఆధారంగా Google Maps శోధన లింక్ కూడా ఉంటుంది.
              </>
            ) : (
              <>
                Document guides and the Smart Checklist link out to official central and state government portals (such as{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">myaadhaar.uidai.gov.in</code>,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">incometax.gov.in</code>,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">voters.eci.gov.in</code>,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">passportindia.gov.in</code>,{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">parivahan.gov.in</code>, and{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">ap.meeseva.gov.in</code>), and the Office Locator includes an optional{" "}
                <strong>Search on Google Maps</strong> link using the selected sample office type, mandal, and district.
              </>
            )}
          </p>
          <p className="text-sm leading-relaxed text-slate-700">
            {isTe
              ? "బాహ్య లింక్‌పై క్లిక్ చేసిన తర్వాత ఆయా మూడవ పక్ష వెబ్‌సైట్ యొక్క గోప్యతా విధానమే వర్తిస్తుంది. వ్యక్తిగత వివరాలు ఇచ్చే ముందు ఎల్లప్పుడూ .gov.in లేదా అధికారిక డొమైన్‌ను నిర్ధారించుకోండి."
              : "Clicking any external link opens a third-party website in a new tab. Once you leave Sarkaar Saathi, your interactions are governed exclusively by that destination website's privacy policy and terms. Always verify the .gov.in or official domain before submitting personal records."}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-3">
            <DatabaseZap className="h-5 w-5 shrink-0 text-[#0B1F3A] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-extrabold text-[#0B1F3A]">
                {isTe ? "4. వివరణ పరిధి" : "4. Scope of Disclosures"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {isTe
                  ? "ఈ వివరణ ప్రస్తుత ఫ్రంటెండ్ ప్రోటోటైప్ కోడ్‌బేస్ ప్రవర్తనను మాత్రమే వివరిస్తుంది. హోస్టింగ్ సర్వర్‌ల సాధారణ నెట్‌వర్క్ యాక్సెస్ లాగ్‌లు అప్లికేషన్ కోడ్ పరిధి వెలుపల ఉంటాయి. భవిష్యత్తులో బ్యాకెండ్ లేదా AI APIలు జోడించబడితే ఈ విధానాన్ని ముందుగా నవీకరించాలి."
                  : "This disclosure describes the behavior of the current frontend prototype codebase. Standard web server or hosting network access logs (such as IP address or request path logs managed by whatever hosting environment serves the site) are outside the application code itself. If backend persistence, user accounts, or live AI endpoints are added in future phases, this policy must be updated prior to deployment."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
