import {
  ProofRequirementGroup,
  ReadinessRuleHiTranslation,
} from "@/types/readiness";
import { GovernmentScheme, SchemeHiTranslation } from "@/types/schemes";

const AGE_OPTIONS_HI: Record<string, string> = {
  "under-18": "18 वर्ष से कम",
  "18-25": "18–25 वर्ष",
  "26-40": "26–40 वर्ष",
  "41-59": "41–59 वर्ष",
  "60-69": "60–69 वर्ष",
  "70-plus": "70+ वर्ष",
};

const OCCUPATION_OPTIONS_HI: Record<string, string> = {
  student: "छात्र (Student)",
  farmer: "किसान / कृषक",
  artisan: "पारंपरिक कारीगर / शिल्पकार",
  "self-employed": "स्वरोजगार / छोटा व्यवसाय",
  salaried: "वेतनभोगी कर्मचारी",
  homemaker: "गृहिणी / असंगठित श्रमिक",
  unemployed: "नौकरी के इच्छुक / बेरोजगार",
  retired: "वरिष्ठ नागरिक / सेवानिवृत्त",
};

const INCOME_OPTIONS_HI: Record<string, string> = {
  "low-under-3l": "₹3 लाख/वर्ष से कम",
  "ews-under-8l": "₹3 लाख – ₹8 लाख/वर्ष",
  "above-8l": "₹8 लाख/वर्ष से अधिक",
};

/**
 * Generates complete Hindi question, option, and proof-group translations
 * dynamically for welfare scheme readiness checks using only lazy-loaded Hindi metadata.
 */
