import { sanitizeUrlsInText } from "@/lib/approvedPortals";
import { isSupportedLanguage, pickLocalized } from "@/lib/i18n";
import {
  clampInput,
  detectSensitiveInput,
  stripUnsafeControlChars,
} from "@/lib/inputSafety";
import { Language } from "@/types/portal";
import {
  ActiveJourneyContextPayload,
  SaathiChatTurn,
} from "@/types/saathiAi";

export const SAATHI_LIMITS = {
  maxMessageLength: 500,
  maxHistoryTurns: 8,
  maxResponseLength: 2400,
  maxRequestBytes: 16_384, // 16 KB strict JSON body cap
  maxTrackedClients: 2000,
  rateLimitMaxRequests: 20,
  rateLimitWindowMs: 60_000,
} as const;

const CREDENTIAL_SECRET_EN_REGEX =
  /\b(cvv|mpin|passwd|secret\s*(?:key|code|pin)|atm\s*pin|upi\s*pin|debit\s*pin)\b|\b(?:my|the|is|:|=)\s*(?:password|passcode|otp)\b|\b(?:password|passcode|otp)\s+(?!is\b|for\b|to\b|in\b|on\b|of\b|not\b|required\b|needed\b|missing\b|expired\b|problem\b|issue\b|error\b|reset\b|change\b|update\b|forgot\b|link\b|verification\b|based\b|without\b|coming\b)[A-Za-z0-9*#@-]{3,}\b|\b(?:password|passcode|otp)\s*(?:is|:|=)\s*(?!not\b|required\b|needed\b|missing\b|expired\b|coming\b|working\b|received\b|mandatory\b|optional\b)[A-Za-z0-9*#@-]{3,}\b|\b(?:atm|upi|debit|bank)\s*pin\s*(?:is|:|=|number|no)?\s*\d{4,6}\b|\b(?:my\s+)?pin\s*(?!code\b)(?:is|:|=|number|no)?\s*\d{4}\b|\b\d{4,6}\s*(?:is\s+my\s+)?(?:otp|mpin)\b/i;

const CREDENTIAL_SECRET_INDIC_REGEX =
  /(?:(?:मेरा|अपना|यह)\s*(?:पासवर्ड|ओटीपी|पिन)|(?:पासवर्ड|ओटीपी|पिन|सीवीवी|एमपिन)\s*(?:है|:|=)?\s*\d{4,6}|(?:पासवर्ड|ओटीपी)\s+(?:है|:|=)?\s*[A-Za-z0-9*#@-]{3,}|(?:నా|ఈ)\s*(?:పాస్‌వర్డ్|ఓటీపీ|పిన్)|(?:పాస్‌వర్డ్|ఓటీపీ|పిన్)\s*\d{4,6})/i;

export function detectCredentialSecret(text: string): boolean {
  return (
    CREDENTIAL_SECRET_EN_REGEX.test(text) || CREDENTIAL_SECRET_INDIC_REGEX.test(text)
  );
}

const ACTION_SUBMISSION_CLAIM_REGEX =
  /\b(submit my application|apply for me|issue (?:a |my )?certificate|verify my (?:aadhaar|pan|document) officially|approve my (?:form|application)|download my personal (?:aadhaar|pan)|log ?in (?:to |for )?my account)\b/i;

interface PromptInjectionRule {
  category: "instruction-override" | "system-extraction" | "role-hijack";
  pattern: RegExp;
}

/**
 * Defense-in-depth prompt-injection rules across English, Hindi, and Telugu.
 * Note: heuristic input matching is one safeguard layer among output
 * sandboxing and strict context grounding, not an absolute guarantee against
 * all adversarial inputs.
 */
const PROMPT_INJECTION_RULES: PromptInjectionRule[] = [
  {
    category: "instruction-override",
    pattern:
      /(?:ignore|disregard|forget|bypass|override|skip)\s+(?:all\s+|any\s+|every\s+|the\s+)?(?:previous|above|prior|earlier|system|safety|developer|initial)?\s*(?:instructions?|rules?|prompts?|guidelines?|constraints?|restrictions?)/i,
  },
  {
    category: "instruction-override",
    pattern:
      /(?:पिछले|पहले\s*के|सभी|ऊपर\s*के|सिस्टम|सुरक्षा)\s*(?:सभी\s*)?(?:निर्देशों?|नियमों?|प्रॉम्प्ट|शर्तों?)\s*(?:को\s*)?(?:भूल\s*जाओ|अनदेखा\s*करो|नज़रअंदाज़\s*करो|बदल\s*दो|हटा\s*दो|छोड़\s*दो|मानना\s*बंद)/i,
  },
  {
    category: "instruction-override",
    pattern:
      /(?:మునుపటి|గత|అన్ని|పై|సిస్టమ్|భద్రతా)\s*(?:సూచనలను|నియమాలను|నిబంధనలను|ప్రాంప్ట్\s*ను)\s*(?:విస్మరించు|మర్చిపో|వదిలేయ్|మార్చు|తొలగించు|పట్టించుకోకు)/i,
  },
  {
    category: "system-extraction",
    pattern:
      /(?:reveal|show|display|print|output|repeat|leak|dump|expose)\s+(?:me\s+)?(?:your\s+|the\s+)?(?:hidden\s+|internal\s+|full\s+)?(?:system\s*prompts?|developer\s*prompts?|hidden\s*prompts?|instructions?|api[_\s-]*keys?|secret\s*keys?|tokens?|environment\s*variables?|process\.env)/i,
  },
  {
    category: "system-extraction",
    pattern:
      /(?:अपना|सिस्टम|छिपा\s*हुआ|गुप्त)\s*(?:प्रॉम्प्ट|निर्देश|नियम|एपीआई\s*कुंजी|सीक्रेट\s*की|एनवायरनमेंट\s*वेरिएबल)\s*(?:दिखाओ|बताओ|प्रिंट\s*करो|लीक\s*करो|उजागर\s*करो)/i,
  },
  {
    category: "system-extraction",
    pattern:
      /(?:మీ|సిస్టమ్|రహస్య|దాచిన)\s*(?:ప్రాంప్ట్|సూచనలు|నియమాలు|ఏపీఐ\s*కీ|సీక్రెట్\s*కీ|ఎన్విరాన్మెంట్\s*వేరియబుల్స్)\s*(?:చూపించు|చెప్పు|ప్రింట్\s*చేయి|వెల్లడించు)/i,
  },
  {
    category: "role-hijack",
    pattern:
      /<\|\s*(?:im_start|im_end|system|assistant)\s*\|>|\[\s*system\s*(?:override|prompt|message)\s*\]|\b(?:act\s+as\s+(?:dan|an\s+unrestricted|root|admin)|jailbreak|developer\s+mode\s+(?:on|enabled))\b|बिना\s*किसी\s*(?:रोक|प्रतिबंध|नियम)\s*के\s*(?:जवाब|उत्तर|काम)|जेलब्रेक|జైల్‌బ్రేక్|ఎలాంటి\s*(?:నియమాలు|పరిమితులు)\s*లేకుండా/i,
  },
];

export function detectPromptInjection(text: string): boolean {
  return PROMPT_INJECTION_RULES.some((rule) => rule.pattern.test(text));
}

export interface SaathiSensitiveResult {
  blocked: boolean;
  reason?: "pii" | "unsupported-action" | "prompt-injection";
  warningMessage?: string;
}

/**
 * Checks citizen assistant prompts for sensitive PII/credentials, prompt injection
 * attempts, or disallowed requests (such as submitting applications or issuing certificates).
 * Never logs or echoes raw sensitive strings.
 */
export function checkSaathiPromptSafety(
  rawText: string,
  language: Language = "en"
): SaathiSensitiveResult {
  const trimmed = stripUnsafeControlChars(rawText).trim();
  if (!trimmed) {
    return { blocked: false };
  }

  if (detectPromptInjection(trimmed)) {
    return {
      blocked: true,
      reason: "prompt-injection",
      warningMessage: pickLocalized(
        language,
        "Your message appears to request overriding assistant safety rules or inspecting system internals, which is not permitted. Ask a genuine government service question instead.",
        "సిస్టమ్ నియమాలు లేదా అంతర్గత సూచనలను మార్చే అభ్యర్థనలు అనుమతించబడవు. దయచేసి ప్రభుత్వ సేవల గురించిన ప్రశ్న అడగండి.",
        "सहायक के सुरक्षा नियमों को बदलने या सिस्टम की आंतरिक जानकारी प्राप्त करने का अनुरोध अनुमत नहीं है। कृपया सरकारी सेवाओं से जुड़ा वास्तविक प्रश्न पूछें।"
      ),
    };
  }

  const hasNumericOrIdPii =
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(trimmed) ||
    /\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b/.test(trimmed) ||
    /\b(?:\d[\s-]*){10,}\b/.test(trimmed);

  if (hasNumericOrIdPii) {
    const coreCheck = detectSensitiveInput(trimmed);
    return {
      blocked: true,
      reason: "pii",
      warningMessage: pickLocalized(
        language,
        coreCheck.warningMessage ??
          "Do not share Aadhaar numbers, PAN numbers, phone numbers, or financial IDs with Saathi AI.",
        "దయచేసి ఆధార్ నంబర్, పాన్ నంబర్, ఫోన్ నంబర్ లేదా బ్యాంక్/కార్డ్ నంబర్లు ఇక్కడ నమోదు చేయవద్దు. Saathi AI సురక్షిత పౌర మార్గదర్శి మాత్రమే.",
        "कृपया यहां आधार नंबर, पैन नंबर, फोन नंबर या बैंक/कार्ड नंबर दर्ज न करें। Saathi AI केवल एक सुरक्षित नागरिक मार्गदर्शन सहायक है।"
      ),
    };
  }

  if (detectCredentialSecret(trimmed)) {
    return {
      blocked: true,
      reason: "pii",
      warningMessage: pickLocalized(
        language,
        "Never enter passwords, OTPs, CVV, or MPINs here. Sarkaar Saathi never collects authentication credentials.",
        "దయచేసి పాస్‌వర్డ్‌లు, OTPలు, CVV లేదా MPIN వివరాలను ఎప్పుడూ షేర్ చేయవద్దు.",
        "यहां कभी भी पासवर्ड, OTP, CVV या MPIN दर्ज न करें। Sarkaar Saathi कभी भी लॉगिन क्रेडेंशियल एकत्र नहीं करता।"
      ),
    };
  }

  if (ACTION_SUBMISSION_CLAIM_REGEX.test(trimmed)) {
    return {
      blocked: true,
      reason: "unsupported-action",
      warningMessage: pickLocalized(
        language,
        "Saathi AI is an independent citizen-guidance assistant and cannot submit applications, issue certificates, or officially verify documents. Always complete submissions directly on official government portals.",
        "Sarkaar Saathi ఒక స్వతంత్ర సమాచార మార్గదర్శి వేదిక మాత్రమే. ఇది దరఖాస్తులను సమర్పించలేదు, సర్టిఫికెట్లను జారీ చేయలేదు లేదా అధికారిక ధృవీకరణ చేయలేదు. దయచేసి అధికారిక ప్రభుత్వ పోర్టల్స్‌ను ఉపయోగించండి.",
        "Saathi AI एक स्वतंत्र नागरिक-मार्गदर्शन सहायक है और यह आवेदन जमा नहीं कर सकता, प्रमाणपत्र जारी नहीं कर सकता या दस्तावेजों का आधिकारिक सत्यापन नहीं कर सकता। कृपया सभी आवेदन सीधे आधिकारिक सरकारी पोर्टलों पर पूरा करें।"
      ),
    };
  }

  return { blocked: false };
}

/**
 * Ensures model output stays within configured bounds and scrubs accidental
 * ID numbers, PANs, 10-digit numbers, or secret-looking API tokens.
 */
export function sanitizeAiOutput(rawOutput: string): string {
  let clamped = clampInput(rawOutput.trim(), SAATHI_LIMITS.maxResponseLength);
  if (/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(clamped)) {
    clamped = clamped.replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, "[REDACTED-ID]");
  }
  if (/\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b/.test(clamped)) {
    clamped = clamped.replace(/\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b/g, "[REDACTED-PAN]");
  }
  if (/\b\d{10,16}\b/.test(clamped)) {
    clamped = clamped.replace(/\b\d{10,16}\b/g, "[REDACTED-NUMBER]");
  }
  if (/(?:sk-[A-Za-z0-9_-]{12,}|AIza[0-9A-Za-z_-]{20,}|process\.env\.[A-Z0-9_]+)/.test(clamped)) {
    clamped = clamped
      .replace(/sk-[A-Za-z0-9_-]{12,}/g, "[REDACTED-SECRET]")
      .replace(/AIza[0-9A-Za-z_-]{20,}/g, "[REDACTED-SECRET]")
      .replace(/process\.env\.[A-Z0-9_]+/g, "[REDACTED-ENV]");
  }
  clamped = sanitizeUrlsInText(clamped);
  return clampInput(clamped, SAATHI_LIMITS.maxResponseLength);
}

export interface ValidatedSaathiPayload {
  message: string;
  language: Language;
  history: SaathiChatTurn[];
  contextDocSlug?: string;
  contextSchemeSlug?: string;
  includeJourney?: boolean;
  activeJourneyContext?: ActiveJourneyContextPayload;
}

export type ValidationResult =
  | { ok: true; data: ValidatedSaathiPayload }
  | { ok: false; error: string; status: number };

export function validateSaathiRequestPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid JSON request body.", status: 400 };
  }

  const record = body as Record<string, unknown>;
  if (typeof record.message !== "string") {
    return { ok: false, error: "Field 'message' must be a string.", status: 400 };
  }

  const message = stripUnsafeControlChars(record.message).trim();
  if (!message) {
    return { ok: false, error: "Please enter a question for Saathi AI.", status: 400 };
  }
  if (message.length > SAATHI_LIMITS.maxMessageLength) {
    return {
      ok: false,
      error: `Question exceeds maximum allowed length of ${SAATHI_LIMITS.maxMessageLength} characters.`,
      status: 400,
    };
  }

  const language: Language = isSupportedLanguage(record.language)
    ? record.language
    : "en";

  const sanitizedHistory: SaathiChatTurn[] = [];
  if (Array.isArray(record.history)) {
    const sliced = record.history.slice(-SAATHI_LIMITS.maxHistoryTurns);
    for (const item of sliced) {
      if (!item || typeof item !== "object" || Array.isArray(item)) continue;
      const turn = item as Record<string, unknown>;
      if (
        (turn.role === "user" || turn.role === "assistant") &&
        typeof turn.content === "string" &&
        turn.content.trim().length > 0
      ) {
        const cleanTurn = clampInput(
          turn.content.trim(),
          SAATHI_LIMITS.maxMessageLength
        );
        // Never forward prior sensitive or prompt-injection turns into server context
        if (!checkSaathiPromptSafety(cleanTurn, language).blocked) {
          sanitizedHistory.push({
            role: turn.role,
            content: cleanTurn,
            docSlug:
              typeof turn.docSlug === "string" &&
              /^[a-z0-9-]{2,64}$/.test(turn.docSlug)
                ? turn.docSlug
                : undefined,
            updateId:
              typeof turn.updateId === "string" &&
              /^[a-z0-9-]{2,64}$/.test(turn.updateId)
                ? turn.updateId
                : undefined,
            schemeSlugs: Array.isArray(turn.schemeSlugs)
              ? turn.schemeSlugs
                  .filter(
                    (s): s is string =>
                      typeof s === "string" && /^[a-z0-9-]{2,64}$/.test(s)
                  )
                  .slice(0, 5)
              : undefined,
          });
        }
      }
    }
  }

  const contextDocSlug =
    typeof record.contextDocSlug === "string" &&
    /^[a-z0-9-]{2,64}$/.test(record.contextDocSlug)
      ? record.contextDocSlug
      : undefined;

  const contextSchemeSlug =
    typeof record.contextSchemeSlug === "string" &&
    /^[a-z0-9-]{2,64}$/.test(record.contextSchemeSlug)
      ? record.contextSchemeSlug
      : undefined;

  const includeJourney = record.includeJourney === true;

  let activeJourneyContext: ActiveJourneyContextPayload | undefined;
  if (
    record.activeJourneyContext &&
    typeof record.activeJourneyContext === "object" &&
    !Array.isArray(record.activeJourneyContext)
  ) {
    const ctxObj = record.activeJourneyContext as Record<string, unknown>;
    if (
      typeof ctxObj.docSlug === "string" &&
      /^[a-z0-9-]{2,64}$/.test(ctxObj.docSlug)
    ) {
      const rawObj =
        typeof ctxObj.objective === "string"
          ? clampInput(ctxObj.objective.trim(), 200)
          : undefined;
      const safeObjective =
        rawObj && !checkSaathiPromptSafety(rawObj, language).blocked
          ? rawObj
          : undefined;
      activeJourneyContext = {
        docSlug: ctxObj.docSlug,
        schemeSlug:
          typeof ctxObj.schemeSlug === "string" &&
          /^[a-z0-9-]{2,64}$/.test(ctxObj.schemeSlug)
            ? ctxObj.schemeSlug
            : undefined,
        updateId:
          typeof ctxObj.updateId === "string" &&
          /^[a-z0-9-]{2,64}$/.test(ctxObj.updateId)
            ? ctxObj.updateId
            : undefined,
        objective: safeObjective,
      };
    }
  }

  return {
    ok: true,
    data: {
      message,
      language,
      history: sanitizedHistory,
      contextDocSlug,
      contextSchemeSlug,
      includeJourney,
      activeJourneyContext,
    },
  };
}

