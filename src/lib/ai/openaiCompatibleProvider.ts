import {
  buildGroundedSystemPrompt,
  SaathiAiProvider,
  SaathiAiProviderError,
  SaathiGenerateParams,
} from "@/lib/ai/provider";

export interface OpenAiCompatibleConfig {
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

export class OpenAICompatibleProvider implements SaathiAiProvider {
  readonly name: string;
  readonly mode = "live-ai" as const;
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(config: OpenAiCompatibleConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = (config.baseUrl || "https://api.openai.com/v1").replace(
      /\/+$/,
      ""
    );
    this.model = config.model || "gpt-4o-mini";
    this.name = `OpenAI (${this.model})`;
  }

  async generateReply(params: SaathiGenerateParams): Promise<string> {
    const systemPrompt = buildGroundedSystemPrompt(
      params.language,
      params.knowledge
    );

    const messages = [
      { role: "system", content: systemPrompt },
      ...params.history.slice(-6).map((turn) => ({
        role: turn.role,
        content: turn.content,
      })),
      { role: "user", content: params.message },
    ];

    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: 0.2,
          max_tokens: 650,
        }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch (err) {
      if (
        err instanceof Error &&
        (err.name === "TimeoutError" || err.name === "AbortError")
      ) {
        throw new SaathiAiProviderError(
          "AI provider request timed out.",
          "PROVIDER_TIMEOUT"
        );
      }
      throw new SaathiAiProviderError(
        "Unable to reach live AI provider endpoint.",
        "PROVIDER_NETWORK_ERROR"
      );
    }

    if (!response.ok) {
      throw new SaathiAiProviderError(
        `AI provider returned HTTP ${response.status}.`,
        "PROVIDER_HTTP_ERROR",
        response.status
      );
    }

    let rawData: unknown;
    try {
      rawData = await response.json();
    } catch {
      throw new SaathiAiProviderError(
        "AI provider returned malformed JSON.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    if (!rawData || typeof rawData !== "object") {
      throw new SaathiAiProviderError(
        "AI provider returned invalid payload structure.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    const data = rawData as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    if (!Array.isArray(data.choices)) {
      throw new SaathiAiProviderError(
        "AI provider response missing choices array.",
        "PROVIDER_MALFORMED_RESPONSE"
      );
    }

    const rawContent = data.choices[0]?.message?.content;
    const content = typeof rawContent === "string" ? rawContent.trim() : "";
    if (!content) {
      throw new SaathiAiProviderError(
        "AI provider returned an empty response.",
        "PROVIDER_EMPTY_RESPONSE"
      );
    }

    return content;
  }
}
