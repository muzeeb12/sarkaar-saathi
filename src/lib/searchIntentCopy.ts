import { Language, SearchIntentCategory } from "@/types/portal";

export const ALL_INTENTS_LABEL: Record<Language, string> = {
  en: "All Intent Types",
  te: "అన్ని అవసరాలు",
  hi: "सभी उद्देश्य प्रकार",
};

export const INTENT_DETECTED_PREFIX: Record<Language, string> = {
  en: "Detected intent:",
  te: "గుర్తించిన అవసరం:",
  hi: "पहचाना गया उद्देश्य:",
};

export const MATCHING_ACTION_GUIDES_LABEL: Record<Language, string> = {
  en: "Matched Update & Action Guides",
  te: "సరిపోలిన అప్‌డేట్ & సేవా గైడ్‌లు",
  hi: "मिलते-जुलते अपडेट और सेवा गाइड",
};

export const OPEN_UPDATE_GUIDE_LABEL: Record<Language, string> = {
  en: "Open Update Guide",
  te: "అప్‌డేట్ గైడ్ చూడండి",
  hi: "अपडेट गाइड खोलें",
};

export const HERO_POPULAR_SUGGESTIONS: Record<Language, readonly string[]> = {
  en: ["Change Aadhaar photo", "Correct PAN name", "Update mobile in Aadhaar"],
  te: ["Change Aadhaar photo", "Correct PAN name", "Update mobile in Aadhaar"],
  hi: ["आधार फोटो बदलें", "पैन कार्ड में नाम सुधारें", "आधार में मोबाइल नंबर अपडेट"],
};

export const SEARCH_INTENT_LABELS: Record<
  Language,
  Record<SearchIntentCategory, string>
> = {
  en: {
    apply: "Apply New",
    update: "Update Details",
    correct: "Correct Mistakes",
    download: "Download Document",
    renew: "Renew / Re-issue",
    "replace-lost": "Replace Lost / Damaged",
    "check-status": "Check Status / Verify",
  },
  te: {
    apply: "కొత్త దరఖాస్తు",
    update: "వివరాలు అప్‌డేట్",
    correct: "తప్పుల సవరణ",
    download: "పత్రం డౌన్‌లోడ్",
    renew: "పునరుద్ధరణ",
    "replace-lost": "పోయిన పత్రం మార్పిడి",
    "check-status": "స్థితి / ప్రామాణికత తనిఖీ",
  },
  hi: {
    apply: "नया आवेदन",
    update: "विवरण अपडेट",
    correct: "गलतियाँ सुधारें",
    download: "दस्तावेज़ डाउनलोड",
    renew: "नवीनीकरण / पुनः जारी",
    "replace-lost": "खोया / खराब बदलें",
    "check-status": "स्थिति / सत्यापन जांच",
  },
};