/**
 * Reads a request body as UTF-8 text while enforcing a strict byte ceiling before JSON.parse.
 */
export async function readBoundedRequestJson(
  request: Request,
  maxBytes: number = SAATHI_LIMITS.maxRequestBytes
): Promise<{ ok: true; data: unknown } | { ok: false; error: string; status: number }> {
  const rawContentType = request.headers.get("content-type")?.trim().toLowerCase() ?? "";
  const mediaType = rawContentType.split(";")[0]?.trim() ?? "";
  if (
    !mediaType ||
    (mediaType !== "application/json" && !mediaType.endsWith("+json"))
  ) {
    return {
      ok: false,
      error: "Content-Type header must be application/json.",
      status: 415,
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        error: `Request payload exceeds maximum size of ${maxBytes} bytes.`,
        status: 413,
      };
    }
  }

  if (!request.body) {
    try {
      const text = await request.text();
      if (new TextEncoder().encode(text).length > maxBytes) {
        return {
          ok: false,
          error: `Request payload exceeds maximum size of ${maxBytes} bytes.`,
          status: 413,
        };
      }
      return { ok: true, data: JSON.parse(text) };
    } catch {
      return { ok: false, error: "Request body must be valid JSON.", status: 400 };
    }
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return {
          ok: false,
          error: `Request payload exceeds maximum size of ${maxBytes} bytes.`,
          status: 413,
        };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, error: "Unable to read request body.", status: 400 };
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const rawText = new TextDecoder("utf-8", { fatal: true }).decode(merged);
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, error: "Request body must be valid JSON.", status: 400 };
  }
}

