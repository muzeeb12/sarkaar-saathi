import { DocumentFAQ, PortalLink } from "@/types/portal";

export const OFFICIAL_PORTALS: PortalLink[] = [
  {
    name: "myAadhaar — UIDAI Portal",
    shortName: "UIDAI",
    url: "https://myaadhaar.uidai.gov.in/",
    description: "Download e-Aadhaar, check update status, order PVC card, and locate Aadhaar Seva Kendras.",
    descriptionTe: "e-ఆధార్ డౌన్‌లోడ్, అప్‌డేట్ స్థితి పరిశీలన, PVC కార్డ్ ఆర్డర్ మరియు ఆధార్ సేవా కేంద్రాల శోధన.",
    descriptionHi: "e-Aadhaar डाउनलोड करें, अपडेट स्थिति जाँचें, PVC कार्ड ऑर्डर करें और Aadhaar Seva Kendra खोजें।",
    category: "Identity",
    categoryTe: "గుర్తింపు",
    categoryHi: "पहचान",
  },
  {
    name: "Income Tax e-Filing Portal",
    shortName: "Income Tax",
    url: "https://www.incometax.gov.in/",
    description: "Generate Instant e-PAN, link PAN with Aadhaar, and verify tax filings.",
    descriptionTe: "తక్షణ e-PAN పొందండి, పాన్‌ను ఆధార్‌తో లింక్ చేయండి మరియు పన్ను వివరాలు తనిఖీ చేయండి.",
    descriptionHi: "तुरंत e-PAN बनाएँ, PAN को Aadhaar से लिंक करें और आयकर विवरण जाँचें।",
    category: "Financial",
    categoryTe: "ఆర్థికం",
    categoryHi: "वित्तीय",
  },
  {
    name: "ECI Voters' Service Portal",
    shortName: "Voters ECI",
    url: "https://voters.eci.gov.in/",
    description: "Submit Form 6 for new Voter ID, track EPIC status, and download digital e-EPIC.",
    descriptionTe: "కొత్త ఓటర్ ఐడి కోసం ఫారం 6 సమర్పించండి, EPIC స్థితి మరియు డిజిటల్ e-EPIC డౌన్‌లోడ్ చేయండి.",
    descriptionHi: "नए Voter ID के लिए Form 6 भरें, EPIC स्थिति ट्रैक करें और डिजिटल e-EPIC डाउनलोड करें।",
    category: "Citizenship",
    categoryTe: "పౌరసత్వం",
    categoryHi: "नागरिकता",
  },
  {
    name: "Passport Seva India",
    shortName: "Passport Seva",
    url: "https://www.passportindia.gov.in/",
    description: "Apply for fresh or re-issue passports and book Passport Seva Kendra (PSK) slots.",
    descriptionTe: "కొత్త లేదా రీ-ఇష్యూ పాస్‌పోర్ట్ దరఖాస్తు మరియు పాస్‌పోర్ట్ సేవా కేంద్రం (PSK) స్లాట్ బుకింగ్.",
    descriptionHi: "नए या री-इश्यू पासपोर्ट के लिए आवेदन करें और Passport Seva Kendra (PSK) स्लॉट बुक करें।",
    category: "Travel & ID",
    categoryTe: "ప్రయాణం & ID",
    categoryHi: "यात्रा और पहचान",
  },
  {
    name: "DigiLocker",
    shortName: "DigiLocker",
    url: "https://www.digilocker.gov.in/",
    description: "Access legally valid digital copies of Aadhaar, Driving Licence, PAN, and academic marksheets.",
    descriptionTe: "ఆధార్, డ్రైవింగ్ లైసెన్స్, పాన్ మరియు విద్యా మార్క్‌షీట్ల చట్టబద్ధమైన డిజిటల్ కాపీలను పొందండి.",
    descriptionHi: "Aadhaar, Driving Licence, PAN और शैक्षणिक अंकपत्रों की कानूनी रूप से मान्य डिजिटल प्रतियाँ प्राप्त करें।",
    category: "Digital Vault",
    categoryTe: "డిజిటల్ వాల్ట్",
    categoryHi: "डिजिटल वॉल्ट",
  },
  {
    name: "Parivahan Sewa",
    shortName: "Parivahan",
    url: "https://parivahan.gov.in/",
    description: "Apply for Learner's Licence, Driving Licence, and Vehicle RC services via Sarathi & Vahan.",
    descriptionTe: "Sarathi & Vahan ద్వారా లెర్నర్స్ లైసెన్స్, డ్రైవింగ్ లైసెన్స్ మరియు వాహన RC సేవలకు దరఖాస్తు చేయండి.",
    descriptionHi: "Sarathi और Vahan के माध्यम से Learner's Licence, Driving Licence और वाहन RC सेवाओं के लिए आवेदन करें।",
    category: "Transport",
    categoryTe: "రవాణా",
    categoryHi: "परिवहन",
  },
  {
    name: "AP MeeSeva Citizen Portal",
    shortName: "AP MeeSeva",
    url: "https://ap.meeseva.gov.in/",
    description: "Official Andhra Pradesh portal for Income, Caste, EWS, Residence, and revenue services.",
    descriptionTe: "ఆదాయం, కులం, EWS, నివాసం మరియు రెవెన్యూ సేవల కోసం ఆంధ్రప్రదేశ్ అధికారిక పోర్టల్.",
    descriptionHi: "आय, जाति, EWS, निवास और राजस्व प्रमाणपत्रों के लिए आंध्र प्रदेश का आधिकारिक पोर्टल।",
    category: "State Services",
    categoryTe: "రాష్ట్ర సేవలు",
    categoryHi: "राज्य सेवाएँ",
  },
  {
    name: "UMANG Unified Mobile App",
    shortName: "UMANG",
    url: "https://web.umang.gov.in/",
    description: "Single government app hosting EPFO, DigiLocker, Scholarships, and state civic services.",
    descriptionTe: "EPFO, DigiLocker, స్కాలర్‌షిప్‌లు మరియు రాష్ట్ర పౌర సేవలను అందించే ఏకీకృత ప్రభుత్వ యాప్.",
    descriptionHi: "EPFO, DigiLocker, छात्रवृत्ति और राज्य नागरिक सेवाओं को एक साथ प्रदान करने वाला एकीकृत सरकारी ऐप।",
    category: "Unified Portal",
    categoryTe: "ఏకీకృత పోర్టల్",
    categoryHi: "एकीकृत पोर्टल",
  },
];

