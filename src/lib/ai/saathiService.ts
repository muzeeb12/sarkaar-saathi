import { isApprovedOfficialUrl } from "@/lib/approvedPortals";
import { DemoKnowledgeResponder } from "@/lib/ai/demoKnowledgeResponder";
import { GeminiProvider } from "@/lib/ai/geminiProvider";
import { OpenAICompatibleProvider } from "@/lib/ai/openaiCompatibleProvider";
import { SaathiAiProvider, SaathiAiProviderError } from "@/lib/ai/provider";
import { isSupportedLanguage, pickLocalized } from "@/lib/i18n";
import { buildCitizenJourney } from "@/lib/journeyEngine";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";
import { checkSaathiPromptSafety, sanitizeAiOutput } from "@/lib/saathiSafety";
import { Language } from "@/types/portal";
import {
  ActiveJourneyContextPayload,
  SaathiAiMode,
  SaathiChatTurn,
  SaathiChatResponse,
} from "@/types/saathiAi";

export interface SaathiRuntimeStatus {
  mode: SaathiAiMode;
  providerName: string;
  demoModeActive: boolean;
}

export function resolveAiProviderFromEnv(): SaathiAiProvider {
  const configured = (process.env.SAATHI_AI_PROVIDER || "auto").toLowerCase();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (configured === "demo") {
    return new DemoKnowledgeResponder();
  }

  if (configured === "openai") {
    if (openaiKey) {
      return new OpenAICompatibleProvider({
        apiKey: openaiKey,
        baseUrl: process.env.OPENAI_BASE_URL?.trim(),
        model: process.env.OPENAI_MODEL?.trim(),
      });
    }
    return new DemoKnowledgeResponder();
  }

  if (configured === "gemini") {
    if (geminiKey) {
      return new GeminiProvider({
        apiKey: geminiKey,
        model: process.env.GEMINI_MODEL?.trim(),
      });
    }
    return new DemoKnowledgeResponder();
  }

  // "auto": prefer OpenAI if key configured, else Gemini if key configured, else Demo Mode
  if (openaiKey) {
    return new OpenAICompatibleProvider({
      apiKey: openaiKey,
      baseUrl: process.env.OPENAI_BASE_URL?.trim(),
      model: process.env.OPENAI_MODEL?.trim(),
    });
  }

  if (geminiKey) {
    return new GeminiProvider({
      apiKey: geminiKey,
      model: process.env.GEMINI_MODEL?.trim(),
    });
  }

  return new DemoKnowledgeResponder();
}

export function getSaathiRuntimeStatus(
  providerOverride?: SaathiAiProvider
): SaathiRuntimeStatus {
  const provider = providerOverride ?? resolveAiProviderFromEnv();
  return {
    mode: provider.mode,
    providerName: provider.name,
    demoModeActive: provider.mode === "demo-verified-kb",
  };
}

export interface RunSaathiOptions {
  message: string;
  language?: Language;
  history?: SaathiChatTurn[];
  contextDocSlug?: string;
  contextSchemeSlug?: string;
  includeJourney?: boolean;
  activeJourneyContext?: ActiveJourneyContextPayload;
  providerOverride?: SaathiAiProvider;
}