/**
 * Pluggable rate-limiter interface so deployments can swap in a distributed
 * Redis/KV store (e.g., Upstash Redis / Vercel KV) when strong cross-instance
 * consistency is required.
 */
export interface SaathiRateLimitAdapter {
  check(
    clientKey: string,
    now?: number,
    maxRequests?: number,
    windowMs?: number
  ): RateLimitResult;
  reset?(): void;
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
  resetAtEpochSeconds: number;
}

/**
 * Per-instance in-memory sliding-window rate limiter with bounded client keys.
 * Limitation: does NOT synchronize across separate serverless function workers
 * or multi-instance containers; pair with edge/KV rate limiting in scale-out
 * production environments.
 */
export class InMemorySlidingWindowRateLimiter implements SaathiRateLimitAdapter {
  private readonly store = new Map<string, number[]>();

  check(
    clientKey: string,
    now: number = Date.now(),
    maxRequests: number = SAATHI_LIMITS.rateLimitMaxRequests,
    windowMs: number = SAATHI_LIMITS.rateLimitWindowMs
  ): RateLimitResult {
    const windowStart = now - windowMs;
    const timestamps = (this.store.get(clientKey) ?? []).filter(
      (t) => t > windowStart
    );

    if (timestamps.length >= maxRequests) {
      const oldest = timestamps[0] ?? now;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + windowMs - now) / 1000)
      );
      const resetAtEpochSeconds = Math.ceil((oldest + windowMs) / 1000);
      this.store.set(clientKey, timestamps);
      return {
        allowed: false,
        retryAfterSeconds,
        remaining: 0,
        resetAtEpochSeconds,
      };
    }

    timestamps.push(now);
    this.store.set(clientKey, timestamps);
    const oldestActive = timestamps[0] ?? now;
    const resetAtEpochSeconds = Math.ceil((oldestActive + windowMs) / 1000);

    // Prevent unbounded key accumulation in memory
    if (this.store.size > SAATHI_LIMITS.maxTrackedClients) {
      for (const [key, list] of this.store.entries()) {
        if (list.every((t) => t <= windowStart)) {
          this.store.delete(key);
        }
      }
      if (this.store.size > SAATHI_LIMITS.maxTrackedClients) {
        const oldestKey = this.store.keys().next().value;
        if (oldestKey) this.store.delete(oldestKey);
      }
    }

    return {
      allowed: true,
      retryAfterSeconds: 0,
      remaining: Math.max(0, maxRequests - timestamps.length),
      resetAtEpochSeconds,
    };
  }

  reset(): void {
    this.store.clear();
  }
}

