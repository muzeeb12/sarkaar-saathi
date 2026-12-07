import { DocumentFAQ, PortalLink } from "@/types/portal";

export const OFFICIAL_PORTALS: PortalLink[] = [
  {
    name: "myAadhaar — UIDAI Portal",
    shortName: "UIDAI",
    url: "https://myaadhaar.uidai.gov.in/",
    description: "Download e-Aadhaar, check update status, order PVC card, and locate Aadhaar Seva Kendras.",
    descriptionTe: "e-ఆధార్ డౌన్‌లోడ్, అప్‌డేట్ స్థితి పరిశీలన, PVC కార్డ్ ఆర్డర్ మరియు ఆధార్ సేవా కేంద్రాల శోధన.",
    category: "Identity",
    categoryTe: "గుర్తింపు",
  },
  {
    name: "Income Tax e-Filing Portal",
    shortName: "Income Tax",
    url: "https://www.incometax.gov.in/",
    description: "Generate Instant e-PAN, link PAN with Aadhaar, and verify tax filings.",
    descriptionTe: "తక్షణ e-PAN పొందండి, పాన్‌ను ఆధార్‌తో లింక్ చేయండి మరియు పన్ను వివరాలు తనిఖీ చేయండి.",
    category: "Financial",
    categoryTe: "ఆర్థికం",
  },
  {
    name: "ECI Voters' Service Portal",
    shortName: "Voters ECI",
    url: "https://voters.eci.gov.in/",
    description: "Submit Form 6 for new Voter ID, track EPIC status, and download digital e-EPIC.",
    descriptionTe: "కొత్త ఓటర్ ఐడి కోసం ఫారం 6 సమర్పించండి, EPIC స్థితి మరియు డిజిటల్ e-EPIC డౌన్‌లోడ్ చేయండి.",
    category: "Citizenship",
    categoryTe: "పౌరసత్వం",
  },
  {
    name: "Passport Seva India",
    shortName: "Passport Seva",
    url: "https://www.passportindia.gov.in/",
    description: "Apply for fresh or re-issue passports and book Passport Seva Kendra (PSK) slots.",
    descriptionTe: "కొత్త లేదా రీ-ఇష్యూ పాస్‌పోర్ట్ దరఖాస్తు మరియు పాస్‌పోర్ట్ సేవా కేంద్రం (PSK) స్లాట్ బుకింగ్.",
    category: "Travel & ID",
    categoryTe: "ప్రయాణం & ID",
  },
  {
    name: "DigiLocker",
    shortName: "DigiLocker",
    url: "https://www.digilocker.gov.in/",
    description: "Access legally valid digital copies of Aadhaar, Driving Licence, PAN, and academic marksheets.",
    descriptionTe: "ఆధార్, డ్రైవింగ్ లైసెన్స్, పాన్ మరియు విద్యా మార్క్‌షీట్ల చట్టబద్ధమైన డిజిటల్ కాపీలను పొందండి.",
    category: "Digital Vault",
    categoryTe: "డిజిటల్ వాల్ట్",
  },
  {
    name: "Parivahan Sewa",
    shortName: "Parivahan",
    url: "https://parivahan.gov.in/",
    description: "Apply for Learner's Licence, Driving Licence, and Vehicle RC services via Sarathi & Vahan.",
    descriptionTe: "Sarathi & Vahan ద్వారా లెర్నర్స్ లైసెన్స్, డ్రైవింగ్ లైసెన్స్ మరియు వాహన RC సేవలకు దరఖాస్తు చేయండి.",
    category: "Transport",
    categoryTe: "రవాణా",
  },
  {
    name: "AP MeeSeva Citizen Portal",
    shortName: "AP MeeSeva",
    url: "https://ap.meeseva.gov.in/",
    description: "Official Andhra Pradesh portal for Income, Caste, EWS, Residence, and revenue services.",
    descriptionTe: "ఆదాయం, కులం, EWS, నివాసం మరియు రెవెన్యూ సేవల కోసం ఆంధ్రప్రదేశ్ అధికారిక పోర్టల్.",
    category: "State Services",
    categoryTe: "రాష్ట్ర సేవలు",
  },
  {
    name: "UMANG Unified Mobile App",
    shortName: "UMANG",
    url: "https://web.umang.gov.in/",
    description: "Single government app hosting EPFO, DigiLocker, Scholarships, and state civic services.",
    descriptionTe: "EPFO, DigiLocker, స్కాలర్‌షిప్‌లు మరియు రాష్ట్ర పౌర సేవలను అందించే ఏకీకృత ప్రభుత్వ యాప్.",
    category: "Unified Portal",
    categoryTe: "ఏకీకృత పోర్టల్",
  },
];

