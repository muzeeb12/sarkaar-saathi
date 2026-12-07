import { LifeEventItem } from "@/types/portal";

export const LIFE_EVENTS: LifeEventItem[] = [
  {
    id: "birth-of-child",
    title: "Birth of a Child",
    titleTe: "శిశు జననం",
    subtitle: "First 0–12 Months",
    subtitleTe: "మొదటి 0–12 నెలలు",
    iconName: "Baby",
    stageTag: "New Parents",
    stageTagTe: "కొత్త తల్లిదండ్రులు",
    description:
      "Register the birth within 21 days, add the child's name, and set up early identity & immunization records.",
    descriptionTe:
      "21 రోజులలోపు జననాన్ని నమోదు చేయండి, బిడ్డ పేరు చేర్చండి మరియు ప్రారంభ గుర్తింపు & టీకా రికార్డులను సిద్ధం చేయండి.",
    recommendedDocSlugs: ["birth-certificate", "aadhaar-card", "residence-certificate"],
    additionalServices: [
      "Baal Aadhaar (Blue Aadhaar for children under 5)",
      "Adding child name to Household / Ration Card",
      "Maternal & Child Immunization Card (MCP)",
    ],
    additionalServicesTe: [
      "బాల ఆధార్ (5 ఏళ్ల లోపు పిల్లల కోసం బ్లూ ఆధార్)",
      "కుటుంబ రేషన్ కార్డులో బిడ్డ పేరు చేర్చడం",
      "తల్లి మరియు శిశు టీకా కార్డు (MCP)",
    ],
  },
  {
    id: "starting-school",
    title: "Starting School",
    titleTe: "పాఠశాల ప్రవేశం",
    subtitle: "Ages 4 – 14",
    subtitleTe: "వయస్సు 4 – 14 సంవత్సరాలు",
    iconName: "Backpack",
    stageTag: "Primary Education",
    stageTagTe: "ప్రాథమిక విద్య",
    description:
      "Prepare age proof, local address, and scholarship eligibility certificates before admission season.",
    descriptionTe:
      "పాఠశాల ప్రవేశాల ముందు వయస్సు ఆధారం, స్థానిక చిరునామా మరియు స్కాలర్‌షిప్ అర్హత పత్రాలను సిద్ధం చేసుకోండి.",
    recommendedDocSlugs: ["birth-certificate", "aadhaar-card", "caste-certificate", "income-certificate"],
    additionalServices: [
      "Mandatory Aadhaar Biometric Update at Age 5",
      "State School Fee Reimbursement / RTE Eligibility",
    ],
    additionalServicesTe: [
      "5 సంవత్సరాల వయస్సులో తప్పనిసరి ఆధార్ బయోమెట్రిక్ అప్‌డేట్",
      "రాష్ట్ర పాఠశాల ఫీజు రీయింబర్స్‌మెంట్ / RTE అర్హత",
    ],
  },
  {
    id: "higher-education",
    title: "Higher Education",
    titleTe: "ఉన్నత విద్య",
    subtitle: "College & Entrance Exams",
    subtitleTe: "కళాశాల & ప్రవేశ పరీక్షలు",
    iconName: "GraduationCap",
    stageTag: "Admissions & Scholarships",
    stageTagTe: "ప్రవేశాలు & స్కాలర్‌షిప్‌లు",
    description:
      "Get reservation, EWS, local-status study certificates, and bonafide letters ready for NEET, JEE, EAPCET & NSP.",
    descriptionTe:
      "NEET, JEE, EAPCET & NSP కోసం రిజర్వేషన్, EWS, స్టడీ సర్టిఫికెట్లు మరియు బోనఫైడ్ పత్రాలను సిద్ధం చేయండి.",
    recommendedDocSlugs: [
      "study-certificate",
      "bonafide-certificate",
      "income-certificate",
      "caste-certificate",
      "ews-certificate",
      "domicile-certificate",
    ],
    additionalServices: [
      "National Scholarship Portal (NSP) Registration",
      "Mandatory Aadhaar Biometric Update at Age 15",
      "DigiLocker Academic ABC ID Creation",
    ],
    additionalServicesTe: [
      "National Scholarship Portal (NSP) నమోదు",
      "15 సంవత్సరాల వయస్సులో తప్పనిసరి ఆధార్ బయోమెట్రిక్ అప్‌డేట్",
      "DigiLocker Academic ABC ID రూపొందించడం",
    ],
  },
  {
    id: "turning-18",
    title: "Turning 18",
    titleTe: "18 సంవత్సరాలు నిండినప్పుడు",
    subtitle: "Adulthood & Civic Rights",
    subtitleTe: "పౌర హక్కులు & బాధ్యతలు",
    iconName: "Sparkles",
    stageTag: "Young Adult",
    stageTagTe: "యువ పౌరుడు",
    description:
      "Unlock voting rights, financial independence, and personal driving & travel credentials.",
    descriptionTe:
      "ఓటు హక్కు, ఆర్థిక గుర్తింపు (PAN), డ్రైవింగ్ లైసెన్స్ మరియు పాస్‌పోర్ట్ పత్రాలను పొందండి.",
    recommendedDocSlugs: ["voter-id", "pan-card", "driving-licence", "passport"],
    additionalServices: [
      "Form 6 Voter Enrollment (ECI)",
      "Instant e-PAN & Bank Account KYC",
      "Learner's Licence on Parivahan",
    ],
    additionalServicesTe: [
      "ఫారం 6 ఓటర్ నమోదు (ECI)",
      "తక్షణ e-PAN & బ్యాంక్ ఖాతా KYC",
      "Parivahan ద్వారా లెర్నర్స్ లైసెన్స్",
    ],
  },
  {
    id: "getting-a-job",
    title: "Getting a Job",
    titleTe: "ఉద్యోగ ప్రాప్తి",
    subtitle: "Career & Public Exams",
    subtitleTe: "కెరీర్ & ప్రభుత్వ పరీక్షలు",
    iconName: "Briefcase",
    stageTag: "Employment",
    stageTagTe: "ఉపాధి",
    description:
      "Assemble verified identity, tax, domicile, and reservation documents required for onboarding or UPSC/PSC.",
    descriptionTe:
      "ఉద్యోగ నియామకాలు లేదా UPSC/PSC పరీక్షల కోసం గుర్తింపు, పన్ను, స్థానికత మరియు రిజర్వేషన్ పత్రాలను సిద్ధం చేయండి.",
    recommendedDocSlugs: ["pan-card", "aadhaar-card", "domicile-certificate", "ews-certificate", "caste-certificate"],
    additionalServices: [
      "EPFO UAN & Aadhaar Seeding",
      "DigiLocker Verified Degree Transcripts",
      "Police Clearance Certificate (if required)",
    ],
    additionalServicesTe: [
      "EPFO UAN & ఆధార్ లింకింగ్",
      "DigiLocker ధృవీకరించిన డిగ్రీ పత్రాలు",
      "పోలీస్ క్లియరెన్స్ సర్టిఫికెట్ (అవసరమైతే)",
    ],
  },
  {
    id: "marriage",
    title: "Marriage",
    titleTe: "వివాహం",
    subtitle: "Legal Registration & Updates",
    subtitleTe: "చట్టపరమైన నమోదు & మార్పులు",
    iconName: "Heart",
    stageTag: "Family Milestone",
    stageTagTe: "కుటుంబ దశ",
    description:
      "Register your marriage legally and update spouse names across passports, insurance, and address records.",
    descriptionTe:
      "మీ వివాహాన్ని చట్టబద్ధంగా నమోదు చేయండి మరియు పాస్‌పోర్ట్, బీమా, చిరునామా పత్రాల్లో జీవిత భాగస్వామి పేరును చేర్చండి.",
    recommendedDocSlugs: ["marriage-certificate", "passport", "aadhaar-card", "residence-certificate"],
    additionalServices: [
      "Sub-Registrar Slot Booking for Marriage Registration",
      "Aadhaar Address Update via Head of Family (HoF)",
      "Spouse Name Addition in Passport",
    ],
    additionalServicesTe: [
      "వివాహ నమోదు కోసం సబ్-రిజిస్ట్రార్ స్లాట్ బుకింగ్",
      "కుటుంబ పెద్ద (HoF) ద్వారా ఆధార్ చిరునామా మార్పు",
      "పాస్‌పోర్ట్‌లో జీవిత భాగస్వామి పేరు చేర్చడం",
    ],
  },
  {
    id: "purchasing-property",
    title: "Purchasing Property",
    titleTe: "ఆస్తి కొనుగోలు",
    subtitle: "Land & Home Ownership",
    subtitleTe: "భూమి & ఇంటి యాజమాన్యం",
    iconName: "Home",
    stageTag: "Property & Land",
    stageTagTe: "ఆస్తి & భూమి",
    description:
      "Verify survey records, encumbrance history, and PAN compliance before executing a sale deed.",
    descriptionTe:
      "సేల్ డీడ్ రిజిస్ట్రేషన్‌కు ముందు సర్వే రికార్డులు, EC చరిత్ర మరియు PAN నిబంధనలను తనిఖీ చేయండి.",
    recommendedDocSlugs: ["land-records", "pan-card", "aadhaar-card", "residence-certificate"],
    additionalServices: [
      "Encumbrance Certificate (EC) Check",
      "Adangal / 1B ROR Verification on MeeBhoomi",
      "Post-Purchase Mutation & Pattadar Passbook Update",
    ],
    additionalServicesTe: [
      "ఎన్‌కంబ్రన్స్ సర్టిఫికెట్ (EC) పరిశీలన",
      "MeeBhoomi లో అడంగల్ / 1B ROR తనిఖీ",
      "కొనుగోలు తర్వాత మ్యుటేషన్ & పట్టాదార్ పాస్‌బుక్ అప్‌డేట్",
    ],
  },
  {
    id: "retirement",
    title: "Retirement",
    titleTe: "పదవీ విరమణ",
    subtitle: "Senior Citizen Benefits",
    subtitleTe: "సీనియర్ సిటిజన్ ప్రయోజనాలు",
    iconName: "HeartHandshake",
    stageTag: "Senior Citizens",
    stageTagTe: "సీనియర్ సిటిజన్లు",
    description:
      "Ensure uninterrupted pension payouts, senior citizen concessions, and disability or medical support.",
    descriptionTe:
      "నిరంతర పెన్షన్, సీనియర్ సిటిజన్ రాయితీలు మరియు వైద్య/దివ్యాంగ సహాయం కోసం పత్రాలను సిద్ధం చేయండి.",
    recommendedDocSlugs: ["aadhaar-card", "pan-card", "income-certificate", "disability-certificate"],
    additionalServices: [
      "Jeevan Pramaan (Digital Life Certificate)",
      "Senior Citizen Savings & Pension KYC",
      "State Social Security Pension Verification",
    ],
    additionalServicesTe: [
      "జీవన్ ప్రమాణ్ (డిజిటల్ లైఫ్ సర్టిఫికెట్)",
      "సీనియర్ సిటిజన్ పొదుపు & పెన్షన్ KYC",
      "రాష్ట్ర సామాజిక భద్రతా పెన్షన్ పరిశీలన",
    ],
  },
  {
    id: "death-in-family",
    title: "Death in the Family",
    titleTe: "కుటుంబంలో మరణం",
    subtitle: "Legal & Succession Steps",
    subtitleTe: "చట్టపరమైన & వారసత్వ చర్యలు",
    iconName: "FileHeart",
    stageTag: "Compassionate Guide",
    stageTagTe: "సహాయక మార్గదర్శి",
    description:
      "Step-by-step guidance for obtaining the Death Certificate, Legal Heir Certificate, and settling accounts.",
    descriptionTe:
      "మరణ ధృవీకరణ పత్రం, వారసుల ధృవీకరణ పత్రం పొందడానికి మరియు ఖాతాలను పరిష్కరించడానికి దశలవారీ మార్గదర్శి.",
    recommendedDocSlugs: ["death-certificate", "legal-heir-certificate", "land-records"],
    additionalServices: [
      "Family Member / Legal Heir Application at MeeSeva",
      "EPFO / Insurance / Family Pension Claim Filing",
      "Property & Bank Account Transmission",
    ],
    additionalServicesTe: [
      "MeeSeva లో కుటుంబ సభ్యుల / వారసుల దరఖాస్తు",
      "EPFO / బీమా / కుటుంబ పెన్షన్ క్లెయిమ్ దాఖలు",
      "ఆస్తి & బ్యాంక్ ఖాతా బదిలీ",
    ],
  },
];
