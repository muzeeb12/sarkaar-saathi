import { afterEach, describe, expect, it, vi } from "vitest";
import { GeminiProvider } from "@/lib/ai/geminiProvider";
import { OpenAICompatibleProvider } from "@/lib/ai/openaiCompatibleProvider";
import { SaathiAiProvider, SaathiAiProviderError } from "@/lib/ai/provider";
import {
  resolveAiProviderFromEnv,
  runSaathiAssistant,
} from "@/lib/ai/saathiService";

describe("saathiService & AI providers", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("defaults safely to Demo Mode when API credentials are missing", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;
    process.env.SAATHI_AI_PROVIDER = "auto";

    const provider = resolveAiProviderFromEnv();
    expect(provider.mode).toBe("demo-verified-kb");

    const res = await runSaathiAssistant({
      message: "Can I change my Aadhaar photograph?",
      language: "en",
    });
    expect(res.mode).toBe("demo-verified-kb");
    expect(res.identifiedDocSlug).toBe("aadhaar-card");
    expect(res.identifiedUpdateId).toBe("photograph");
    expect(res.answer).toContain("₹125");
    expect(res.sources.some((s) => s.url.includes("uidai.gov.in"))).toBe(true);
  });

  it("returns localized Telugu answers in Demo Mode", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    const res = await runSaathiAssistant({
      message: "ఆధార్‌లో చిరునామా మార్చుకోవచ్చా?",
      language: "te",
    });
    expect(res.language).toBe("te");
    expect(res.identifiedDocSlug).toBe("aadhaar-card");
    expect(res.identifiedUpdateId).toBe("address");
    expect(res.answer).toContain("ఆధార్");
    expect(res.verificationStatus).toBe("mixed");
    expect(res.verificationNote).toContain("పోర్టల్");
  });

  it("throws typed SaathiAiProviderError on provider HTTP failures", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 })
    );

    const openai = new OpenAICompatibleProvider({ apiKey: "test-key" });
    await expect(
      openai.generateReply({
        message: "Test",
        language: "en",
        history: [],
        knowledge: {
          supported: false,
          isFollowUp: false,
          focus: "overview",
          detectedIntent: null,
          hasChecklist: false,
          verificationStatus: "unsupported",
          verificationNote: "Test",
          sources: [],
          suggestedActions: [],
          promptContextText: "TEST",
        },
      })
    ).rejects.toBeInstanceOf(SaathiAiProviderError);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "quota" }), { status: 429 })
    );
    const gemini = new GeminiProvider({ apiKey: "test-gemini-key" });
    await expect(
      gemini.generateReply({
        message: "Test",
        language: "en",
        history: [],
        knowledge: {
          supported: false,
          isFollowUp: false,
          focus: "overview",
          detectedIntent: null,
          hasChecklist: false,
          verificationStatus: "unsupported",
          verificationNote: "Test",
          sources: [],
          suggestedActions: [],
          promptContextText: "TEST",
        },
      })
    ).rejects.toBeInstanceOf(SaathiAiProviderError);
  });

  it("falls back cleanly to verified knowledge base when live AI provider fails", async () => {
    const failingLiveProvider: SaathiAiProvider = {
      name: "Mock OpenAI",
      mode: "live-ai",
      async generateReply() {
        throw new SaathiAiProviderError("Provider outage", "PROVIDER_HTTP_ERROR", 503);
      },
    };

    const res = await runSaathiAssistant({
      message: "I lost my PAN card. What should I do?",
      language: "en",
      providerOverride: failingLiveProvider,
    });

    expect(res.providerFallbackUsed).toBe(true);
    expect(res.mode).toBe("demo-verified-kb");
    expect(res.providerNotice).toContain("Live AI provider was temporarily unreachable");
    expect(res.identifiedDocSlug).toBe("pan-card");
    expect(res.identifiedUpdateId).toBe("pan-reprint");
  });

  it("handles malformed JSON and timeouts gracefully by throwing SaathiAiProviderError and falling back", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("<html>Gateway Bad Response</html>", {
        status: 200,
        headers: { "Content-Type": "text/html" },
      })
    );

    const malformedOpenai = new OpenAICompatibleProvider({ apiKey: "test-key" });
    const fallbackRes = await runSaathiAssistant({
      message: "Can I change my Aadhaar address?",
      language: "en",
      providerOverride: malformedOpenai,
    });

    expect(fallbackRes.providerFallbackUsed).toBe(true);
    expect(fallbackRes.mode).toBe("demo-verified-kb");
    expect(fallbackRes.identifiedDocSlug).toBe("aadhaar-card");
    expect(fallbackRes.identifiedUpdateId).toBe("address");

    const timeoutErr = new Error("The operation timed out.");
    timeoutErr.name = "TimeoutError";
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(timeoutErr);
    const timeoutGemini = new GeminiProvider({ apiKey: "test-gemini" });
    const timeoutFallback = await runSaathiAssistant({
      message: "Namaste",
      language: "hi",
      providerOverride: timeoutGemini,
    });

    expect(timeoutFallback.providerFallbackUsed).toBe(true);
    expect(timeoutFallback.verificationStatus).toBe("verified");
    expect(timeoutFallback.answer).toContain("Saathi AI");
  });
});