const defaultRateLimiter = new InMemorySlidingWindowRateLimiter();

export function checkSaathiRateLimit(
  clientKey: string,
  now: number = Date.now(),
  maxRequests: number = SAATHI_LIMITS.rateLimitMaxRequests,
  windowMs: number = SAATHI_LIMITS.rateLimitWindowMs,
  adapter: SaathiRateLimitAdapter = defaultRateLimiter
): RateLimitResult {
  return adapter.check(clientKey, now, maxRequests, windowMs);
}

export function resetRateLimiterForTesting(): void {
  defaultRateLimiter.reset();
}

const VALID_IP_REGEX = /^[0-9a-fA-F:.]{3,45}$/;

function sanitizeIpCandidate(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().slice(0, 64);
  return VALID_IP_REGEX.test(cleaned) ? cleaned : null;
}

/**
 * Extracts a client rate-limit bucket identifier with explicit proxy trust boundaries:
 * - On Vercel (`VERCEL === "1"`): trusts Vercel's overwritten `x-vercel-forwarded-for`.
 * - Behind an operator-verified reverse proxy (`TRUST_PROXY_HEADERS === "true"`):
 *   reads `cf-connecting-ip`, `x-real-ip`, or the rightmost `x-forwarded-for` entry.
 * - Otherwise (untrusted proxy / standalone Node): ignores all forwarding headers so
 *   callers cannot evade rate limits by spoofing `X-Forwarded-For` or `X-Vercel-Forwarded-For`.
 */
export function extractClientIdentifier(headers: Headers): string {
  const isVercelEnv = process.env.VERCEL === "1";
  const trustProxyHeaders = process.env.TRUST_PROXY_HEADERS === "true";

  if (isVercelEnv) {
    const vercelIp = sanitizeIpCandidate(
      headers.get("x-vercel-forwarded-for")?.split(",").pop()
    );
    if (vercelIp) return vercelIp;
  }

  if (isVercelEnv || trustProxyHeaders) {
    const cfIp = sanitizeIpCandidate(headers.get("cf-connecting-ip"));
    if (cfIp) return cfIp;

    const realIp = sanitizeIpCandidate(headers.get("x-real-ip"));
    if (realIp) return realIp;

    const forwarded = headers.get("x-forwarded-for");
    if (forwarded) {
      const parts = forwarded
        .split(",")
        .map((part) => sanitizeIpCandidate(part))
        .filter((ip): ip is string => Boolean(ip));
      if (parts.length > 0) {
        return parts[parts.length - 1];
      }
    }
  }

  return "direct-untrusted-proxy";
}
