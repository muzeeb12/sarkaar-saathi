import { getChecklistTemplateBySlug } from "@/data/checklists";
import { getDocumentBySlug } from "@/data/documents";
import { getDocumentLifecycleBySlug } from "@/data/documentUpdates";
import { getUpdateOptionHi } from "@/data/documentUpdatesHi";
import { getSchemeBySlug, SCHEMES } from "@/data/schemes";
import { SCHEMES_HI } from "@/data/schemesHi";
import { pickLocalized } from "@/lib/i18n";
import { detectSearchIntent, structuredCitizenSearch } from "@/lib/smartSearch";
import {
  DocumentGuide,
  DocumentLifecycleBundle,
  DocumentUpdateOption,
  Language,
  LifecycleOperation,
  SearchIntentCategory,
} from "@/types/portal";
import { GovernmentScheme } from "@/types/schemes";
import {
  SaathiChatTurn,
  SaathiSourceCitation,
  SaathiSuggestedAction,
  SaathiVerificationStatus,
} from "@/types/saathiAi";

export type QuestionFocus =
  | "update"
  | "eligibility"
  | "documents"
  | "fees-timeline"
  | "status"
  | "lost-damaged"
  | "download"
  | "steps"
  | "limits"
  | "overview";

export interface RetrievedKnowledgeContext {
  supported: boolean;
  capabilityHelp?: boolean;
  clarificationNeeded?: boolean;
  isFollowUp: boolean;
  focus: QuestionFocus;
  detectedIntent: SearchIntentCategory | null;
  document?: DocumentGuide;
  lifecycle?: DocumentLifecycleBundle;
  updateOption?: DocumentUpdateOption;
  lifecycleOperation?: LifecycleOperation;
  matchedSchemes?: GovernmentScheme[];
  hasChecklist: boolean;
  verificationStatus: SaathiVerificationStatus;
  verificationNote: string;
  sources: SaathiSourceCitation[];
  suggestedActions: SaathiSuggestedAction[];
  promptContextText: string;
}

const DOC_KEYWORD_MAP: Array<{ slug: string; terms: string[] }> = [
  { slug: "aadhaar-card", terms: ["aadhaar", "aadhar", "uidai", "e-aadhaar", "eaadhaar", "ఆధార్", "आधार", "यूआईडीएआई", "ई-आधार"] },
  { slug: "pan-card", terms: ["pan card", "pan", "e-pan", "epan", "protean", "utiitsl", "పాన్", "पैन कार्ड", "पैन", "ई-पैन"] },
  { slug: "voter-id", terms: ["voter", "epic", "e-epic", "election", "eci", "ఓటర్", "वोटर", "मतदाता", "निर्वाचन"] },
  { slug: "driving-licence", terms: ["driving", "licence", "license", "dl", "parivahan", "sarathi", "డ్రైవింగ్", "ड्राइविंग", "लाइसेंस", "डीएल", "सारथी"] },
  { slug: "passport", terms: ["passport", "psk", "popsk", "పాస్‌పోర్ట్", "పాస్పోర్ట్", "पासपोर्ट"] },
  { slug: "birth-certificate", terms: ["birth certificate", "birth", "crs birth", "జనన", "जन्म प्रमाणपत्र", "जन्म प्रमाण", "जन्म"] },
  { slug: "death-certificate", terms: ["death certificate", "death", "మరణ", "मृत्यु प्रमाणपत्र", "मृत्यु प्रमाण", "मृत्यु"] },
  { slug: "income-certificate", terms: ["income certificate", "income", "ఆదాయ", "आय प्रमाणपत्र", "आय प्रमाण", "आय"] },
  { slug: "caste-certificate", terms: ["caste certificate", "caste", "community certificate", "sc st obc", "కుల", "जाति प्रमाणपत्र", "जाति प्रमाण", "जाति"] },
  { slug: "ews-certificate", terms: ["ews", "economically weaker", "ఇడబ్ల్యుఎస్", "ईडब्ल्यूएस", "आर्थिक रूप से कमजोर"] },
  { slug: "residence-certificate", terms: ["residence certificate", "residence", "nativity", "ration card", "నివాస", "రేషన్", "निवास प्रमाणपत्र", "निवास प्रमाण", "निवास", "राशन"] },
  { slug: "domicile-certificate", terms: ["domicile", "డొమిసైల్", "डोमिसाइल", "अधिवास"] },
  { slug: "marriage-certificate", terms: ["marriage certificate", "marriage", "వివాహ", "विवाह प्रमाणपत्र", "विवाह", "शादी"] },
  { slug: "legal-heir-certificate", terms: ["legal heir", "family member certificate", "succession", "వారసత్వ", "कानूनी उत्तराधिकारी", "उत्तराधिकारी", "वारिस", "परिवार सदस्य"] },
  { slug: "disability-certificate", terms: ["disability", "udid", "swavlamban", "divyang", "వైకల్య", "दिव्यांग", "विकलांग", "यूडीआईडी"] },
  { slug: "study-certificate", terms: ["study certificate", "స్టడీ", "अध्ययन प्रमाणपत्र", "स्टडी सर्टिफिकेट"] },
  { slug: "bonafide-certificate", terms: ["bonafide", "బోనఫైడ్", "बोनाफाइड"] },
  { slug: "land-records", terms: ["land record", "1b", "adangal", "pahani", "ror", "meebhoomi", "mutation", "khata", "భూమి", "అడంగల్", "भूमि रिकॉर्ड", "भूलेख", "खतौनी", "खसरा", "म्यूटेशन", "दाखिल-खारिज", "जमीन"] },
];