export async function runSaathiAssistant(
  options: RunSaathiOptions
): Promise<SaathiChatResponse> {
  const language: Language = isSupportedLanguage(options.language)
    ? options.language
    : "en";
  const history = options.history ?? [];

  // 1. Server-side safety & PII guard (defense-in-depth; zero PII sent to any model)
  const safety = checkSaathiPromptSafety(options.message, language);
  if (safety.blocked) {
    return {
      answer:
        safety.warningMessage ??
        "Request blocked for citizen safety. Do not share Aadhaar, PAN, OTPs, or ask Sarkaar Saathi to submit forms.",
      language,
      mode: "demo-verified-kb",
      providerName: "Saathi Safety Guard",
      verificationStatus: "safety-refusal",
      verificationNote: pickLocalized(
        language,
        "Blocked by Saathi AI Privacy & Safety Policy.",
        "గోప్యత మరియు భద్రత కోసం ఈ అభ్యర్థన నిలిపివేయబడింది.",
        "गोपनीयता और सुरक्षा नीति के अंतर्गत यह अनुरोध रोका गया है।"
      ),
      sources: [],
      suggestedActions: [
        {
          label: "Read Privacy & Security Disclosures",
          labelTe: "గోప్యత & భద్రతా వివరాలు చదవండి",
          labelHi: "गोपनीयता और सुरक्षा नीति पढ़ें",
          href: "/privacy",
          kind: "guide",
        },
      ],
    };
  }

  // 2. Structured Verified Knowledge Retrieval (decoupled from generation)
  const effectiveHistory: SaathiChatTurn[] =
    options.activeJourneyContext
      ? [
          ...history,
          {
            role: "assistant",
            content:
              options.activeJourneyContext.objective ||
              `Active Journey: ${options.activeJourneyContext.schemeSlug ?? options.activeJourneyContext.docSlug}`,
            docSlug: options.activeJourneyContext.schemeSlug
              ? undefined
              : options.activeJourneyContext.docSlug,
            updateId: options.activeJourneyContext.updateId,
            schemeSlugs: options.activeJourneyContext.schemeSlug
              ? [options.activeJourneyContext.schemeSlug]
              : undefined,
          },
        ]
      : history;

  const knowledge = retrieveVerifiedKnowledge(
    options.message,
    effectiveHistory,
    language,
    options.contextDocSlug ??
      (options.activeJourneyContext?.schemeSlug
        ? undefined
        : options.activeJourneyContext?.docSlug),
    options.contextSchemeSlug ?? options.activeJourneyContext?.schemeSlug
  );

  const journey = options.includeJourney
    ? buildCitizenJourney(
        knowledge,
        knowledge.isFollowUp && options.activeJourneyContext?.objective
          ? options.activeJourneyContext.objective
          : options.message
      )
    : undefined;

  const activeProvider = options.providerOverride ?? resolveAiProviderFromEnv();
  let finalAnswer: string;
  let finalMode: SaathiAiMode = activeProvider.mode;
  let finalProviderName = activeProvider.name;
  let providerFallbackUsed = false;
  let providerNotice: string | undefined;

  // 3. Generate reply using configured AI provider, or cleanly fall back on provider outage
  try {
    const rawReply = await activeProvider.generateReply({
      message: options.message,
      language,
      history,
      knowledge,
    });
    finalAnswer = sanitizeAiOutput(rawReply);
  } catch (err) {
    if (err instanceof SaathiAiProviderError && activeProvider.mode === "live-ai") {
      const demoFallback = new DemoKnowledgeResponder();
      const rawFallback = await demoFallback.generateReply({
        message: options.message,
        language,
        history,
        knowledge,
      });
      finalAnswer = sanitizeAiOutput(rawFallback);
      finalMode = "demo-verified-kb";
      finalProviderName = `${demoFallback.name} (Fallback)`;
      providerFallbackUsed = true;
      providerNotice = pickLocalized(
        language,
        "Live AI provider was temporarily unreachable; showing grounded answer from verified local knowledge base.",
        "లైవ్ AI సేవ తాత్కాలికంగా అందుబాటులో లేదు; ధృవీకరించబడిన స్థానిక సమాచార ఆధారంతో సమాధానం ఇవ్వబడింది.",
        "लाइव AI सेवा अस्थायी रूप से अनुपलब्ध है; सत्यापित स्थानीय ज्ञान आधार से प्रमाणित उत्तर दिखाया जा रहा है।"
      );
    } else {
      throw err;
    }
  }

  return {
    answer: finalAnswer,
    language,
    mode: finalMode,
    providerName: finalProviderName,
    verificationStatus: knowledge.verificationStatus,
    verificationNote: knowledge.verificationNote,
    identifiedDocSlug: knowledge.document?.slug,
    identifiedDocName: knowledge.document
      ? pickLocalized(
          language,
          knowledge.document.name,
          knowledge.document.nameTe,
          knowledge.document.nameHi
        )
      : undefined,
    identifiedUpdateId: knowledge.updateOption?.id,
    identifiedSchemeSlugs: knowledge.matchedSchemes?.map((s) => s.slug),
    sources: knowledge.sources.filter((src) => isApprovedOfficialUrl(src.url)),
    suggestedActions: knowledge.suggestedActions.filter(
      (action) => !action.external || isApprovedOfficialUrl(action.href)
    ),
    journey,
    providerFallbackUsed,
    providerNotice,
  };
}
