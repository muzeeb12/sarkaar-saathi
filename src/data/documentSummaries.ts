import { DocumentSummary } from "@/types/portal";

export const DOCUMENT_SUMMARIES: DocumentSummary[] = [
  {
    slug: "income-certificate",
    name: "Income Certificate",
    nameTe: "ఆదాయ ధృవీకరణ పత్రం",
    shortDescription:
      "Official proof of annual family income issued by state revenue authorities for scholarships and welfare schemes.",
    shortDescriptionTe:
      "స్కాలర్‌షిప్‌లు మరియు సంక్షేమ పథకాల కోసం రాష్ట్ర రెవెన్యూ అధికారులు జారీ చేసే వార్షిక కుటుంబ ఆదాయ ధృవీకరణ పత్రం.",
    category: "income-financial",
    categoryLabel: "Income & Financial",
    categoryLabelTe: "ఆదాయం & ఆర్థికం",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Mandal Revenue Officer (State Revenue Department)",
    issuingAuthorityTe: "తహసీల్దార్ / మండల రెవెన్యూ అధికారి (రాష్ట్ర రెవెన్యూ శాఖ)",
  },
  {
    slug: "caste-certificate",
    name: "Caste Certificate",
    nameTe: "కుల ధృవీకరణ పత్రం",
    shortDescription:
      "Community certificate verifying SC, ST, BC, or OBC status for educational reservations and welfare benefits.",
    shortDescriptionTe:
      "విద్య, ఉద్యోగ రిజర్వేషన్లు మరియు సంక్షేమ ప్రయోజనాల కోసం SC, ST, BC లేదా OBC స్థితిని ధృవీకరించే పత్రం.",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    categoryLabelTe: "కులం & రిజర్వేషన్",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (RDO)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ డివిజనల్ అధికారి (RDO)",
  },
  {
    slug: "ews-certificate",
    name: "EWS Certificate",
    nameTe: "EWS ధృవీకరణ పత్రం",
    shortDescription:
      "Economically Weaker Section income & asset certificate for 10% reservation in education and central/state jobs.",
    shortDescriptionTe:
      "విద్య మరియు ఉద్యోగాలలో 10% రిజర్వేషన్ కోసం ఆర్థికంగా వెనుకబడిన వర్గాల (EWS) ధృవీకరణ పత్రం.",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    categoryLabelTe: "కులం & రిజర్వేషన్",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Officer (Not below the rank of Tahsildar)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ అధికారి (తహసీల్దార్ స్థాయికి తగ్గకుండా)",
  },
  {
    slug: "birth-certificate",
    name: "Birth Certificate",
    nameTe: "జనన ధృవీకరణ పత్రం",
    shortDescription:
      "Vital civil registration record certifying date, time, and place of birth issued by municipal or panchayat registrars.",
    shortDescriptionTe:
      "పుట్టిన తేదీ, సమయం మరియు స్థలాన్ని ధృవీకరించే మున్సిపల్ లేదా పంచాయతీ జనన ధృవీకరణ పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Registrar of Births & Deaths (Municipal Corporation / Gram Panchayat)",
    issuingAuthorityTe: "జనన & మరణాల రిజిస్ట్రార్ (మున్సిపల్ కార్పొరేషన్ / గ్రామ పంచాయతీ)",
  },
  {
    slug: "aadhaar-card",
    name: "Aadhaar Card",
    nameTe: "ఆధార్ కార్డ్",
    shortDescription:
      "12-digit unique biometric and demographic identity number issued by UIDAI for residents of India.",
    shortDescriptionTe:
      "భారత నివాసితుల కోసం UIDAI జారీ చేసే 12-అంకెల ప్రత్యేక బయోమెట్రిక్ మరియు డెమోగ్రాఫిక్ గుర్తింపు సంఖ్య.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Unique Identification Authority of India (UIDAI)",
    issuingAuthorityTe: "భారత విశిష్ట గుర్తింపు ప్రాధికార సంస్థ (UIDAI)",
  },
  {
    slug: "pan-card",
    name: "PAN Card",
    nameTe: "పాన్ కార్డ్",
    shortDescription:
      "10-character alphanumeric Permanent Account Number issued by the Income Tax Department for financial & tax records.",
    shortDescriptionTe:
      "ఆర్థిక మరియు పన్ను లావాదేవీల కోసం ఆదాయపు పన్ను శాఖ జారీ చేసే 10-అక్షరాల శాశ్వత ఖాతా సంఖ్య.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    mode: "Online",
    popular: true,
    issuingAuthority: "Income Tax Department (via Protean / UTIITSL)",
    issuingAuthorityTe: "ఆదాయపు పన్ను శాఖ (Protean / UTIITSL ద్వారా)",
  },
  {
    slug: "voter-id",
    name: "Voter ID (EPIC)",
    nameTe: "ఓటర్ ఐడి (EPIC)",
    shortDescription:
      "Electors Photo Identity Card issued by the Election Commission of India for citizens aged 18+.",
    shortDescriptionTe:
      "18 సంవత్సరాలు నిండిన పౌరులకు భారత ఎన్నికల సంఘం జారీ చేసే ఓటర్ ఫోటో గుర్తింపు కార్డు.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    mode: "Online",
    issuingAuthority: "Election Commission of India (ECI)",
    issuingAuthorityTe: "భారత ఎన్నికల సంఘం (ECI)",
  },
  {
    slug: "death-certificate",
    name: "Death Certificate",
    nameTe: "మరణ ధృవీకరణ పత్రం",
    shortDescription:
      "Official civil record certifying date, place, and cause of death for legal, pension, and property settlement.",
    shortDescriptionTe:
      "చట్టపరమైన, పెన్షన్ మరియు ఆస్తి వారసత్వ అవసరాల కోసం మరణాన్ని ధృవీకరించే అధికారిక పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    mode: "Partially Online",
    issuingAuthority: "Registrar of Births & Deaths (Municipality / Gram Panchayat)",
    issuingAuthorityTe: "జనన & మరణాల రిజిస్ట్రార్ (మున్సిపాలిటీ / గ్రామ పంచాయతీ)",
  },
  {
    slug: "residence-certificate",
    name: "Residence Certificate",
    nameTe: "నివాస ధృవీకరణ పత్రం",
    shortDescription:
      "Official proof confirming a citizen's current or local residential address within a mandal or district.",
    shortDescriptionTe:
      "ఒక మండలం లేదా జిల్లాలో పౌరుడి నివాస చిరునామాను ధృవీకరించే అధికారిక పత్రం.",
    category: "property-land",
    categoryLabel: "Property & Land",
    categoryLabelTe: "ఆస్తి & భూమి",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Mandal Revenue Officer",
    issuingAuthorityTe: "తహసీల్దార్ / మండల రెవెన్యూ అధికారి",
  },
  {
    slug: "domicile-certificate",
    name: "Domicile Certificate",
    nameTe: "డొమిసైల్ (స్థానికత) ధృవీకరణ పత్రం",
    shortDescription:
      "Certifies permanent state residency for state-quota university admissions and state government jobs.",
    shortDescriptionTe:
      "రాష్ట్ర కోటా విద్యా ప్రవేశాలు మరియు ప్రభుత్వ ఉద్యోగాల కోసం శాశ్వత నివాస అర్హతను ధృవీకరించే పత్రం.",
    category: "employment",
    categoryLabel: "Employment",
    categoryLabelTe: "ఉపాధి",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Sub-Divisional Magistrate",
    issuingAuthorityTe: "తహసీల్దార్ / సబ్-డివిజనల్ మేజిస్ట్రేట్",
  },
  {
    slug: "marriage-certificate",
    name: "Marriage Certificate",
    nameTe: "వివాహ ధృవీకరణ పత్రం",
    shortDescription:
      "Legal proof of marriage registration required for passports, joint bank accounts, spouse visas, and legal claims.",
    shortDescriptionTe:
      "పాస్‌పోర్ట్, జాయింట్ బ్యాంక్ ఖాతాలు మరియు వీసా అవసరాల కోసం వివాహాన్ని చట్టబద్ధంగా ధృవీకరించే పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    mode: "Partially Online",
    issuingAuthority: "Sub-Registrar Office / Municipal Marriage Registrar",
    issuingAuthorityTe: "సబ్-రిజిస్ట్రార్ కార్యాలయం / మున్సిపల్ వివాహ రిజిస్ట్రార్",
  },
  {
    slug: "driving-licence",
    name: "Driving Licence",
    nameTe: "డ్రైవింగ్ లైసెన్స్",
    shortDescription:
      "Official permit issued by the Regional Transport Office (RTO) via Sarathi Parivahan to drive motor vehicles.",
    shortDescriptionTe:
      "వాహనాలు నడపడానికి ప్రాంతీయ రవాణా కార్యాలయం (RTO) జారీ చేసే అధికారిక అనుమతి పత్రం.",
    category: "transport",
    categoryLabel: "Transport",
    categoryLabelTe: "రవాణా",
    mode: "Partially Online",
    issuingAuthority: "Regional Transport Office (RTO) / Ministry of Road Transport",
    issuingAuthorityTe: "ప్రాంతీయ రవాణా కార్యాలయం (RTO)",
  },
  {
    slug: "passport",
    name: "Indian Passport",
    nameTe: "భారతీయ పాస్‌పోర్ట్",
    shortDescription:
      "Official international travel document and citizenship verification issued by the Ministry of External Affairs.",
    shortDescriptionTe:
      "విదేశీ ప్రయాణం మరియు పౌరసత్వ గుర్తింపు కోసం విదేశాంగ మంత్రిత్వ శాఖ జారీ చేసే అధికారిక పాస్‌పోర్ట్.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    mode: "Partially Online",
    issuingAuthority: "Ministry of External Affairs (Passport Seva)",
    issuingAuthorityTe: "విదేశాంగ మంత్రిత్వ శాఖ (Passport Seva)",
  },
  {
    slug: "legal-heir-certificate",
    name: "Legal Heir Certificate",
    nameTe: "చట్టపరమైన వారసుల ధృవీకరణ పత్రం",
    shortDescription:
      "Family Member / Legal Heir certificate establishing rightful successors after a family member's demise.",
    shortDescriptionTe:
      "కుటుంబ సభ్యుని మరణానంతరం చట్టపరమైన వారసులను నిర్ధారించే కుటుంబ సభ్యుల ధృవీకరణ పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (or Civil Court for Succession)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ డివిజనల్ అధికారి",
  },
  {
    slug: "disability-certificate",
    name: "Disability Certificate (UDID)",
    nameTe: "దివ్యాంగుల గుర్తింపు పత్రం (UDID)",
    shortDescription:
      "Unique Disability ID and medical disability assessment certificate for pensions, concessions, and reservations.",
    shortDescriptionTe:
      "పెన్షన్లు, రాయితీలు మరియు రిజర్వేషన్ల కోసం ప్రత్యేక దివ్యాంగుల గుర్తింపు (UDID) ధృవీకరణ పత్రం.",
    category: "senior-citizens",
    categoryLabel: "Senior Citizens",
    categoryLabelTe: "సీనియర్ సిటిజన్లు",
    mode: "Partially Online",
    issuingAuthority: "Chief Medical Officer / District Medical Board (Swavlamban)",
    issuingAuthorityTe: "చీఫ్ మెడికల్ ఆఫీసర్ / జిల్లా మెడికల్ బోర్డు (Swavlamban)",
  },
  {
    slug: "study-certificate",
    name: "Study Certificate",
    nameTe: "స్టడీ (విద్యార్థి) ధృవీకరణ పత్రం",
    shortDescription:
      "School or college certificate verifying academic years studied in a particular district or local area.",
    shortDescriptionTe:
      "ఒక జిల్లా లేదా ప్రాంతంలో చదివిన విద్యా సంవత్సరాలను ధృవీకరించే పాఠశాల/కళాశాల పత్రం.",
    category: "education",
    categoryLabel: "Education",
    categoryLabelTe: "విద్య",
    mode: "Offline",
    issuingAuthority: "Headmaster / Principal of Recognized School or College",
    issuingAuthorityTe: "గుర్తింపు పొందిన పాఠశాల ప్రధానోపాధ్యాయుడు / కళాశాల ప్రిన్సిపాల్",
  },
  {
    slug: "bonafide-certificate",
    name: "Bonafide Certificate",
    nameTe: "బోనఫైడ్ ధృవీకరణ పత్రం",
    shortDescription:
      "Official letter proving current active enrollment as a genuine student or employee of an institution.",
    shortDescriptionTe:
      "విద్యార్థి ప్రస్తుతం విద్యాసంస్థలో చదువుతున్నట్లు ధృవీకరించే అధికారిక బోనఫైడ్ పత్రం.",
    category: "education",
    categoryLabel: "Education",
    categoryLabelTe: "విద్య",
    mode: "Partially Online",
    issuingAuthority: "School, College, or University Registrar / Principal",
    issuingAuthorityTe: "పాఠశాల, కళాశాల లేదా విశ్వవిద్యాలయ ప్రిన్సిపాల్ / రిజిస్ట్రార్",
  },
  {
    slug: "land-records",
    name: "Land Records (Adangal / 1B / ROR)",
    nameTe: "భూమి రికార్డులు (అడంగల్ / 1B / ROR)",
    shortDescription:
      "Official agricultural and land ownership extracts (Adangal, Pahani, 1B ROR) maintained by Revenue Departments.",
    shortDescriptionTe:
      "రెవెన్యూ శాఖ నిర్వహించే భూమి యాజమాన్య మరియు సాగు రికార్డులు (అడంగల్ / 1B).",
    category: "property-land",
    categoryLabel: "Property & Land",
    categoryLabelTe: "ఆస్తి & భూమి",
    mode: "Online",
    issuingAuthority: "State Revenue Department (MRO / Tahsildar)",
    issuingAuthorityTe: "రాష్ట్ర రెవెన్యూ శాఖ (MRO / తహసీల్దార్)",
  },
];

export const QUICK_ACCESS_SLUGS = [
  "aadhaar-card",
  "pan-card",
  "income-certificate",
  "caste-certificate",
  "ews-certificate",
  "birth-certificate",
];

export function getDocumentSummaryBySlug(slug: string): DocumentSummary | undefined {
  return DOCUMENT_SUMMARIES.find((doc) => doc.slug === slug);
}
