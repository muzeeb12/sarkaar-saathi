import { SMART_SEARCH_INDEX } from "@/data/smartSearchIndex";
import { detectSensitiveInput } from "@/lib/inputSafety";
import {
  SearchIntentCategory,
  SmartSearchEntry,
  SmartSearchHiTranslation,
} from "@/types/portal";

export interface SmartSearchMatch {
  entry: SmartSearchEntry;
  score: number;
  matchedTerms: string[];
}

export interface SmartSearchResponse {
  query: string;
  blocked: boolean;
  sensitiveReason?: string;
  detectedIntent: SearchIntentCategory | null;
  matches: SmartSearchMatch[];
  intentCounts: Record<SearchIntentCategory, number>;
}

export interface SmartSearchOptions {
  intentFilter?: SearchIntentCategory | "all";
  limit?: number;
  hindiEntries?: Record<string, SmartSearchHiTranslation>;
}

export interface SearchProvider {
  readonly id: string;
  search(query: string, options?: SmartSearchOptions): SmartSearchResponse;
}

const STOP_WORDS = new Set([
  "i",
  "me",
  "my",
  "mine",
  "want",
  "to",
  "how",
  "can",
  "could",
  "should",
  "would",
  "do",
  "does",
  "did",
  "is",
  "are",
  "in",
  "on",
  "of",
  "for",
  "the",
  "a",
  "an",
  "and",
  "or",
  "with",
  "get",
  "need",
  "please",
  "what",
  "where",
  "when",
  "मैं",
  "मेरा",
  "मेरी",
  "मेरे",
  "को",
  "का",
  "की",
  "के",
  "में",
  "से",
  "पर",
  "है",
  "हैं",
  "हो",
  "कैसे",
  "क्या",
  "कब",
  "कहाँ",
  "चाहिए",
  "करना",
  "करें",
  "सकते",
  "सकता",
  "सकती",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  photo: ["photograph", "picture", "image", "pic"],
  photograph: ["photo", "picture", "image"],
  mobile: ["phone", "number", "cell", "otp"],
  phone: ["mobile", "number"],
  dl: ["driving", "licence", "license"],
  licence: ["license", "dl", "driving"],
  license: ["licence", "dl", "driving"],
  epic: ["voter", "election"],
  voter: ["epic", "election", "eci"],
  lost: ["missing", "misplaced", "stolen", "reprint", "duplicate"],
  missing: ["lost", "misplaced"],
  damaged: ["torn", "broken", "mutilated", "reprint", "duplicate"],
  renew: ["renewal", "expired", "expiry", "validity", "reissue", "re-issue"],
  renewal: ["renew", "expired", "reissue"],
  expired: ["renew", "renewal", "reissue"],
  correct: ["correction", "mistake", "wrong", "error", "spelling", "rectify", "fix"],
  correction: ["correct", "mistake", "wrong", "spelling"],
  mistake: ["correct", "correction", "error", "wrong"],
  wrong: ["correct", "correction", "mistake"],
  dob: ["birth", "date", "birthday"],
  address: ["residence", "house", "shift", "relocate", "location"],
  change: ["update", "modify", "edit", "shift"],
  update: ["change", "modify", "edit", "link", "seeding"],
  download: ["pdf", "copy", "print", "digital", "fetch"],
  status: ["track", "check", "verify", "progress"],
  aadhar: ["aadhaar", "uidai"],
  aadhaar: ["aadhar", "uidai"],
  pan: ["utitsl", "protean", "nsdl", "income tax"],
  ration: ["ration", "pds", "nfsa", "residence"],
  आधार: ["aadhaar", "aadhar", "uidai"],
  पैन: ["pan", "protean", "utitsl"],
  वोटर: ["voter", "epic", "election"],
  मतदाता: ["voter", "epic"],
  ड्राइविंग: ["driving", "dl", "parivahan"],
  लाइसेंस: ["licence", "license", "dl"],
  पासपोर्ट: ["passport", "psk"],
  जन्म: ["birth"],
  मृत्यु: ["death"],
  आय: ["income"],
  जाति: ["caste"],
  निवास: ["residence", "domicile"],
  विवाह: ["marriage"],
  राशन: ["ration", "pds", "nfsa", "residence"],
  फोटो: ["photo", "photograph"],
  फ़ोटो: ["photo", "photograph"],
  मोबाइल: ["mobile", "phone"],
  फोन: ["mobile", "phone"],
  फ़ोन: ["mobile", "phone"],
  पता: ["address", "residence"],
  नाम: ["name"],
  जन्मतिथि: ["dob", "birth"],
  सुधार: ["correct", "correction"],
  सुधारें: ["correct", "correction"],
  बदलें: ["change", "update"],
  अपडेट: ["update", "change"],
  नवीनीकरण: ["renew", "renewal"],
  रिन्यू: ["renew", "renewal"],
  खोया: ["lost", "missing"],
  खो: ["lost", "missing"],
  डाउनलोड: ["download", "pdf"],
  बायोमेट्रिक: ["biometric", "fingerprint"],
  भूमि: ["land", "mutation"],
};

const INTENT_RULES: Array<{ intent: SearchIntentCategory; terms: string[] }> = [
  { intent: "replace-lost", terms: ["lost", "missing", "stolen", "misplaced", "reprint", "duplicate", "damaged", "torn", "खोया", "खो", "गुम", "डुप्लिकेट", "रीप्रिंट"] },
  { intent: "renew", terms: ["renew", "renewal", "expired", "expiry", "reissue", "re-issue", "नवीनीकरण", "रिन्यू"] },
  { intent: "download", terms: ["download", "pdf", "e-aadhaar", "e-pan", "e-epic", "e-udid", "digilocker", "print", "डाउनलोड"] },
  { intent: "correct", terms: ["correct", "correction", "mistake", "wrong", "spelling", "rectify", "error", "fix", "सुधार", "सुधारें", "गलत", "गलती", "त्रुटि"] },
  { intent: "check-status", terms: ["status", "track", "verify", "authenticity", "check", "स्थिति", "ट्रैक", "जाँच"] },
  { intent: "update", terms: ["change", "update", "shift", "link", "seeding", "modify", "photo", "photograph", "mobile", "address", "email", "biometric", "बदलें", "अपडेट", "बदलना", "जोड़ें"] },
  { intent: "apply", terms: ["apply", "new", "register", "registration", "enrol", "enroll", "नया", "आवेदन", "पंजीकरण"] },
];

export function normalizeQueryTokens(rawQuery: string): string[] {
  const cleaned = rawQuery
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0 && !STOP_WORDS.has(token));

  return Array.from(new Set(cleaned));
}