export function detectQuestionFocus(query: string): QuestionFocus {
  const q = query.toLowerCase();
  if (/\b(?:eligib\w*|who can|qualif\w*|criteria)\b|అర్హత|అర్హుల|पात्रता|पात्र|योग्य|मापदंड/i.test(q)) {
    return "eligibility";
  }
  if (/\b(?:documents?|proofs?|papers|carry|originals)\b|పత్రాలు|ఆధారాలు|दस्तावेज|कागज|कागजात|प्रमाण/i.test(q)) {
    return "documents";
  }
  if (/\b(?:limit\w*|maximum|how many times|lifetime|restriction\w*|window)\b|పరిమితి|ఎన్ని సార్లు|सीमा|अधिकतम|कितनी बार|प्रतिबंध/i.test(q)) {
    return "limits";
  }
  if (/\b(?:fees?|cost\w*|charges?|time|days|long|duration|processing)\b|రుసుము|ఫీజు|రోజులు|సమయం|शुल्क|फीस|लागत|दिन|समय/i.test(q)) {
    return "fees-timeline";
  }
  if (/\b(?:status|track\w*|check|verif\w*|authenticity)\b|స్థితి|ట్రాక్|स्थिति|स्टेटस|ट्रैक|जांच/i.test(q)) {
    return "status";
  }
  if (/\b(?:lost|missing|stolen|damaged|duplicate|reprint)\b|పోయిన|పాడైన|खो|खोया|गुम|चोरी|क्षतिग्रस्त|खराब|डुप्लीकेट|नकली/i.test(q)) {
    return "lost-damaged";
  }
  if (/\b(?:download|pdf|e-aadhaar|e-pan|e-epic|digilocker)\b|డౌన్‌లోడ్|डाउनलोड|पीडीएफ/i.test(q)) {
    return "download";
  }
  if (/\b(?:change|update|correct\w*|mistake\w*|spelling|photo\w*|mobile|phone|address|name|dob|gender|email|biometric\w*|renew\w*)\b|మార్పు|మార్చు|అప్‌డేట్|సవరణ|बदल|अपडेट|सुधार|गलत|नवीनीकरण|पता|नाम|मोबाइल|फोटो|जन्मतिथि/i.test(q)) {
    return "update";
  }
  if (/\b(?:how|apply|steps?|procedure|process|online|offline)\b|దరఖాస్తు|విధానం|कैसे|आवेदन|प्रक्रिया|ऑनलाइन|ऑफलाइन/i.test(q)) {
    return "steps";
  }
  return "overview";
}

function findExplicitDocSlugInText(text: string): string | undefined {
  const lower = text.toLowerCase();
  for (const item of DOC_KEYWORD_MAP) {
    for (const term of item.terms) {
      if (term.length <= 3) {
        const re = new RegExp(`\\b${term}\\b`, "i");
        if (re.test(lower)) return item.slug;
      } else if (lower.includes(term)) {
        return item.slug;
      }
    }
  }
  return undefined;
}

function normalizeIndicText(text: string): string {
  return text.normalize("NFD").replace(/\u093C/g, "").normalize("NFC").toLowerCase();
}

function findBestUpdateOption(
  query: string,
  bundle?: DocumentLifecycleBundle
): DocumentUpdateOption | undefined {
  if (!bundle) return undefined;
  const qLower = normalizeIndicText(query);
  const qTokens = qLower
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  let bestOption: DocumentUpdateOption | undefined;
  let bestScore = 0;

  for (const opt of bundle.updateOptions) {
    const optHi = getUpdateOptionHi(bundle.docSlug, opt.id);
    const optHiTitle = optHi ? normalizeIndicText(optHi.title) : "";
    const optHiShort = optHi ? normalizeIndicText(optHi.shortTag) : "";
    const searchable = normalizeIndicText(
      `${opt.id} ${opt.title} ${opt.titleTe} ${optHiTitle} ${optHiShort} ${opt.keywords.join(" ")}`
    );
    let score = 0;

    if (searchable.includes(qLower) && qLower.length >= 4) {
      score += 30;
    }

    for (const kw of opt.keywords) {
      const kwLower = normalizeIndicText(kw);
      if (qLower.includes(kwLower)) {
        score += 24;
      } else {
        const kwTokens = kwLower.split(/\s+/);
        for (const t of qTokens) {
          if (kwTokens.includes(t)) score += 7;
        }
      }
    }

    for (const t of qTokens) {
      if (opt.id === t || opt.id.includes(t)) score += 12;
      if (opt.title.toLowerCase().includes(t)) score += 8;
      if (opt.titleTe.toLowerCase().includes(t)) score += 12;
      if (optHiTitle.includes(t)) score += 12;
      if (optHiShort.includes(t)) score += 8;
    }

    if (score > bestScore) {
      bestScore = score;
      bestOption = opt;
    }
  }

  return bestScore >= 12 ? bestOption : undefined;
}

function findBestLifecycleOperation(
  query: string,
  focus: QuestionFocus,
  bundle?: DocumentLifecycleBundle
): LifecycleOperation | undefined {
  if (!bundle) return undefined;
  const qLower = query.toLowerCase();

  if (focus === "status") {
    return (
      bundle.operations.find((op) => op.id === "check-status") ??
      bundle.operations.find((op) => op.id === "verify-authenticity")
    );
  }
  if (focus === "download") {
    return bundle.operations.find((op) => op.id === "download");
  }
  if (focus === "lost-damaged") {
    return (
      bundle.operations.find((op) => op.id === "replace-lost") ??
      bundle.operations.find((op) => op.id === "replace-damaged")
    );
  }
  if (
    qLower.includes("renew") ||
    qLower.includes("expired") ||
    qLower.includes("नवीनीकरण") ||
    qLower.includes("పునరుద్ధరణ") ||
    qLower.includes("గడువు")
  ) {
    return bundle.operations.find((op) => op.id === "renew");
  }
  if (
    qLower.includes("apply") ||
    qLower.includes("new") ||
    qLower.includes("आवेदन") ||
    qLower.includes("नया") ||
    qLower.includes("దరఖాస్తు") ||
    qLower.includes("కొత్త")
  ) {
    return bundle.operations.find((op) => op.id === "apply-new");
  }
  return undefined;
}

function resolveConversationContext(
  history: SaathiChatTurn[],
  contextDocSlug?: string
): { docSlug?: string; updateId?: string } {
  for (let i = history.length - 1; i >= 0; i--) {
    const turn = history[i];
    if (turn.docSlug && getDocumentBySlug(turn.docSlug)) {
      return { docSlug: turn.docSlug, updateId: turn.updateId };
    }
    const mentionedSlug = findExplicitDocSlugInText(turn.content);
    if (mentionedSlug) {
      return { docSlug: mentionedSlug };
    }
  }
  if (contextDocSlug && getDocumentBySlug(contextDocSlug)) {
    return { docSlug: contextDocSlug };
  }
  return {};
}