export const GENERAL_FAQS: DocumentFAQ[] = [
  {
    question: "Is Sarkaar Saathi an official Government of India website?",
    questionTe: "Sarkaar Saathi భారత ప్రభుత్వ అధికారిక వెబ్‌సైట్‌నా?",
    answer:
      "No. Sarkaar Saathi is an independent frontend demonstration prototype created to showcase how citizen documentation guidance can be unified in one modern interface. We have no government affiliation and never collect Aadhaar, PAN, or personal credentials.",
    answerTe:
      "కాదు. Sarkaar Saathi అనేది పౌరులకు అవసరమైన పత్రాల సమాచారాన్ని ఒకే వేదికపై సులభంగా అందించడానికి రూపొందించిన స్వతంత్ర ప్రోటోటైప్ మాత్రమే. దీనికి ప్రభుత్వంతో ఎలాంటి అనుబంధం లేదు మరియు మేము ఆధార్, పాన్ లేదా వ్యక్తిగత వివరాలను సేకరించము.",
  },
  {
    question: "Can I apply for or download certificates directly on Sarkaar Saathi?",
    questionTe: "నేను Sarkaar Saathi లోనే నేరుగా సర్టిఫికెట్ల కోసం దరఖాస్తు చేయవచ్చా లేదా డౌన్‌లోడ్ చేయవచ్చా?",
    answer:
      "No. You cannot submit government applications or obtain certificates through this prototype. Each document guide provides step-by-step preparation info and links out to verified official government portals (such as UIDAI, ECI, Passport Seva, or State MeeSeva).",
    answerTe:
      "లేదు. ఈ ప్రోటోటైప్ ద్వారా మీరు ప్రభుత్వ దరఖాస్తులను సమర్పించలేరు లేదా సర్టిఫికెట్లను పొందలేరు. ప్రతి మార్గదర్శి దశలవారీ సమాచారాన్ని అందిస్తుంది మరియు UIDAI, ECI, Passport Seva లేదా రాష్ట్ర MeeSeva వంటి అధికారిక పోర్టల్‌లకు లింక్ చేస్తుంది.",
  },
  {
    question: "Why are some fees, processing times, and office addresses labeled 'Demonstration Data'?",
    questionTe: "కొన్ని రుసుములు, ప్రాసెసింగ్ సమయాలు మరియు కార్యాలయ చిరునామాలకు 'ప్రదర్శన డేటా' అని ఎందుకు ఉంది?",
    answer:
      "Statutory fees, photocopy requirements, and processing timelines differ across Indian states and change periodically. Whenever an exact figure or sample Nellore office entry has not been live-verified against a current government notification, we transparently mark it as Demonstration Data.",
    answerTe:
      "ప్రభుత్వ రుసుములు, ఫోటోకాపీ నిబంధనలు మరియు ప్రాసెసింగ్ సమయాలు రాష్ట్రాల వారీగా మారుతూ ఉంటాయి. తాజా ప్రభుత్వ ఉత్తర్వులతో ధృవీకరించని అంచనాలు మరియు నమూనా నెల్లూరు కార్యాలయ వివరాలను పారదర్శకంగా ప్రదర్శన డేటా (Demo)గా గుర్తించాము.",
  },
  {
    question: "How does the Smart Document Checklist work?",
    questionTe: "స్మార్ట్ డాక్యుమెంట్ చెక్‌లిస్ట్ ఎలా పనిచేస్తుంది?",
    answer:
      "Select your State, District, and target Document Type to generate an interactive preparation checklist of required proofs, supporting documents, and originals to carry. Your checked progress stays locally in your browser during your session.",
    answerTe:
      "మీ రాష్ట్రం, జిల్లా మరియు పత్రం రకాన్ని ఎంచుకుంటే అవసరమైన ఆధారాలు, సహాయక పత్రాలు మరియు ఒరిజినల్స్‌తో కూడిన ఇంటరాక్టివ్ చెక్‌లిస్ట్ రూపొందుతుంది. మీ టిక్ చేసిన పురోగతి మీ బ్రౌజర్ సెషన్‌లోనే ఉంటుంది.",
  },
  {
    question: "Does the Telugu language switch translate the interface?",
    questionTe: "తెలుగు భాషా బటన్ మొత్తం ఇంటర్‌ఫేస్‌ను అనువదిస్తుందా?",
    answer:
      "Yes! Use the EN | తెలుగు toggle in the top navigation bar to switch interface labels, navigation, document directory, office locator, checklist, modal, and footer between English and Telugu while preserving official portal names.",
    answerTe:
      "అవును! ఎగువ నావిగేషన్ బార్‌లోని EN | తెలుగు బటన్ ద్వారా నావిగేషన్, పత్రాల డైరెక్టరీ, కార్యాలయాల శోధన, చెక్‌లిస్ట్, మోడల్ మరియు ఫుటర్‌ను ఇంగ్లీష్ మరియు తెలుగు మధ్య మార్చవచ్చు (అధికారిక పోర్టల్ పేర్లు మరియు URLలు యథాతథంగా ఉంటాయి).",
  },
];