export function detectSearchIntent(rawQuery: string): SearchIntentCategory | null {
  const tokens = rawQuery
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

  for (const rule of INTENT_RULES) {
    if (tokens.some((t) => rule.terms.includes(t))) {
      return rule.intent;
    }
  }
  return null;
}

function emptyCounts(): Record<SearchIntentCategory, number> {
  return {
    apply: 0,
    update: 0,
    correct: 0,
    download: 0,
    renew: 0,
    "replace-lost": 0,
    "check-status": 0,
  };
}

function scoreEntry(
  entry: SmartSearchEntry,
  rawQueryLower: string,
  tokens: string[],
  detectedIntent: SearchIntentCategory | null,
  hindiEntries?: Record<string, SmartSearchHiTranslation>
): { score: number; matchedTerms: string[] } {
  const hiEntry = hindiEntries?.[entry.id];
  const titleLower = `${entry.title} ${entry.titleTe} ${hiEntry?.titleHi ?? ""}`.toLowerCase();
  const docLower = `${entry.docName} ${entry.docNameTe} ${hiEntry?.docNameHi ?? ""}`.toLowerCase();
  const descLower = `${entry.description} ${entry.descriptionTe} ${hiEntry?.descriptionHi ?? ""}`.toLowerCase();
  const keywordsJoined = [...entry.keywords, ...(hiEntry?.keywordsHi ?? [])].join(" ").toLowerCase();
  const haystack = `${titleLower} ${docLower} ${descLower} ${keywordsJoined}`;

  let score = 0;
  const matchedTerms: string[] = [];

  if (rawQueryLower.length >= 3 && keywordsJoined.includes(rawQueryLower)) {
    score += 45;
  }
  if (rawQueryLower.length >= 3 && titleLower.includes(rawQueryLower)) {
    score += 40;
  }

  for (const token of tokens) {
    const candidates = [token, ...(SYNONYM_MAP[token] || [])];
    let tokenMatched = false;

    for (const candidate of candidates) {
      const exactWeight = candidate === token ? 1 : 0.72;
      if (docLower.includes(candidate)) {
        score += 18 * exactWeight;
        tokenMatched = true;
      }
      if (titleLower.includes(candidate)) {
        score += 22 * exactWeight;
        tokenMatched = true;
      }
      if (keywordsJoined.includes(candidate)) {
        score += 16 * exactWeight;
        tokenMatched = true;
      } else if (descLower.includes(candidate)) {
        score += 8 * exactWeight;
        tokenMatched = true;
      }
    }

    if (tokenMatched) {
      matchedTerms.push(token);
    }
  }

  if (tokens.length > 1 && matchedTerms.length === tokens.length) {
    score += 28;
  } else if (tokens.length > 1 && matchedTerms.length >= 2) {
    score += matchedTerms.length * 10;
  } else if (tokens.length >= 2 && matchedTerms.length === 1 && !haystack.includes(tokens[0])) {
    score -= 4;
  }

  if (detectedIntent) {
    if (entry.intentCategory === detectedIntent) {
      score += 22;
    } else if (
      (detectedIntent === "update" || detectedIntent === "correct") &&
      (entry.intentCategory === "update" || entry.intentCategory === "correct")
    ) {
      score += 10;
    } else if (entry.kind === "document" && detectedIntent !== "apply") {
      score -= 6;
    }
  }

  if (entry.kind !== "document" && detectedIntent) {
    score += 5;
  }

  return { score, matchedTerms };
}