const SCHEME_TRIGGER_REGEX =
  /\b(schemes?|yojana|scholarships?|housing assistance|subsid(?:y|ies)|pensions?|pm[\s-]?kisan|ayushman|pm[\s-]?jay|annadata|thalliki|deepam|ntr bharosa|vaidya seva|vishwakarma|mudra|sukanya|surya ghar|matru vandana|jnanabhumi|pmay|pmmvy|atal pension|\bnsp\b|\bapy\b|health insurance|women schemes?|senior citizen schemes?|employment schemes?)\b|పథకం|పథకాలు|స్కాలర్‌షిప్|పెన్షన్|రాయితీ|ఆరోగ్య|మహిళ|వృద్ధ|అన్నదాత|తల్లికి|దీపం|భరోసా|వైద్యసేవ|సుకున్య|సుకన్య|అటల్|విశ్వకర్మ|ముద్ర|योजना|योजनाएं|छात्रवृत्ति|आवास योजना|सब्सिडी|पेंशन|किसान सम्मान|आयुष्मान|महिला|वरिष्ठ|स्वास्थ्य|रोजगार|सुकन्या|अटल|विश्वकर्मा|मुद्रा|दीपम|अन्नदाता/i;

const GREETING_HELP_REGEX =
  /^(?:hi+|hello+|hey|namaste|namaskaram|greetings|help|what can you do|who are you|how do you work|నమస్కారం|సహాయం|नमस्ते|मदद|आप क्या कर सकते हैं)[?!.\s]*$/i;

