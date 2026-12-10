import {
  buildGroundedSystemPrompt,
  SaathiAiProvider,
  SaathiAiProviderError,
  SaathiGenerateParams,
} from "@/lib/ai/provider";

export interface GeminiConfig {
  apiKey: string;
  model?: string;
}

export class GeminiProvider implements SaathiAiProvider {
  readonly name: string;
  readonly mode = "live-ai" as const;
  private readonly apiKey: string;
  private readonly model: string;

  constructor(config: GeminiConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model || "gemini-2.5-flash";
    this.name = `Google Gemini (${this.model})`;
  }

  async generateReply(params: SaathiGenerateParams): Promise<string> {
    const systemPrompt = buildGroundedSystemPrompt(
      params.language,
      params.knowledge
    );

    const contents = [
      ...params.history.slice(-6).map((turn) => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.content }],
      })),
      { role: "user", parts: [{ text: params.message }] },
    ];

    let response: Response;
    try {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          this.model
        )}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": this.apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            contents,
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 650,
            },
          }),
          signal: AbortSignal.timeout(15_000),
        }
      );
    } catch (err) {
      if (
        err instanceof Error &&
        (err.name === "TimeoutError" || err.name === "AbortError")
      ) {
        throw new SaathiAiProviderError(
          "Gemini AI request timed out.",
          "PROVIDER_TIMEOUT"
        );
      }
      throw new SaathiAiProviderError(
        "Unable to reach Gemini AI endpoint.",
        "PROVIDER_NETWORK_ERROR"
      );
    }

    if (!response.ok) {
      throw new SaathiAiProviderError(
        `Gemini API returned HTTP ${response.status}.`,
        "PROVIDER_HTTP_ERROR",
        response.status
      );
    }

    let rawData: unknown;
    try {
      rawData = await response.json();
    } catch {
      throw new SaathiAiProviderError(
        "Gemini returned malformed JSON.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    if (!rawData || typeof rawData !== "object") {
      throw new SaathiAiProviderError(
        "Gemini returned invalid payload structure.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    const data = rawData as {
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: unknown }> };
      }>;
    };

    if (!Array.isArray(data.candidates)) {
      throw new SaathiAiProviderError(
        "Gemini response missing candidates array.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    const firstCandidate = data.candidates[0];
    const parts = firstCandidate?.content?.parts;
    const content = Array.isArray(parts)
      ? parts
          .map((p) => (typeof p?.text === "string" ? p.text : ""))
          .join("")
          .trim()
      : "";

    if (!content) {
      throw new SaathiAiProviderError(
        firstCandidate?.finishReason === "SAFETY"
          ? "Gemini blocked generation due to safety filter."
          : "Gemini returned an empty response.",
        "PROVIDER_EMPTY_RESPONSE"
      );
    }

    return content;
  }
}