export class StructuredSearchProvider implements SearchProvider {
  readonly id = "structured-intent-v1";

  search(query: string, options: SmartSearchOptions = {}): SmartSearchResponse {
    const trimmed = query.trim();
    const safety = detectSensitiveInput(trimmed);
    const counts = emptyCounts();

    if (safety.isSensitive) {
      return {
        query: trimmed,
        blocked: true,
        sensitiveReason: safety.warningMessage ?? undefined,
        detectedIntent: null,
        matches: [],
        intentCounts: counts,
      };
    }

    const intentFilter = options.intentFilter ?? "all";
    const limit = options.limit ?? 12;

    if (!trimmed) {
      const defaults = SMART_SEARCH_INDEX.filter(
        (entry) => intentFilter === "all" || entry.intentCategory === intentFilter
      );
      for (const item of SMART_SEARCH_INDEX) {
        counts[item.intentCategory] += 1;
      }
      return {
        query: "",
        blocked: false,
        detectedIntent: null,
        matches: defaults.slice(0, limit).map((entry) => ({
          entry,
          score: 1,
          matchedTerms: [],
        })),
        intentCounts: counts,
      };
    }

    const rawLower = trimmed.toLowerCase();
    const tokens = normalizeQueryTokens(trimmed);
    const detectedIntent = detectSearchIntent(trimmed);

    const allScored: SmartSearchMatch[] = [];
    for (const entry of SMART_SEARCH_INDEX) {
      const { score, matchedTerms } = scoreEntry(
        entry,
        rawLower,
        tokens,
        detectedIntent,
        options.hindiEntries
      );
      if (score >= 16 && matchedTerms.length > 0) {
        allScored.push({ entry, score, matchedTerms });
        counts[entry.intentCategory] += 1;
      }
    }

    allScored.sort((a, b) => b.score - a.score);

    const filtered =
      intentFilter === "all"
        ? allScored
        : allScored.filter((m) => m.entry.intentCategory === intentFilter);

    return {
      query: trimmed,
      blocked: false,
      detectedIntent,
      matches: filtered.slice(0, limit),
      intentCounts: counts,
    };
  }
}

const coreSearchProvider = new StructuredSearchProvider();

export function structuredCitizenSearchCore(
  query: string,
  options?: SmartSearchOptions
): SmartSearchResponse {
  return coreSearchProvider.search(query, options);
}
