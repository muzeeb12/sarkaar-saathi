import { NextResponse } from "next/server";
import {
  getSaathiRuntimeStatus,
  runSaathiAssistant,
} from "@/lib/ai/saathiService";
import {
  checkSaathiRateLimit,
  checkSaathiPromptSafety,
  extractClientIdentifier,
  readBoundedRequestJson,
  SAATHI_LIMITS,
  validateSaathiRequestPayload,
} from "@/lib/saathiSafety";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "X-Content-Type-Options": "nosniff",
};

function jsonError(
  error: string,
  status: number,
  extraBody: Record<string, unknown> = {},
  extraHeaders: Record<string, string> = {}
) {
  return NextResponse.json(
    { error, ...extraBody },
    {
      status,
      headers: {
        ...NO_STORE_HEADERS,
        ...extraHeaders,
      },
    }
  );
}

export async function GET() {
  const status = getSaathiRuntimeStatus();
  return NextResponse.json(
    {
      status: "ok",
      mode: status.mode,
      providerName: status.providerName,
      demoModeActive: status.demoModeActive,
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  const clientKey = extractClientIdentifier(request.headers);
  const rate = checkSaathiRateLimit(clientKey);
  const rateHeaders = {
    "X-RateLimit-Limit": String(SAATHI_LIMITS.rateLimitMaxRequests),
    "X-RateLimit-Remaining": String(rate.remaining),
    "X-RateLimit-Reset": String(rate.resetAtEpochSeconds),
  };

  if (!rate.allowed) {
    return jsonError(
      "Too many requests. Please wait a moment before asking again.",
      429,
      { retryAfterSeconds: rate.retryAfterSeconds },
      { ...rateHeaders, "Retry-After": String(rate.retryAfterSeconds) }
    );
  }

  const bodyRead = await readBoundedRequestJson(
    request,
    SAATHI_LIMITS.maxRequestBytes
  );
  if (!bodyRead.ok) {
    return jsonError(bodyRead.error, bodyRead.status, {}, rateHeaders);
  }

  const validation = validateSaathiRequestPayload(bodyRead.data);
  if (!validation.ok) {
    return jsonError(validation.error, validation.status, {}, rateHeaders);
  }

  const {
    message,
    language,
    history,
    contextDocSlug,
    contextSchemeSlug,
    includeJourney,
    activeJourneyContext,
  } = validation.data;

  // Reject PII, prompt-injection attempts, or disallowed actions cleanly at API boundary
  const safety = checkSaathiPromptSafety(message, language);
  if (safety.blocked) {
    return jsonError(
      safety.warningMessage ?? "Request rejected by Saathi AI safety policy.",
      400,
      {
        reason: safety.reason,
        verificationStatus: "safety-refusal",
      },
      rateHeaders
    );
  }

  try {
    const result = await runSaathiAssistant({
      message,
      language,
      history,
      contextDocSlug,
      contextSchemeSlug,
      includeJourney,
      activeJourneyContext,
    });

    return NextResponse.json(result, {
      status: 200,
      headers: { ...NO_STORE_HEADERS, ...rateHeaders },
    });
  } catch {
    return jsonError(
      language === "te"
        ? "సమాధానం రూపొందించడంలో తాత్కాలిక లోపం ఏర్పడింది. దయచేసి మళ్ళీ ప్రయత్నించండి."
        : language === "hi"
          ? "नागरिक मार्गदर्शन तैयार करने में अस्थायी त्रुटि हुई। कृपया पुनः प्रयास करें।"
          : "Temporary error generating citizen guidance. Please try again.",
      500,
      {},
      rateHeaders
    );
  }
}