export const GENERAL_FAQS: DocumentFAQ[] = [
  {
    question: "Is Sarkaar Saathi an official Government of India website?",
    questionTe: "Sarkaar Saathi భారత ప్రభుత్వ అధికారిక వెబ్‌సైట్‌నా?",
    questionHi: "क्या Sarkaar Saathi भारत सरकार की आधिकारिक वेबसाइट है?",
    answer:
      "No. Sarkaar Saathi is an independent frontend demonstration prototype created to showcase how citizen documentation guidance can be unified in one modern interface. We have no government affiliation and never collect Aadhaar, PAN, or personal credentials.",
    answerTe:
      "కాదు. Sarkaar Saathi అనేది పౌరులకు అవసరమైన పత్రాల సమాచారాన్ని ఒకే వేదికపై సులభంగా అందించడానికి రూపొందించిన స్వతంత్ర ప్రోటోటైప్ మాత్రమే. దీనికి ప్రభుత్వంతో ఎలాంటి అనుబంధం లేదు మరియు మేము ఆధార్, పాన్ లేదా వ్యక్తిగత వివరాలను సేకరించము.",
    answerHi:
      "नहीं। Sarkaar Saathi एक स्वतंत्र नागरिक-सेवा मार्गदर्शन मंच है जो नागरिकों को दस्तावेज़ प्रक्रियाओं और आधिकारिक पोर्टल लिंक को एक स्थान पर समझने में मदद करता है। हमारा किसी सरकारी विभाग से कोई संबंध नहीं है और हम Aadhaar, PAN या व्यक्तिगत पासवर्ड/OTP एकत्र नहीं करते।",
  },
  {
    question: "Can I apply for or download certificates directly on Sarkaar Saathi?",
    questionTe: "నేను Sarkaar Saathi లోనే నేరుగా సర్టిఫికెట్ల కోసం దరఖాస్తు చేయవచ్చా లేదా డౌన్‌లోడ్ చేయవచ్చా?",
    questionHi: "क्या मैं Sarkaar Saathi पर सीधे प्रमाणपत्र के लिए आवेदन या डाउनलोड कर सकता हूँ?",
    answer:
      "No. You cannot submit government applications or obtain certificates through this prototype. Each document guide provides step-by-step preparation info and links out to verified official government portals (such as UIDAI, ECI, Passport Seva, or State MeeSeva).",
    answerTe:
      "లేదు. ఈ ప్రోటోటైప్ ద్వారా మీరు ప్రభుత్వ దరఖాస్తులను సమర్పించలేరు లేదా సర్టిఫికెట్లను పొందలేరు. ప్రతి మార్గదర్శి దశలవారీ సమాచారాన్ని అందిస్తుంది మరియు UIDAI, ECI, Passport Seva లేదా రాష్ట్ర MeeSeva వంటి అధికారిక పోర్టల్‌లకు లింక్ చేస్తుంది.",
    answerHi:
      "नहीं। आप Sarkaar Saathi से सीधे सरकारी आवेदन जमा नहीं कर सकते या प्रमाणपत्र प्राप्त नहीं कर सकते। प्रत्येक गाइड आपको तैयारी की जानकारी देता है और UIDAI, ECI, Passport Seva या राज्य MeeSeva जैसे सत्यापित आधिकारिक पोर्टल से जोड़ता है।",
  },
  {
    question: "Why are some fees, processing times, and office addresses labeled 'Demonstration Data'?",
    questionTe: "కొన్ని రుసుములు, ప్రాసెసింగ్ సమయాలు మరియు కార్యాలయ చిరునామాలకు 'ప్రదర్శన డేటా' అని ఎందుకు ఉంది?",
    questionHi: "कुछ शुल्क, प्रक्रिया समय और कार्यालय पतों पर 'प्रदर्शन डेटा (Demo)' क्यों लिखा है?",
    answer:
      "Statutory fees, photocopy requirements, and processing timelines differ across Indian states and change periodically. Whenever an exact figure or sample Nellore office entry has not been live-verified against a current government notification, we transparently mark it as Demonstration Data.",
    answerTe:
      "ప్రభుత్వ రుసుములు, ఫోటోకాపీ నిబంధనలు మరియు ప్రాసెసింగ్ సమయాలు రాష్ట్రాల వారీగా మారుతూ ఉంటాయి. తాజా ప్రభుత్వ ఉత్తర్వులతో ధృవీకరించని అంచనాలు మరియు నమూనా నెల్లూరు కార్యాలయ వివరాలను పారదర్శకంగా ప్రదర్శన డేటా (Demo)గా గుర్తించాము.",
    answerHi:
      "सरकारी शुल्क, फ़ोटोकॉपी नियम और प्रक्रिया समय राज्य के अनुसार अलग होते हैं और समय-समय पर बदलते हैं। जिन अनुमानों या नेल्लोर नमूना कार्यालय प्रविष्टियों का ताज़ा सरकारी आदेश से सीधा सत्यापन नहीं हुआ है, उन्हें पारदर्शिता के लिए प्रदर्शन डेटा (Demo) के रूप में दर्शाया गया है।",
  },
  {
    question: "How does the Smart Document Checklist work?",
    questionTe: "స్మార్ట్ డాక్యుమెంట్ చెక్‌లిస్ట్ ఎలా పనిచేస్తుంది?",
    questionHi: "स्मार्ट डॉक्यूमेंट चेकलिस्ट कैसे काम करती है?",
    answer:
      "Select your State, District, and target Document Type to generate an interactive preparation checklist of required proofs, supporting documents, and originals to carry. Your checked progress stays locally in your browser during your session.",
    answerTe:
      "మీ రాష్ట్రం, జిల్లా మరియు పత్రం రకాన్ని ఎంచుకుంటే అవసరమైన ఆధారాలు, సహాయక పత్రాలు మరియు ఒరిజినల్స్‌తో కూడిన ఇంటరాక్టివ్ చెక్‌లిస్ట్ రూపొందుతుంది. మీ టిక్ చేసిన పురోగతి మీ బ్రౌజర్ సెషన్‌లోనే ఉంటుంది.",
    answerHi:
      "अपना राज्य, जिला और दस्तावेज़ चुनने पर आवश्यक प्रमाणपत्र, सहायक दस्तावेज़ और साथ ले जाने वाले मूल दस्तावेज़ों की एक इंटरैक्टिव चेकलिस्ट बन जाती है। आपके टिक किए गए आइटम केवल आपके ब्राउज़र सत्र में रहते हैं।",
  },
  {
    question: "Does the multilingual selector translate the interface across English, Telugu, and Hindi?",
    questionTe: "భాషా ఎంపిక బటన్ ఇంగ్లీష్, తెలుగు మరియు హిందీ భాషలలో ఇంటర్‌ఫేస్‌ను మారుస్తుందా?",
    questionHi: "क्या भाषा चयनकर्ता पूरे इंटरफ़ेस को English, తెలుగు और हिन्दी में बदलता है?",
    answer:
      "Yes! Use the EN | తెలుగు | हिन्दी language selector in the top navigation bar to switch navigation, guides, checklists, schemes, and Saathi AI across English, Telugu, and Hindi while preserving official portal names and URLs.",
    answerTe:
      "అవును! ఎగువ నావిగేషన్ బార్‌లోని EN | తెలుగు | हिन्दी బటన్ ద్వారా నావిగేషన్, గైడ్‌లు, చెక్‌లిస్ట్, పథకాలు మరియు Saathi AI ని ఇంగ్లీష్, తెలుగు, హిందీ మధ్య మార్చవచ్చు (అధికారిక పోర్టల్ పేర్లు యథాతథంగా ఉంటాయి).",
    answerHi:
      "हाँ! शीर्ष नेविगेशन बार में स्थित EN | తెలుగు | हिन्दी भाषा चयनकर्ता से आप नेविगेशन, दस्तावेज़ गाइड, चेकलिस्ट, योजनाएँ और Saathi AI को English, తెలుగు और हिन्दी में बदल सकते हैं — साथ ही आधिकारिक पोर्टल नाम और URL सटीक बने रहते हैं।",
  },
];