function matchGovernmentSchemes(
  query: string,
  history: SaathiChatTurn[],
  contextSchemeSlug?: string
): { schemes: GovernmentScheme[]; isFollowUp: boolean } {
  const explicitDoc = findExplicitDocSlugInText(query);
  const lastSchemeTurn = [...history]
    .reverse()
    .find((t) => t.schemeSlugs && t.schemeSlugs.length > 0);
  const mentionsSchemeIntent = SCHEME_TRIGGER_REGEX.test(query);

  if (!mentionsSchemeIntent) {
    if (
      !explicitDoc &&
      contextSchemeSlug &&
      getSchemeBySlug(contextSchemeSlug) &&
      history.length === 0
    ) {
      const target = getSchemeBySlug(contextSchemeSlug);
      return { schemes: target ? [target] : [], isFollowUp: true };
    }
    if (!explicitDoc && lastSchemeTurn?.schemeSlugs) {
      const recovered = lastSchemeTurn.schemeSlugs
        .map((s) => getSchemeBySlug(s))
        .filter((s): s is GovernmentScheme => Boolean(s));
      if (recovered.length > 0) {
        return { schemes: recovered, isFollowUp: true };
      }
    }
    return { schemes: [], isFollowUp: false };
  }

  const qLower = query.toLowerCase();
  const schemeStopWords = new Set([
    "what",
    "which",
    "this",
    "that",
    "scheme",
    "schemes",
    "yojana",
    "are",
    "for",
    "the",
    "in",
    "available",
    "relevant",
    "may",
    "be",
    "to",
    "there",
    "andhra",
    "pradesh",
    "ap",
    "how",
    "do",
    "does",
    "did",
    "apply",
    "applying",
    "application",
    "check",
    "tell",
    "about",
    "online",
    "portal",
    "eligibility",
    "documents",
    "required",
    "status",
    "get",
    "want",
    "need",
    "can",
    "my",
    "me",
    "please",
    "under",
    "government",
    "govt",
    "central",
    "state",
    "india",
    "subsidy",
    "grant",
    "benefits",
    "benefit",
    "कैसे",
    "क्या",
    "कब",
    "कहाँ",
    "योजना",
    "योजनाएं",
    "ఆంధ్రప్రదేశ్",
    "ఎలా",
    "పథకం",
    "పథకాలు",
  ]);
  const tokens = qLower
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !schemeStopWords.has(t));

  const asksAndhra =
    /\bandhra\b|\bap\b/.test(qLower) ||
    qLower.includes("ఆంధ్రప్రదేశ్") ||
    qLower.includes("आंध्र प्रदेश");
  const asksHousing =
    qLower.includes("housing") ||
    qLower.includes("awas") ||
    qLower.includes("house") ||
    qLower.includes("solar") ||
    qLower.includes("గృహ") ||
    qLower.includes("आवास") ||
    qLower.includes("मकान") ||
    qLower.includes("सोलर");
  const asksScholarship =
    qLower.includes("scholarship") ||
    qLower.includes("student") ||
    qLower.includes("స్కాలర్‌షిప్") ||
    qLower.includes("విద్యార్థ") ||
    qLower.includes("छात्रवृत्ति") ||
    qLower.includes("छात्र");
  const asksFarmer =
    qLower.includes("farmer") ||
    qLower.includes("agriculture") ||
    qLower.includes("రైతు") ||
    qLower.includes("किसान") ||
    qLower.includes("कृषि");
  const asksWomen =
    qLower.includes("women") ||
    qLower.includes("woman") ||
    qLower.includes("girl") ||
    qLower.includes("maternity") ||
    qLower.includes("మహిళ") ||
    qLower.includes("బాలిక") ||
    qLower.includes("महिला") ||
    qLower.includes("बालिका") ||
    qLower.includes("लड़की");
  const asksSenior =
    qLower.includes("senior") ||
    qLower.includes("elderly") ||
    qLower.includes("pension") ||
    qLower.includes("వృద్ధ") ||
    qLower.includes("పెన్షన్") ||
    qLower.includes("वरिष्ठ") ||
    qLower.includes("बुजुर्ग") ||
    qLower.includes("पेंशन");
  const asksHealth =
    qLower.includes("health") ||
    qLower.includes("hospital") ||
    qLower.includes("medical") ||
    qLower.includes("ఆరోగ్య") ||
    qLower.includes("వైద్య") ||
    qLower.includes("स्वास्थ्य") ||
    qLower.includes("इलाज") ||
    qLower.includes("बीमा");
  const asksEmployment =
    qLower.includes("employment") ||
    qLower.includes("loan") ||
    qLower.includes("business") ||
    qLower.includes("artisan") ||
    qLower.includes("ఉపాధి") ||
    qLower.includes("రుణ") ||
    qLower.includes("रोजगार") ||
    qLower.includes("ऋण") ||
    qLower.includes("कारीगर");

  // If user says "this scheme" on follow-up without naming a new scheme, preserve active scheme context
  if (
    (/\bthis scheme\b|\bthat scheme\b/i.test(qLower) || qLower.includes("यह योजना") || qLower.includes("इस योजना")) &&
    lastSchemeTurn?.schemeSlugs
  ) {
    const recovered = lastSchemeTurn.schemeSlugs
      .map((s) => getSchemeBySlug(s))
      .filter((s): s is GovernmentScheme => Boolean(s));
    if (recovered.length > 0) {
      return { schemes: recovered, isFollowUp: true };
    }
  }

  const scored: Array<{ scheme: GovernmentScheme; score: number }> = [];
  for (const scheme of SCHEMES) {
    let score = 0;
    const schemeHi = SCHEMES_HI[scheme.slug];
    const text = `${scheme.name} ${scheme.nameTe} ${schemeHi?.name ?? ""} ${scheme.description} ${scheme.descriptionTe} ${schemeHi?.description ?? ""} ${scheme.categories.join(" ")} ${scheme.keywords.join(" ")}`.toLowerCase();

    if (asksAndhra && scheme.stateName === "Andhra Pradesh") score += 26;
    if (asksAndhra && scheme.governmentLevel === "Central") score += 6;
    if (asksScholarship && (scheme.categories.includes("student") || scheme.categories.includes("education"))) score += 24;
    if (asksFarmer && scheme.categories.includes("farmer")) score += 36;
    if (asksWomen && scheme.categories.includes("women")) score += 28;
    if (asksSenior && scheme.categories.includes("senior-citizen")) score += 28;
    if (asksHealth && scheme.categories.includes("health")) score += 28;
    if (asksEmployment && scheme.categories.includes("employment")) score += 28;
    if (asksHousing && scheme.categories.includes("housing")) score += 28;
    if (asksHousing && scheme.slug.startsWith("pmay-")) score += 18;

    for (const token of tokens) {
      if (
        scheme.slug === token ||
        scheme.name.toLowerCase().includes(token) ||
        scheme.nameTe.toLowerCase().includes(token) ||
        (schemeHi?.name.toLowerCase().includes(token) ?? false)
      ) {
        score += 45;
      } else if (scheme.keywords.some((k) => k.toLowerCase().includes(token))) {
        score += 20;
      } else if (text.includes(token)) {
        score += 8;
      }
    }

    if (score >= 20) {
      scored.push({ scheme, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    schemes: scored.slice(0, 3).map((item) => item.scheme),
    isFollowUp: false,
  };
}

export function retrieveVerifiedKnowledge(
  query: string,
  history: SaathiChatTurn[] = [],
  language: Language = "en",
  contextDocSlug?: string,
  contextSchemeSlug?: string
): RetrievedKnowledgeContext {
  const focus = detectQuestionFocus(query);
  const detectedIntent = detectSearchIntent(query);

  // Check Government Scheme Finder retrieval cleanly first when query asks about welfare schemes
  const schemeMatch = matchGovernmentSchemes(query, history, contextSchemeSlug);
  if (schemeMatch.schemes.length > 0) {
    const matchedSchemes = schemeMatch.schemes;
    const allVerified = matchedSchemes.every(
      (s) => s.verificationStatus === "verified" && s.lastVerified !== null
    );
    const someVerified = matchedSchemes.some(
      (s) => s.verificationStatus === "verified"
    );
    const hasOutdatedOrUnavailable = matchedSchemes.some(
      (s) =>
        s.verificationStatus === "outdated" ||
        s.verificationStatus === "unavailable"
    );
    const verificationStatus: SaathiVerificationStatus = allVerified
      ? "verified"
      : someVerified
        ? "mixed"
        : "requires-confirmation";

    const verificationNote = pickLocalized(
      language,
      hasOutdatedOrUnavailable
        ? "One or more referenced schemes have outdated or currently unavailable official circulars; verify latest government notifications directly before acting."
        : allVerified
          ? "Grounded in verified official government scheme sources. Final eligibility is determined solely by the responsible authority."
          : "Grounded in official portals; additional state/category confirmation or unverified GO dates apply on the issuing portal. Final eligibility is decided by the department.",
      hasOutdatedOrUnavailable
        ? "సూచించిన కొన్ని పథకాల వివరాలు పాతవిగా ఉండవచ్చు లేదా అందుబాటులో లేవు; సంబంధిత ప్రభుత్వ పోర్టల్‌లో తాజా ఉత్తర్వులు తనిఖీ చేయండి."
        : allVerified
          ? "అధికారిక ప్రభుత్వ పోర్టల్స్ నుండి ధృవీకరించబడింది (తుది అర్హతను సంబంధిత శాఖ నిర్ణయిస్తుంది)."
          : "అధికారిక పథకం వివరాలు ఇచ్చాము; కొన్ని రాష్ట్ర/విభాగ నియమాలు మరియు తాజా ప్రభుత్వ ఉత్తర్వులను పోర్టల్‌లో నిర్ధారించుకోవాలి.",
      hasOutdatedOrUnavailable
        ? "संदर्भित एक या अधिक योजनाओं के आधिकारिक परिपत्र पुराने या वर्तमान में अनुपलब्ध हैं; आगे बढ़ने से पहले सीधे नवीनतम सरकारी अधिसूचना जांचें।"
        : allVerified
          ? "सत्यापित आधिकारिक सरकारी योजना स्रोतों पर आधारित। अंतिम पात्रता केवल संबंधित विभाग द्वारा तय की जाती है।"
          : "आधिकारिक पोर्टलों पर आधारित; अतिरिक्त राज्य/श्रेणी पुष्टि या असत्यापित GO तिथियां जारीकर्ता पोर्टल पर जांचनी आवश्यक हैं। अंतिम पात्रता विभाग तय करता है।"
    );

    const sources: SaathiSourceCitation[] = matchedSchemes.map((s) => ({
      title: `${s.officialPortalName} (${s.actionPortalLabel})`,
      department: s.department,
      url: s.officialApplicationUrl,
      lastVerified: s.lastVerified,
      verifiedStatus: s.verificationStatus,
    }));

    const suggestedActions: SaathiSuggestedAction[] = [];
    for (const s of matchedSchemes.slice(0, 2)) {
      const sHi = SCHEMES_HI[s.slug];
      suggestedActions.push({
        label: `View Scheme Details: ${s.name}`,
        labelTe: `పథకం వివరాలు: ${s.nameTe}`,
        labelHi: `योजना विवरण देखें: ${sHi?.name ?? s.name}`,
        href: `/schemes?scheme=${s.slug}`,
        kind: "scheme",
      });
      let checklistsAdded = 0;
      for (let i = 0; i < s.requiredDocuments.length; i++) {
        const reqDoc = s.requiredDocuments[i];
        if (
          reqDoc.docSlug &&
          getChecklistTemplateBySlug(reqDoc.docSlug) &&
          !suggestedActions.some((a) => a.href === `/checklist?doc=${reqDoc.docSlug}`)
        ) {
          suggestedActions.push({
            label: `Checklist: ${reqDoc.name}`,
            labelTe: `చెక్‌లిస్ట్: ${reqDoc.nameTe}`,
            labelHi: `चेकलिस्ट: ${sHi?.requiredDocuments[i] ?? reqDoc.name}`,
            href: `/checklist?doc=${reqDoc.docSlug}`,
            kind: "checklist",
          });
          checklistsAdded += 1;
          if (checklistsAdded >= 2) break;
        }
      }
      suggestedActions.push({
        label: `${s.actionPortalLabel}: ${s.officialPortalName}`,
        labelTe: `${s.actionPortalLabelTe}: ${s.officialPortalName}`,
        labelHi: `${sHi?.actionPortalLabel ?? s.actionPortalLabel}: ${s.officialPortalName}`,
        href: s.officialApplicationUrl,
        kind: "portal",
        external: true,
      });
    }

    const promptContextText = matchedSchemes
      .map((s) =>
        [
          `SCHEME: ${s.name} (${s.nameTe}) [${s.governmentLevel}${s.stateName ? ` - ${s.stateName}` : ""}]`,
          `DEPARTMENT: ${s.department}`,
          `VERIFICATION: ${s.verificationStatus} | LAST_VERIFIED: ${s.lastVerified ?? "Not independently verified"} | NOTE: ${s.verificationNote}${s.outdatedWarning ? ` | OUTDATED_WARNING: ${s.outdatedWarning}` : ""}`,
          `ELIGIBILITY: ${s.eligibilityCriteria.join(" | ")}`,
          `BENEFITS: ${s.benefits.join(" | ")}`,
          `REQUIRED_DOCUMENTS: ${s.requiredDocuments.map((d) => d.name).join(" | ")}`,
          `APPLICATION_STEPS: ${s.applicationProcedure.join(" -> ")}`,
          `PRIMARY_ACTION_PORTAL (${s.actionPortalLabel}): ${s.officialApplicationUrl}`,
          `OFFICIAL_INFO_URL (${s.infoPortalLabel}): ${s.officialInformationUrl}`,
        ].join("\n")
      )
      .join("\n---\n");

    return {
      supported: true,
      isFollowUp: schemeMatch.isFollowUp,
      focus,
      detectedIntent,
      matchedSchemes,
      hasChecklist: false,
      verificationStatus,
      verificationNote,
      sources,
      suggestedActions: suggestedActions.slice(0, 8),
      promptContextText,
    };
  }

  const explicitSlug = findExplicitDocSlugInText(query);
  const searchResult = structuredCitizenSearch(query, { limit: 5 });
  const topSearchEntry = searchResult.matches[0]?.entry;
  const searchScore = searchResult.matches[0]?.score ?? 0;

  let docSlug = explicitSlug;
  let updateId: string | undefined;
  let isFollowUp = false;

  // Clarify ambiguous generic certificate requests instead of silently guessing Birth Certificate
  const mentionsGenericCertificate =
    !explicitSlug &&
    !history.some((h) => Boolean(h.docSlug)) &&
    !contextDocSlug &&
    (/\bcertificate\b/i.test(query) ||
      /ప్రమాణపత్రం|సర్టిఫికెట్/.test(query) ||
      /प्रमाणपत्र|सर्टिफिकेट/.test(query));

  if (mentionsGenericCertificate) {
    return {
      supported: true,
      clarificationNeeded: true,
      isFollowUp: false,
      focus,
      detectedIntent,
      hasChecklist: false,
      verificationStatus: "requires-confirmation",
      verificationNote: pickLocalized(
        language,
        "Your question mentions a general 'certificate' without naming which type. Please specify the certificate name so exact legal rules and portal links are shown.",
        "మీరు ఏ ధృవీకరణ పత్రం కావాలో స్పష్టంగా పేర్కొనలేదు. ఖచ్చితమైన నిబంధనలు మరియు పోర్టల్ కోసం పత్రం పేరును పేర్కొనండి.",
        "आपके प्रश्न में सटीक प्रमाणपत्र का नाम स्पष्ट नहीं है। सटीक नियम और पोर्टल देखने के लिए कृपया प्रमाणपत्र का प्रकार बताएं।"
      ),
      sources: [
        {
          title: "National Government Services Portal (India)",
          department: "National Informatics Centre (NIC), Govt of India",
          url: "https://services.india.gov.in/",
          lastVerified: null,
          verifiedStatus: "verified",
        },
      ],
      suggestedActions: [
        {
          label: "Birth Certificate Guide",
          labelTe: "జనన ధృవీకరణ పత్రం గైడ్",
          labelHi: "जन्म प्रमाणपत्र गाइड",
          href: "/documents/birth-certificate",
          kind: "guide",
        },
        {
          label: "Caste Certificate Guide",
          labelTe: "కుల ధృవీకరణ పత్రం గైడ్",
          labelHi: "जाति प्रमाणपत्र गाइड",
          href: "/documents/caste-certificate",
          kind: "guide",
        },
        {
          label: "Income Certificate Guide",
          labelTe: "ఆదాయ ధృవీకరణ పత్రం గైడ్",
          labelHi: "आय प्रमाणपत्र गाइड",
          href: "/documents/income-certificate",
          kind: "guide",
        },
        {
          label: "Residence / Domicile Certificate Guide",
          labelTe: "నివాస ధృవీకరణ పత్రం గైడ్",
          labelHi: "निवास प्रमाणपत्र गाइड",
          href: "/documents/residence-certificate",
          kind: "guide",
        },
      ],
      promptContextText:
        "CLARIFICATION_NEEDED: The citizen asked about a generic 'certificate' without naming which certificate (e.g. Birth, Caste, Income, EWS, Residence, Marriage, Death, Disability, Study/Bonafide). Do NOT assume Birth Certificate or guess one. Politely ask which certificate they need help with and list the main certificate types supported.",
    };
  }

  // Prefer active conversation context when user asks a follow-up omitting a document name
  if (!docSlug && history.length > 0) {
    const prior = resolveConversationContext(history, contextDocSlug);
    if (prior.docSlug) {
      docSlug = prior.docSlug;
      updateId = prior.updateId;
      isFollowUp = true;
    }
  }

  const isUnmatchedSchemeQuery =
    SCHEME_TRIGGER_REGEX.test(query) && schemeMatch.schemes.length === 0;

  if (
    !docSlug &&
    !isUnmatchedSchemeQuery &&
    topSearchEntry &&
    searchScore >= 26
  ) {
    docSlug = topSearchEntry.docSlug;
    updateId = topSearchEntry.updateId;
  }

  if (!docSlug && contextDocSlug && getDocumentBySlug(contextDocSlug)) {
    docSlug = contextDocSlug;
    isFollowUp = true;
  }

  const document = docSlug ? getDocumentBySlug(docSlug) : undefined;

  if (!document && GREETING_HELP_REGEX.test(query.trim())) {
    return {
      supported: true,
      capabilityHelp: true,
      isFollowUp: false,
      focus: "overview",
      detectedIntent: null,
      hasChecklist: false,
      verificationStatus: "verified",
      verificationNote: pickLocalized(
        language,
        "Sarkaar Saathi provides verified informational guidance for 18 Indian documents and 17 welfare schemes.",
        "Sarkaar Saathi 18 భారతీయ పత్రాలు మరియు 17 సంక్షేమ పథకాలపై ధృవీకరించబడిన సమాచారాన్ని అందిస్తుంది.",
        "Sarkaar Saathi 18 भारतीय दस्तावेज़ों और 17 कल्याणकारी योजनाओं पर सत्यापित जानकारी प्रदान करता है।"
      ),
      sources: [
        {
          title: "National Government Services Portal (India)",
          department: "National Informatics Centre (NIC), Govt of India",
          url: "https://services.india.gov.in/",
          lastVerified: null,
          verifiedStatus: "verified",
        },
      ],
      suggestedActions: [
        {
          label: "Browse All 18 Document Guides",
          labelTe: "అన్ని 18 పత్రాల గైడ్‌లు చూడండి",
          labelHi: "सभी 18 दस्तावेज़ गाइड देखें",
          href: "/documents",
          kind: "guide",
        },
        {
          label: "Open Scheme Finder",
          labelTe: "పథకాల అన్వేషణ",
          labelHi: "योजना खोजकर्ता खोलें",
          href: "/schemes",
          kind: "scheme",
        },
        {
          label: "Start 7-Step Journey",
          labelTe: "7-అడుగుల ప్రయాణ గైడ్",
          labelHi: "7-चरणीय यात्रा शुरू करें",
          href: "/journey",
          kind: "guide",
        },
      ],
      promptContextText:
        "CAPABILITY_HELP: Greet the citizen warmly and explain that Saathi AI helps with 18 document guides, Aadhaar/PAN/DL/Voter ID updates, smart checklists, and 17 Central & AP schemes. Remind them never to share personal IDs/OTPs and that Sarkaar Saathi does not submit applications directly.",
    };
  }

  if (!document) {
    return {
      supported: false,
      isFollowUp: false,
      focus,
      detectedIntent,
      hasChecklist: false,
      verificationStatus: "unsupported",
      verificationNote: pickLocalized(
        language,
        "No verified document guide in Sarkaar Saathi matches that exact request. Verify details directly with the official National Government Services Portal or relevant department.",
        "మీ ప్రశ్నకు సరిపోయే ధృవీకరించబడిన పత్రం రికార్డు స్థానిక డేటాబేస్‌లో లేదు. దయచేసి అధికారిక భారత ప్రభుత్వ సేవల పోర్టల్‌ను తనిఖీ చేయండి.",
        "आपके इस प्रश्न से मेल खाने वाला कोई सत्यापित दस्तावेज़ गाइड Sarkaar Saathi के स्थानीय डेटाबेस में नहीं है। कृपया सीधे आधिकारिक राष्ट्रीय सरकारी सेवा पोर्टल या संबंधित विभाग से सत्यापित करें।"
      ),
      sources: [
        {
          title: "National Government Services Portal (India)",
          department: "National Informatics Centre (NIC), Govt of India",
          url: "https://services.india.gov.in/",
          lastVerified: null,
          verifiedStatus: "verified",
        },
      ],
      suggestedActions: [
        {
          label: "Browse All 18 Document Guides",
          labelTe: "అన్ని 18 పత్రాల గైడ్‌లు చూడండి",
          labelHi: "सभी 18 दस्तावेज़ गाइड देखें",
          href: "/documents",
          kind: "guide",
        },
        {
          label: "Open Update Explorer",
          labelTe: "అప్‌డేట్ ఎక్స్‌ప్లోరర్ తెరవండి",
          labelHi: "अपडेट एक्सप्लोरर खोलें",
          href: "/updates",
          kind: "update",
        },
        {
          label: "National Services Portal",
          labelTe: "జాతీయ సేవల పోర్టల్",
          labelHi: "राष्ट्रीय सरकारी सेवा पोर्टल",
          href: "https://services.india.gov.in/",
          kind: "portal",
          external: true,
        },
      ],
      promptContextText:
        "NO_MATCHING_VERIFIED_DOCUMENT_FOUND. Politely state that this topic is outside Sarkaar Saathi's verified 18-document catalog, do NOT invent procedures/fees/URLs, and direct the user to https://services.india.gov.in/.",
    };
  }

  const lifecycle = getDocumentLifecycleBySlug(document.slug);
  let updateOption =
    (updateId
      ? lifecycle?.updateOptions.find((u) => u.id === updateId)
      : undefined) ?? findBestUpdateOption(query, lifecycle);

  // If follow-up asks about update details/limits and prior turn had updateId, keep it when relevant
  if (
    !updateOption &&
    isFollowUp &&
    (focus === "documents" || focus === "fees-timeline" || focus === "limits" || focus === "steps" || focus === "eligibility")
  ) {
    const prior = resolveConversationContext(history, contextDocSlug);
    if (prior.updateId) {
      updateOption = lifecycle?.updateOptions.find((u) => u.id === prior.updateId);
    }
  }

  const lifecycleOperation = findBestLifecycleOperation(query, focus, lifecycle);
  if (!updateOption && lifecycleOperation?.targetUpdateId && lifecycle) {
    updateOption = lifecycle.updateOptions.find(
      (u) => u.id === lifecycleOperation.targetUpdateId
    );
  }

  const hasChecklist = Boolean(getChecklistTemplateBySlug(document.slug));

  // Build transparent verification assessment
  const hasDemoEstimates = Boolean(
    document.applicationFees.isDemo || document.processingTime.isDemo
  );
  const updateHasUnverifiedFeeOrTime = Boolean(
    updateOption && (!updateOption.feeVerified || !updateOption.processingVerified)
  );

  let verificationStatus: SaathiVerificationStatus = "verified";
  const checkedDate = lifecycle?.lastVerified;
  let verificationNote = pickLocalized(
    language,
    checkedDate
      ? `Verified against official portal guidelines (Last checked: ${checkedDate}).`
      : "Procedure aligns with official portal guidelines; check current fee/deadline notices on the issuing portal.",
    checkedDate
      ? `అధికారిక పోర్టల్ నియమాల ఆధారంగా ధృవీకరించబడింది (చివరి తనిఖీ: ${checkedDate}).`
      : "అధికారిక పోర్టల్ నియమాలకు అనుగుణంగా ఉంది; తాజా రుసుము మరియు గడువు వివరాలను పోర్టల్‌లో తనిఖీ చేయండి.",
    checkedDate
      ? `आधिकारिक पोर्टल दिशानिर्देशों के अनुसार सत्यापित (अंतिम जांच: ${checkedDate})।`
      : "प्रक्रिया आधिकारिक पोर्टल दिशानिर्देशों के अनुरूप है; नवीनतम शुल्क/तिथि जानकारी पोर्टल पर जांचें।"
  );

  if (updateOption && updateHasUnverifiedFeeOrTime) {
    verificationStatus = "mixed";
    verificationNote = pickLocalized(
      language,
      "Procedure follows official guidelines, while exact state fees/processing times require confirmation on your issuing portal.",
      "ప్రక్రియ అధికారిక నియమాలపై ఆధారపడింది, కానీ రుసుము/సమయం రాష్ట్రాన్ని బట్టి మారుతుంది — సంబంధిత పోర్టల్‌లో తనిఖీ చేయండి.",
      "प्रक्रिया आधिकारिक दिशानिर्देशों के अनुसार है, जबकि सटीक राज्य शुल्क और प्रोसेसिंग समय की पुष्टि जारीकर्ता पोर्टल पर आवश्यक है।"
    );
  } else if (!updateOption && hasDemoEstimates) {
    verificationStatus = "mixed";
    verificationNote = pickLocalized(
      language,
      "Eligibility and official portal link are verified. Displayed fee/timeline figures for this state document are prototype estimates requiring confirmation on your state portal.",
      "అర్హత & పోర్టల్ లింక్ ధృవీకరించబడింది. రుసుము & సమయం నమూనా అంచనాలు మాత్రమే — రాష్ట్ర పోర్టల్‌లో నిర్ధారించుకోండి.",
      "पात्रता और आधिकारिक पोर्टल लिंक सत्यापित हैं। इस राज्य दस्तावेज़ के लिए दिखाए गए शुल्क/समय केवल सांकेतिक अनुमान हैं — राज्य पोर्टल पर पुष्टि करें।"
    );
  }

  // Construct authoritative citations (only real verified URLs)
  const sources: SaathiSourceCitation[] = [
    {
      title: document.officialPortalName,
      department: document.issuingAuthority,
      url: document.officialUrl,
      lastVerified: lifecycle?.lastVerified ?? null,
      verifiedStatus: document.officialUrlVerified
        ? "verified"
        : "requires-confirmation",
      docSlug: document.slug,
    },
  ];

  if (
    updateOption &&
    updateOption.officialPortalUrl &&
    updateOption.officialPortalUrl !== document.officialUrl
  ) {
    sources.push({
      title: updateOption.officialPortalName,
      department: updateOption.officialSourceName,
      url: updateOption.officialPortalUrl,
      lastVerified: updateOption.lastVerified,
      verifiedStatus:
        updateOption.feeVerified && updateOption.processingVerified
          ? "verified"
          : "requires-confirmation",
      docSlug: document.slug,
    });
  } else if (
    lifecycleOperation &&
    lifecycleOperation.portalUrl !== document.officialUrl
  ) {
    sources.push({
      title: lifecycleOperation.portalName,
      department: lifecycleOperation.officialSourceName,
      url: lifecycleOperation.portalUrl,
      lastVerified: lifecycleOperation.lastVerified,
      verifiedStatus: "verified",
      docSlug: document.slug,
    });
  }

  const docNameHi = document.nameHi ?? document.name;
  const updateOptionHi = updateOption
    ? getUpdateOptionHi(document.slug, updateOption.id)
    : undefined;

  // Construct deep-link actions
  const suggestedActions: SaathiSuggestedAction[] = [
    {
      label: `Open ${document.name} Guide`,
      labelTe: `${document.nameTe} పూర్తి గైడ్`,
      labelHi: `${docNameHi} पूरा गाइड खोलें`,
      href: `/documents/${document.slug}`,
      kind: "guide",
    },
  ];

  if (updateOption) {
    suggestedActions.push({
      label: `Open Update Explorer: ${updateOption.title}`,
      labelTe: `అప్‌డేట్ ఎక్స్‌ప్లోరర్: ${updateOption.titleTe}`,
      labelHi: `अपडेट एक्सप्लोरर: ${updateOptionHi?.title ?? updateOption.title}`,
      href: `/documents/${document.slug}?update=${updateOption.id}#update-explorer`,
      kind: "update",
    });
  } else if (lifecycle && lifecycle.updateOptions.length > 0) {
    suggestedActions.push({
      label: `Explore ${document.name} Update Rules`,
      labelTe: `${document.nameTe} అప్‌డేట్ నియమాలు`,
      labelHi: `${docNameHi} अपडेट नियम देखें`,
      href: `/documents/${document.slug}#update-explorer`,
      kind: "update",
    });
  }

  if (hasChecklist) {
    suggestedActions.push({
      label: `Open ${document.name} Checklist`,
      labelTe: `${document.nameTe} చెక్‌లిస్ట్`,
      labelHi: `${docNameHi} चेकलिस्ट खोलें`,
      href: `/checklist?doc=${document.slug}`,
      kind: "checklist",
    });
  }

  suggestedActions.push({
    label: `Official Portal: ${updateOption?.officialPortalName ?? document.officialPortalName}`,
    labelTe: `అధికారిక పోర్టల్: ${updateOption?.officialPortalName ?? document.officialPortalName}`,
    labelHi: `आधिकारिक पोर्टल: ${updateOption?.officialPortalName ?? document.officialPortalName}`,
    href: updateOption?.officialPortalUrl ?? document.officialUrl,
    kind: "portal",
    external: true,
  });

  // Grounding summary fed to Live LLM (strictly curated from verified TS structures)
  const te = document.te;
  const hi = document.hi;
  const docFacts = [
    `DOCUMENT: ${document.name} (${document.nameTe} / ${docNameHi}) [slug=${document.slug}]`,
    `ISSUING_AUTHORITY: ${document.issuingAuthority}`,
    `APPLICATION_MODE: ${document.mode} (${document.canApplyFromHome.status})`,
    `OFFICIAL_PORTAL: ${document.officialPortalName} -> ${document.officialUrl} (Verified=${document.officialUrlVerified})`,
    `ELIGIBILITY: ${pickLocalized(language, document.whoIsEligible, te?.whoIsEligible, hi?.whoIsEligible).join(" | ")}`,
    `REQUIRED_DOCUMENTS: ${pickLocalized(language, document.requiredDocuments, te?.requiredDocuments, hi?.requiredDocuments).map((d) => d.name).join(" | ")}`,
    `APPLICATION_STEPS: ${pickLocalized(language, document.applicationProcedure, te?.applicationProcedure, hi?.applicationProcedure).map((s, idx) => `${idx + 1}. ${s.stepTitle}: ${s.description}`).join(" ")}`,
    `FEES: ${document.applicationFees.amount} (${document.applicationFees.isDemo ? "REQUIRES_CONFIRMATION / DEMO_ESTIMATE" : "VERIFIED"}) - ${document.applicationFees.note}`,
    `PROCESSING_TIME: ${document.processingTime.duration} (${document.processingTime.isDemo ? "REQUIRES_CONFIRMATION / DEMO_ESTIMATE" : "VERIFIED"}) - ${document.processingTime.note}`,
  ];

  if (updateOption) {
    docFacts.push(
      `MATCHED_UPDATE_OPTION: ${updateOption.title} (${updateOption.titleTe}) [id=${updateOption.id}]`,
      `UPDATE_PERMISSION: ${updateOption.permitted}`,
      `UPDATE_MODE_AVAILABILITY: ${updateOption.mode} - ${pickLocalized(language, updateOption.availabilityNote, updateOption.availabilityNoteTe, updateOptionHi?.availabilityNote)}`,
      `UPDATE_ELIGIBILITY: ${pickLocalized(language, updateOption.eligibility, updateOption.eligibilityTe, updateOptionHi?.eligibility).join(" | ")}`,
      `UPDATE_REQUIRED_DOCS: ${pickLocalized(language, updateOption.requiredDocuments, updateOption.requiredDocumentsTe, updateOptionHi?.requiredDocuments).join(" | ")}`,
      `UPDATE_STEPS: ${pickLocalized(language, updateOption.steps, updateOption.stepsTe, updateOptionHi?.steps).map((s, idx) => `${idx + 1}. ${s}`).join(" ")}`,
      `UPDATE_FEES: ${pickLocalized(language, updateOption.fees, updateOption.feesTe, updateOptionHi?.fees)} (FeeVerified=${updateOption.feeVerified})`,
      `UPDATE_PROCESSING_TIME: ${pickLocalized(language, updateOption.processingTime, updateOption.processingTimeTe, updateOptionHi?.processingTime)} (TimeVerified=${updateOption.processingVerified})`,
      `UPDATE_MAX_LIMIT: ${pickLocalized(language, updateOption.maxPermittedUpdates, updateOption.maxPermittedUpdatesTe, updateOptionHi?.maxPermittedUpdates)}`,
      `UPDATE_RESTRICTIONS: ${pickLocalized(language, updateOption.lifetimeOrTimeRestrictions, updateOption.lifetimeOrTimeRestrictionsTe, updateOptionHi?.lifetimeOrTimeRestrictions)}`,
      `UPDATE_EXCEPTIONS: ${pickLocalized(language, updateOption.exceptionsAndSpecialConditions, updateOption.exceptionsAndSpecialConditionsTe, updateOptionHi?.exceptionsAndSpecialConditions)}`,
      `UPDATE_OFFICIAL_PORTAL: ${updateOption.officialPortalName} -> ${updateOption.officialPortalUrl}`
    );
  }

  if (lifecycleOperation) {
    docFacts.push(
      `LIFECYCLE_OPERATION: ${lifecycleOperation.title} (${lifecycleOperation.mode}) -> ${lifecycleOperation.summary} | Portal: ${lifecycleOperation.portalName} (${lifecycleOperation.portalUrl}) | Fee: ${lifecycleOperation.feeNote} | Timeline: ${lifecycleOperation.timelineNote}`
    );
  }

  return {
    supported: true,
    isFollowUp,
    focus,
    detectedIntent,
    document,
    lifecycle,
    updateOption,
    lifecycleOperation,
    hasChecklist,
    verificationStatus,
    verificationNote,
    sources,
    suggestedActions,
    promptContextText: docFacts.join("\n"),
  };
}
