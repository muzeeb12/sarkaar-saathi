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
import { pickLocalized } from "@/lib/i18n";

export function PrivacyClient() {
  const { language, t } = usePortal();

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
            {pickLocalized(language, "Privacy & Transparency", "గోప్యత & పారదర్శకత", "गोपनीयता एवं पारदर्शिता")}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            {pickLocalized(
              language,
              "Privacy Policy & Platform Disclosures",
              "గోప్యతా విధానం & వేదిక వివరణలు",
              "गोपनीयता नीति और प्लेटफ़ॉर्म विवरण"
            )}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            {language === "te" ? (
              <>
                <strong>Sarkaar Saathi</strong> అనేది AI-ఆధారిత పౌర సేవల మార్గదర్శి వేదిక ప్రోటోటైప్. ఈ ప్రోటోటైప్ మీ బ్రౌజర్‌లో సమాచారాన్ని ఎలా నిర్వహిస్తుందో మరియు ఏమి చేయదో ఇక్కడ స్పష్టంగా వివరించబడింది.
              </>
            ) : language === "hi" ? (
              <>
                <strong>Sarkaar Saathi</strong> एक AI-सहायता प्राप्त नागरिक सेवा मार्गदर्शन प्लेटफ़ॉर्म प्रोटोटाइप है। यह पृष्ठ स्पष्ट रूप से बताता है कि यह प्रोटोटाइप आपके ब्राउज़र में जानकारी को कैसे संभालता है और क्या नहीं करता है।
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
                {pickLocalized(
                  language,
                  "1. Independent Guidance Platform — Not a Government Website",
                  "1. స్వతంత్ర మార్గదర్శి వేదిక — ప్రభుత్వ వెబ్‌సైట్ కాదు",
                  "1. स्वतंत्र मार्गदर्शन प्लेटफ़ॉर्म — कोई सरकारी वेबसाइट नहीं"
                )}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {language === "te" ? (
                  <>
                    Sarkaar Saathi ఒక స్వతంత్ర ప్రదర్శన ప్రోటోటైప్ మాత్రమే; ఇది{" "}
                    <strong>భారత ప్రభుత్వం లేదా ఏ రాష్ట్ర ప్రభుత్వంతోనూ అనుబంధించబడలేదు</strong>. ఈ సైట్ ద్వారా మీరు అధికారిక ప్రభుత్వ సర్టిఫికెట్లకు దరఖాస్తు చేయలేరు లేదా పొందలేరు.
                  </>
                ) : language === "hi" ? (
                  <>
                    Sarkaar Saathi एक स्वतंत्र प्रदर्शन प्रोटोटाइप है और यह{" "}
                    <strong>भारत सरकार या किसी राज्य सरकार से संबद्ध, समर्थित या संचालित नहीं है</strong>
                    । आप इस साइट के माध्यम से आधिकारिक सरकारी प्रमाणपत्रों के लिए आवेदन नहीं कर सकते, भुगतान नहीं कर सकते या प्रमाणपत्र डाउनलोड नहीं कर सकते।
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
              {pickLocalized(
                language,
                "2. Information We Do Not Collect vs. Temporary In-Browser State",
                "2. మేము సేకరించని వివరాలు vs తాత్కాలిక బ్రౌజర్ మెమరీ",
                "2. वह जानकारी जो हम एकत्र नहीं करते बनाम अस्थायी ब्राउज़र स्थिति"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="text-sm font-bold text-[#0B1F3A]">
                {pickLocalized(
                  language,
                  "What Sarkaar Saathi Does NOT Collect",
                  "Sarkaar Saathi సేకరించని సమాచారం",
                  "Sarkaar Saathi क्या एकत्र नहीं करता है"
                )}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {language === "te" ? (
                  <>
                    <li>• ఆధార్ సంఖ్యలు, పాన్ సంఖ్యలు, ఓటర్ ID లేదా పాస్‌పోర్ట్ సంఖ్యలు సేకరించబడవు.</li>
                    <li>• పాస్‌వర్డ్‌లు, OTPలు, బ్యాంక్ ఖాతా లేదా చెల్లింపు వివరాలు తీసుకోబడవు.</li>
                    <li>• బ్యాకెండ్ డేటాబేస్ ఖాతాలు, అనలిటిక్స్ లేదా ప్రకటన ట్రాకర్లు లేవు.</li>
                    <li>• వ్యక్తిగత డేటా కోసం నిరంతర ట్రాకింగ్ కుకీలు ఉపయోగించబడవు.</li>
                  </>
                ) : language === "hi" ? (
                  <>
                    <li>• कोई आधार नंबर, पैन नंबर, वोटर ID या पासपोर्ट नंबर एकत्र नहीं किया जाता।</li>
                    <li>• कोई पासवर्ड, OTP, बैंक खाता नंबर या भुगतान विवरण नहीं लिया जाता।</li>
                    <li>• कोई बैकएंड डेटाबेस खाता, एनालिटिक्स SDK या विज्ञापन ट्रैकर नहीं है।</li>
                    <li>• केवल आपकी चुनी हुई भाषा प्राथमिकता और गैर-संवेदनशील नागरिक यात्रा चरण स्थानीय ब्राउज़र में सहेजे जाते हैं।</li>
                  </>
                ) : (
                  <>
                    <li>• No Aadhaar numbers, PAN numbers, Voter IDs, or Passport numbers.</li>
                    <li>• No passwords, OTPs, bank account numbers, or payment details.</li>
                    <li>• No backend database accounts, analytics SDKs, or advertising trackers.</li>
                    <li>
                      • No PII is persisted; only your UI language preference and optional non-PII Journey progress use local{" "}
                      <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs">localStorage</code>.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="text-sm font-bold text-[#0B1F3A]">
                {pickLocalized(
                  language,
                  "Temporary In-Browser Session State",
                  "తాత్కాలిక బ్రౌజర్ సెషన్ స్థితి",
                  "अस्थायी ब्राउज़र सत्र स्थिति"
                )}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {language === "te" ? (
                  <>
                    <li>• శోధన పదాలు మరియు కార్యాలయ ఫిల్టర్లు మీ యాక్టివ్ ట్యాబ్‌లోనే ఉంటాయి.</li>
                    <li>• డెమో లాగిన్ పేరు, బుక్‌మార్క్‌లు మరియు చెక్‌లిస్ట్ టిక్‌లు తాత్కాలిక React మెమరీలో మాత్రమే ఉండి, పేజీ రీఫ్రెష్ చేస్తే తొలగిపోతాయి.</li>
                    <li>• Citizen Journey (/journey) పేజీలో మీరు ఎంచుకున్న దశల ప్రోగ్రెస్ మరియు సురక్షిత లక్ష్యం (వ్యక్తిగత IDలు లేకుండా) ఐచ్ఛికంగా బ్రౌజర్ localStorage లో నిల్వ చేయబడతాయి; మీరు ఎప్పుడైనా <strong>Clear Journey</strong> తో తొలగించవచ్చు.</li>
                    <li>• శోధన బాక్స్‌లలో వ్యక్తిగత గుర్తింపు సంఖ్యలను ఎప్పుడూ నమోదు చేయకండి.</li>
                  </>
                ) : language === "hi" ? (
                  <>
                    <li>• खोज शब्द और कार्यालय फ़िल्टर केवल आपके सक्रिय ब्राउज़र टैब में स्थानीय रहते हैं।</li>
                    <li>• वैकल्पिक डेमो लॉगिन नाम, बुकमार्क और स्मार्ट चेकलिस्ट टिक केवल अस्थायी मेमोरी में रहते हैं।</li>
                    <li>
                      • नागरिक यात्रा (<code>/journey</code>) चरण चेकबॉक्स व गैर-संवेदनशील लक्ष्य स्थिति तथा आपकी भाषा प्राथमिकता (English / తెలుగు / हिन्दी) रीलोड के बाद बनाए रखने के लिए <code>localStorage</code> में सुरक्षित रखी जाती हैं; आप कभी भी <strong>Clear Journey</strong> से हटा सकते हैं।
                    </li>
                    <li>• खोज बॉक्स में कभी भी संवेदनशील व्यक्तिगत पहचान संख्या दर्ज न करें।</li>
                  </>
                ) : (
                  <>
                    <li>• Search keywords and office filters stay locally inside your active browser tab.</li>
                    <li>
                      • Optional Demo Login display name, city, saved guide bookmarks, and Smart Checklist ticks live only in temporary React memory and reset when you refresh or close the tab.
                    </li>
                    <li>
                      • Citizen Journey (`/journey`) step checkboxes, safe non-PII goal state, and language choice are stored in browser <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs">localStorage</code> so you preserve progress across reloads, and can be wiped anytime with <strong>Clear Journey</strong>.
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
              {pickLocalized(
                language,
                "3. External Government Portals & Third-Party Links",
                "3. బాహ్య ప్రభుత్వ పోర్టల్‌లు & మూడవ పక్ష లింక్‌లు",
                "3. बाहरी सरकारी पोर्टल और तृतीय-पक्ष लिंक"
              )}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {language === "te" ? (
              <>
                పత్రాల మార్గదర్శులు మరియు స్మార్ట్ చెక్‌లిస్ట్ అధికారిక కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పోర్టల్‌లకు (ఉదా. myaadhaar.uidai.gov.in, incometax.gov.in, voters.eci.gov.in, passportindia.gov.in, parivahan.gov.in, ap.meeseva.gov.in) లింక్ చేస్తాయి. కార్యాలయాల శోధనలో నమూనా కార్యాలయ రకం, మండలం మరియు జిల్లా ఆధారంగా Google Maps శోధన లింక్ కూడా ఉంటుంది.
              </>
            ) : language === "hi" ? (
              <>
                दस्तावेज़ गाइड और स्मार्ट चेकलिस्ट आधिकारिक केंद्रीय व राज्य सरकारी पोर्टलों (जैसे myaadhaar.uidai.gov.in, incometax.gov.in, voters.eci.gov.in, passportindia.gov.in, parivahan.gov.in, ap.meeseva.gov.in) से जोड़ते हैं, और कार्यालय लोकेटर चयनित नमूना कार्यालय प्रकार, मंडल व जिले के आधार पर <strong>Google Maps पर खोजें</strong> लिंक प्रदान करता है।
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
            {pickLocalized(
              language,
              "Clicking any external link opens a third-party website in a new tab. Once you leave Sarkaar Saathi, your interactions are governed exclusively by that destination website's privacy policy and terms. Always verify the .gov.in or official domain before submitting personal records.",
              "బాహ్య లింక్‌పై క్లిక్ చేసిన తర్వాత ఆయా మూడవ పక్ష వెబ్‌సైట్ యొక్క గోప్యతా విధానమే వర్తిస్తుంది. వ్యక్తిగత వివరాలు ఇచ్చే ముందు ఎల్లప్పుడూ .gov.in లేదా అధికారిక డొమైన్‌ను నిర్ధారించుకోండి.",
              "किसी भी बाहरी लिंक पर क्लिक करने पर नई टैब में तृतीय-पक्ष वेबसाइट खुलती है। Sarkaar Saathi छोड़ने के बाद उस गंतव्य वेबसाइट की गोपनीयता नीति लागू होती है। व्यक्तिगत रिकॉर्ड जमा करने से पहले हमेशा .gov.in या आधिकारिक डोमेन सत्यापित करें।"
            )}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-3">
            <DatabaseZap className="h-5 w-5 shrink-0 text-[#0B1F3A] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-extrabold text-[#0B1F3A]">
                {pickLocalized(
                  language,
                  "4. Scope of Disclosures",
                  "4. వివరణ పరిధి",
                  "4. प्रकटीकरण का दायरा"
                )}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {pickLocalized(
                  language,
                  "This disclosure describes Sarkaar Saathi and the Saathi AI assistant (/api/saathi-ai). In Demo Mode, answers are generated locally from verified document data. When a live server-side AI API key is configured, only PII-screened guidance questions and active-session context are forwarded over HTTPS from the Next.js server — Aadhaar, PAN, OTPs, and passwords are blocked before submission and conversations are never stored in a database.",
                  "ఈ వివరణ Sarkaar Saathi మరియు Saathi AI (/api/saathi-ai) ప్రవర్తనను వివరిస్తుంది. డెమో మోడ్‌లో సమాధానాలు స్థానిక ధృవీకరించబడిన సమాచారం నుండి ఉత్పత్తి అవుతాయి; సర్వర్ పర్యావరణంలో లైవ్ AI కీ కాన్ఫిగర్ చేయబడినప్పుడు, PII-పరీక్షించిన ప్రశ్నలు మాత్రమే సర్వర్ ద్వారా AI ప్రొవైడర్‌కు పంపబడతాయి. ఆధార్, పాన్, OTPలు లేదా పాస్‌వర్డ్‌లు నిరోధించబడతాయి మరియు సంభాషణ చరిత్ర ఏ డేటాబేస్‌లోనూ నిల్వ చేయబడదు.",
                  "यह विवरण Sarkaar Saathi और Saathi AI सहायक (/api/saathi-ai) के कार्य की व्याख्या करता है। डेमो मोड में उत्तर स्थानीय सत्यापित दस्तावेज़ डेटा से बनते हैं। जब लाइव सर्वर-साइड AI कुंजी कॉन्फ़िगर होती है, तो केवल PII-जांचे गए मार्गदर्शन प्रश्न ही Next.js सर्वर से HTTPS द्वारा भेजे जाते हैं — आधार, पैन, OTP और पासवर्ड पहले ही रोक दिए जाते हैं और बातचीत किसी डेटाबेस में संग्रहीत नहीं होती।"
                )}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
