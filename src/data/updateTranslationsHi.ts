import type { UpdateUICopy } from "@/data/updateTranslations";

export const UPDATE_UI_COPY_HI: UpdateUICopy = {
  intentLabels: {
    apply: "नया आवेदन",
    update: "विवरण अपडेट करें",
    correct: "त्रुटि सुधारें",
    download: "दस्तावेज़ डाउनलोड",
    renew: "नवीनीकरण / पुनः जारी",
    "replace-lost": "खोया / खराब बदलें",
    "check-status": "स्थिति / प्रामाणिकता जाँच",
  },
  smartSearch: {
    allIntents: "सभी आवश्यकता प्रकार",
    matchingActionGuides: "मिलते-जुलते अपडेट और सेवा गाइड",
    matchingDocuments: "संपूर्ण दस्तावेज़ गाइड",
    suggestedQueriesTitle: "इस प्रकार खोज कर देखें:",
    popularSuggestions: [
      "आधार फोटो बदलें",
      "PAN में नाम सुधारें",
      "आधार में मोबाइल नंबर अपडेट",
      "ड्राइविंग लाइसेंस नवीनीकरण",
      "मेरा वोटर ID खो गया है",
      "जन्म प्रमाणपत्र डाउनलोड",
      "राशन कार्ड में पता बदलें",
    ],
    intentDetectedPrefix: "पहचाना गया उद्देश्य:",
    openUpdateGuide: "अपडेट गाइड खोलें",
    openFullGuide: "पूरा गाइड खोलें",
    clearFilters: "फ़िल्टर हटाएँ",
    noResultsTitle: "कोई मिलती-जुलती प्रक्रिया नहीं मिली",
    noResultsHint:
      "कृपया दस्तावेज़ का नाम और आप क्या करना चाहते हैं दोनों लिखें (जैसे: 'आधार फोटो बदलें' या 'Renew driving licence')।",
    externalGuidanceNote:
      "केवल स्वतंत्र मार्गदर्शन — आवेदन और भुगतान हमेशा संबंधित आधिकारिक .gov.in / प्राधिकृत पोर्टल पर ही करें।",
  },
  lifecycle: {
    sectionTitle: "संपूर्ण दस्तावेज़ जीवनचक्र (Lifecycle)",
    sectionSubtitle:
      "नीचे केवल वे ही आधिकारिक सेवाएँ दिखाई गई हैं जो इस दस्तावेज़ के लिए वास्तव में उपलब्ध हैं।",
    applicableCountLabel: "उपलब्ध सेवाएँ",
    openUpdateBtn: "अपडेट नियम देखें",
    officialPortalBtn: "आधिकारिक पोर्टल",
    feeLabel: "शुल्क",
    timelineLabel: "अनुमानित समय",
    sourceLabel: "प्राधिकरण",
    verifiedLabel: "सत्यापित",
  },
  explorer: {
    sectionTitle: "मौजूदा दस्तावेज़ अपडेट करें",
    sectionSubtitle:
      "पात्रता, सीमाएँ, आवश्यक कागज़ात, आधिकारिक चरण, शुल्क और विशेष शर्तें देखने के लिए नीचे विकल्प चुनें।",
    selectOptionLabel: "अपडेट / सुधार का प्रकार चुनें",
    permissionHeading: "अपडेट अनुमति स्थिति",
    eligibilityHeading: "पात्रता शर्तें",
    requiredDocsHeading: "आवश्यक दस्तावेज़",
    availabilityHeading: "ऑनलाइन बनाम ऑफ़लाइन उपलब्धता",
    stepsHeading: "चरणबद्ध पूरी प्रक्रिया",
    portalHeading: "आधिकारिक सरकारी पोर्टल",
    limitsGridHeading: "अपडेट सीमाएँ, समयसीमा और शुल्क",
    feesHeading: "लागू सरकारी शुल्क",
    processingHeading: "अनुमानित प्रक्रिया समय",
    maxUpdatesHeading: "अधिकतम अनुमत अपडेट",
    waitingPeriodHeading: "प्रतीक्षा अवधि / समय विंडो",
    restrictionsHeading: "आजीवन या समय-आधारित प्रतिबंध",
    exceptionsHeading: "अपवाद और विशेष शर्तें",
    verificationBadge: "संबंधित पोर्टल पर जाँचें (राज्य/मामले अनुसार भिन्न)",
    verifiedBadge: "सत्यापित आधिकारिक नियम",
    visitPortalCta: "आधिकारिक पोर्टल खोलें",
    independentDisclaimer:
      "स्वतंत्र नागरिक मार्गदर्शन: Sarkaar Saathi का UIDAI, आयकर विभाग, ECI, Parivahan या किसी भी सरकारी विभाग से कोई संबंध नहीं है। शुल्क और समयसीमा बदल सकते हैं — भुगतान से पहले लिंक किए गए आधिकारिक पोर्टल पर पुष्टि करें।",
    permissionLabels: {
      Permitted: "अनुमत (Permitted)",
      "Permitted with Conditions": "शर्तों के साथ अनुमत",
      "Limited / Exception Only": "सीमित / केवल अपवाद द्वारा",
      "Not Permitted": "अनुमत नहीं",
    },
  },
  hub: {
    title: "दस्तावेज़ अपडेट और जीवनचक्र एक्सप्लोरर",
    subtitle:
      "सभी 18 समर्थित सरकारी दस्तावेज़ों में फ़ोटो, मोबाइल नंबर, पता, नाम, जन्मतिथि सुधार, नवीनीकरण और खोए दस्तावेज़ दोबारा पाने के सत्यापित नियम जानें।",
    selectDocLabel: "सरकारी दस्तावेज़ चुनें",
    quickJumpLabel: "लोकप्रिय अपडेट गाइड",
    totalOptionsLabel: "कवर किए गए अपडेट और सुधार नियम",
    aadhaarHighlightLabel: "Aadhaar Card — सभी 8 आधिकारिक अपडेट नियम",
    disclaimer:
      "केवल स्वतंत्र नागरिक मार्गदर्शन। सभी आधिकारिक अपडेट, शुल्क भुगतान और आवेदन संबंधित आधिकारिक सरकारी पोर्टलों या प्राधिकृत सेवा केंद्रों पर ही किए जाने चाहिए।",
  },
};