export function buildSchemeRuleHiTranslation(
  scheme: GovernmentScheme,
  proofGroups: ProofRequirementGroup[],
  hiScheme?: SchemeHiTranslation
): ReadinessRuleHiTranslation {
  const reqStateHi = hiScheme?.stateName ?? scheme.stateName ?? "संबंधित राज्य";
  const rules = scheme.eligibilityRules;

  return {
    title: hiScheme?.name ?? scheme.name,
    summary: hiScheme?.description ?? scheme.description,
    jurisdiction:
      scheme.governmentLevel === "Central"
        ? "केंद्रीय सरकारी योजना"
        : `${reqStateHi} राज्य योजना`,
    verificationNote: hiScheme?.verificationNote ?? scheme.verificationNote,
    questions: {
      "scheme-state": {
        prompt: `क्या आप ${reqStateHi} के स्थायी / पात्र निवासी हैं?`,
        helpText: `यह योजना ${reqStateHi} राज्य के निवासियों के लिए लागू है।`,
        passSummary: `${reqStateHi} निवास पात्रता के अनुरूप है।`,
        failSummary: `यह योजना केवल ${reqStateHi} के निवासियों तक सीमित प्रतीत होती है।`,
        confirmSummary: `आधिकारिक पोर्टल / सचिवालय में ${reqStateHi} निवास या राइस कार्ड नियम की पुष्टि करें।`,
      },
      "scheme-age-band": rules.pensionCategoryRules
        ? {
            prompt: "अपना आयु वर्ग चुनें (श्रेणी-आधारित पेंशन आयु नियम लागू होते हैं):",
            helpText:
              "वृद्धावस्था पेंशन 60+ आयु के लिए है; 50+ व्यावसायिक नियम और 18+ विधवा / एकल महिला / PWD श्रेणियों के लिए अलग नियम लागू होते हैं।",
            options: AGE_OPTIONS_HI,
            passSummary: "चयनित आयु वर्ग (60+) सामान्य वृद्धावस्था एवं अन्य पेंशन श्रेणियों के अनुरूप है।",
            failSummary: "चयनित आयु सामान्य वृद्धावस्था श्रेणी से बाहर है।",
            confirmSummary:
              "सामान्य वृद्धावस्था (60+), 50+ व्यावसायिक नियम, या 18+ विधवा / एकल महिला / PWD श्रेणी में अपनी विशिष्ट पात्रता SERP पोर्टल या ग्राम/वार्ड सचिवालय में सत्यापित करें।",
          }
        : scheme.slug === "sukanya-samriddhi"
          ? {
              prompt: "माता-पिता / अभिभावक का आयु वर्ग चुनें (बालिका की आयु आगे पूछी जाएगी):",
              options: AGE_OPTIONS_HI,
              passSummary: "माता-पिता / कानूनी अभिभावक की आयु खाता संचालन के अनुरूप है।",
              failSummary: "अभिभावक आयु मानदंड की पुष्टि करें।",
              confirmSummary: "अधिकृत डाकघर या बैंक शाखा में अभिभावक केवाईसी नियमों की पुष्टि करें।",
            }
          : {
              prompt: "अपना लागू आयु वर्ग चुनें:",
              options: AGE_OPTIONS_HI,
              passSummary: "आयु वर्ग योजना के सामान्य मानदंडों के अनुरूप है।",
              failSummary: "चयनित आयु वर्ग योजना की मानक आयु सीमा से बाहर प्रतीत होता है।",
              confirmSummary: "आधिकारिक योजना पोर्टल पर आयु मानदंड की पुष्टि करें।",
            },
      "scheme-occupation": {
        prompt: "अपना वर्तमान व्यवसाय / भूमिका चुनें:",
        options: OCCUPATION_OPTIONS_HI,
        passSummary: "व्यवसाय योजना के लक्षित समूह से मेल खाता है।",
        failSummary: "यह योजना सामान्यतः किसी भिन्न व्यवसाय वर्ग के लिए लक्षित प्रतीत होती है।",
        confirmSummary: "आधिकारिक पोर्टल पर व्यवसाय संबंधी पात्रता की पुष्टि करें।",
      },
      "scheme-income": rules.migUpperCapNineLakh
        ? {
            prompt: "अपने परिवार का अनुमानित वार्षिक आय वर्ग चुनें:",
            helpText:
              "PMAY-U 2.0 में EWS (≤ ₹3 लाख), LIG (₹3L–₹6L), और ₹9 लाख/वर्ष तक MIG श्रेणी शामिल हैं।",
            options: INCOME_OPTIONS_HI,
            passSummary: "आय वर्ग प्रकाशित EWS/LIG/MIG सीमा (≤ ₹8L) के भीतर है।",
            failSummary: "प्रमुख आय सीमा से अधिक हो सकता है।",
            confirmSummary:
              "PMAY-U 2.0 में MIG सीमा ₹9 लाख/वर्ष तक है — पुष्टि करें कि आपकी कुल पारिवारिक आय ₹9 लाख से अधिक नहीं है और भारत में कोई पक्का मकान नहीं है।",
          }
        : {
            prompt: "अपने परिवार का अनुमानित वार्षिक आय वर्ग चुनें:",
            options: INCOME_OPTIONS_HI,
            passSummary: "आय वर्ग योजना की प्रकाशित सीमाओं के भीतर प्रतीत होता है।",
            failSummary: "प्रकाशित आय सीमा इस वर्ग को अपात्र कर सकती है।",
            confirmSummary: "आधिकारिक पोर्टल पर पारिवारिक आय सीमा सत्यापित करें।",
          },
      "scheme-non-taxpayer": {
        prompt:
          "पुष्टि करें कि पात्र परिवार के सदस्य दिशानिर्देशों द्वारा अपवर्जित आयकरदाता या सरकारी/संवैधानिक पेंशनभोगी नहीं हैं:",
        passSummary: "आवेदक ने कोई आयकरदाता अपवर्जन न होने की घोषणा की है।",
        failSummary: "आधिकारिक योजना नियम आयकरदाताओं को अपात्र मानते हैं।",
        confirmSummary: "आवेदन से पहले आयकरदाता अपवर्जन नियम की पुष्टि करें।",
      },
      "scheme-list-inclusion": {
        prompt:
          scheme.slug === "ayushman-bharat-pmjay"
            ? "क्या आपका परिवार SECC 2011 / राज्य सूची में शामिल है, या आवेदक 70+ वरिष्ठ नागरिक (वया वंदना) हैं?"
            : "क्या परिवार का नाम आधिकारिक सर्वेक्षण / प्रतीक्षा सूची (जैसे SECC-2011 / Awaas+ / ग्राम सभा) में शामिल है?",
        helpText:
          "सूची-आधारित योजनाओं में पात्रता खुले स्व-पंजीकरण फॉर्म के बजाय आधिकारिक सरकारी डेटाबेस से तय होती है।",
        passSummary: "आवेदक ने SECC / आधिकारिक सूची शामिल होने या 70+ वरिष्ठ श्रेणी का संकेत दिया है।",
        failSummary: "आधिकारिक सूची में नाम न होने पर विभाग की चयन प्रक्रिया लागू होगी।",
        confirmSummary:
          "यह योजना सूची-आधारित है — खुले आवेदन से पहले आधिकारिक पोर्टल / ग्राम सभा में लाभार्थी स्थिति जांचें।",
      },
      "scheme-lpg-woman": {
        prompt:
          "क्या लाभार्थी परिवार की वयस्क महिला (18+) के नाम पर सक्रिय AP व्हाइट राइस कार्ड और घरेलू LPG कनेक्शन है?",
        passSummary: "वयस्क महिला, व्हाइट राइस कार्ड और नाम से जुड़े LPG कनेक्शन की स्थिति अनुकूल है।",
        failSummary: "Deepam 2.0 के लिए वयस्क महिला (18+) के नाम से सक्रिय घरेलू LPG व AP व्हाइट राइस कार्ड अनिवार्य है।",
        confirmSummary:
          "GSWS / ग्राम सचिवालय और LPG वितरक के पास महिला के नाम पर e-KYC व राइस कार्ड मैपिंग की पुष्टि करें।",
      },
      "scheme-girl-child-confirm": {
        prompt: "क्या यह खाता 10 वर्ष से कम आयु की बालिका के नाम पर खोला जा रहा है?",
        passSummary: "Sukanya Samriddhi खाता 10 वर्ष से कम आयु की बालिका की मुख्य आयु शर्त के अनुरूप है।",
        failSummary: "Sukanya Samriddhi नया खाता केवल 10 वर्ष से कम आयु की बालिका के नाम पर ही खोला जा सकता है।",
        confirmSummary: "अधिकृत बैंक या डाकघर में बालिका के जन्म प्रमाणपत्र से आयु (< 10 वर्ष) की पुष्टि करें।",
      },
      "scheme-subscheme-confirm": {
        prompt:
          "क्या आपने NSP पर चुनी जाने वाली विशिष्ट मंत्रालय/UGC/AICTE छात्रवृत्ति उप-योजना की आय व अंक सीमाएं जांच ली हैं?",
        passSummary: "चयनित उप-योजना दिशानिर्देशों की समीक्षा की जा चुकी है।",
        failSummary: "आवेदन से पहले उप-योजना की पात्रता जांचना आवश्यक है।",
        confirmSummary:
          "NSP विभिन्न नियमों वाली कई छात्रवृत्तियों को एकत्रित करता है — scholarships.gov.in पर अपनी विशिष्ट उप-योजना की PDF पुष्टि करें।",
      },
      "scheme-general-confirm": {
        prompt: "क्या आपने आधिकारिक पोर्टल पर इस योजना के लाभार्थी नियमों की समीक्षा कर ली है?",
        passSummary: "आधिकारिक योजना श्रेणी के नियमों की समीक्षा की गई।",
        failSummary: "आधिकारिक पोर्टल पर नियमों की पुष्टि करें।",
        confirmSummary: hiScheme?.verificationNote ?? scheme.verificationNote,
      },
    },
    proofGroups: Object.fromEntries(
      proofGroups.map((pg, idx) => [
        pg.id,
        {
          title: hiScheme?.requiredDocuments[idx] ?? pg.title,
          options: Object.fromEntries(
            pg.options.map((opt) => [
              opt.id,
              hiScheme?.requiredDocuments[idx] ?? opt.label,
            ])
          ),
        },
      ])
    ),
  };
}
