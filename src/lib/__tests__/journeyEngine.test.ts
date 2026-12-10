import { afterEach, describe, expect, it } from "vitest";
import { SCHEMES } from "@/data/schemes";
import { buildCitizenJourney } from "@/lib/journeyEngine";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";
import { runSaathiAssistant } from "@/lib/ai/saathiService";

describe("journeyEngine & Saathi journey integration", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("generates complete 7-step bilingual journeys for all canonical citizen objectives", () => {
    const cases = [
      { query: "I lost my PAN card.", expectedSlug: "pan-card", expectedUpdate: "pan-reprint" },
      { query: "I want to update my Aadhaar address.", expectedSlug: "aadhaar-card", expectedUpdate: "address" },
      { query: "I need an income certificate.", expectedSlug: "income-certificate" },
      { query: "I want to apply for a passport.", expectedSlug: "passport" },
      { query: "Section 15 birth correction in birth certificate.", expectedSlug: "birth-certificate", expectedUpdate: "birth-correction" },
    ];

    for (const tc of cases) {
      const knowledge = retrieveVerifiedKnowledge(tc.query, [], "en");
      const journey = buildCitizenJourney(knowledge, tc.query);
      expect(journey, `Failed for ${tc.query}`).toBeDefined();
      expect(journey?.docSlug).toBe(tc.expectedSlug);
      if (tc.expectedUpdate) {
        expect(journey?.updateId).toBe(tc.expectedUpdate);
      }
      expect(journey?.steps).toHaveLength(7);

      for (const step of journey!.steps) {
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.titleTe.trim().length).toBeGreaterThan(0);
        expect(step.explanation.trim().length).toBeGreaterThan(0);
        expect(step.explanationTe.trim().length).toBeGreaterThan(0);
        expect(step.officialSource.url).toMatch(/^https:\/\//);
        expect(step.internalGuideLink.href).toMatch(/^\//);
      }
    }
  });

  it("returns undefined journey for unsupported services without fabricating data", () => {
    const knowledge = retrieveVerifiedKnowledge("Can you book a train ticket?", [], "en");
    const journey = buildCitizenJourney(knowledge, "Can you book a train ticket?");
    expect(journey).toBeUndefined();
    expect(knowledge.verificationStatus).toBe("unsupported");
  });

  it("handles journey generation and personalized follow-up via runSaathiAssistant", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    const initial = await runSaathiAssistant({
      message: "I lost my PAN card.",
      language: "en",
      includeJourney: true,
    });

    expect(initial.journey).toBeDefined();
    expect(initial.journey?.docSlug).toBe("pan-card");
    expect(initial.journey?.steps).toHaveLength(7);

    const followUp = await runSaathiAssistant({
      message: "Can I do it online?",
      language: "en",
      includeJourney: false,
      activeJourneyContext: {
        docSlug: initial.journey!.docSlug,
        updateId: initial.journey!.updateId,
        objective: initial.journey!.objective,
      },
    });

    expect(followUp.identifiedDocSlug).toBe("pan-card");
    expect(followUp.identifiedUpdateId).toBe("pan-reprint");
    expect(followUp.answer).toContain("Online");
    expect(followUp.sources.some((s) => s.url.includes("proteantech.in"))).toBe(true);
  });

  it("supports Telugu objectives cleanly inside journey generation", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    const teRes = await runSaathiAssistant({
      message: "నా ఆధార్ చిరునామా అప్‌డేట్ చేయాలి.",
      language: "te",
      includeJourney: true,
    });

    expect(teRes.language).toBe("te");
    expect(teRes.journey?.docSlug).toBe("aadhaar-card");
    expect(teRes.journey?.serviceTitleTe).toContain("ఆధార్");
    expect(teRes.journey?.steps[0]?.titleTe.length).toBeGreaterThan(0);
  });

  it("builds verified 7-step journeys for PM-KISAN, NSP Scholarships, and AP welfare schemes across EN/TE/HI", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    // 1. PM-KISAN scheme journey & follow-up
    const pmKisanRes = await runSaathiAssistant({
      message: "How do I apply for PM-KISAN?",
      language: "en",
      includeJourney: true,
    });
    expect(pmKisanRes.journey).toBeDefined();
    expect(pmKisanRes.journey?.schemeSlug).toBe("pm-kisan");
    expect(pmKisanRes.journey?.steps).toHaveLength(7);
    expect(pmKisanRes.journey?.verificationStatus).toBe("verified");
    expect(pmKisanRes.journey?.officialPortalUrl).toBe("https://pmkisan.gov.in/");
    expect(pmKisanRes.journey?.steps[2]?.internalGuideLink.href).toBe(
      "/checklist?doc=aadhaar-card"
    );

    const pmKisanFollowUp = await runSaathiAssistant({
      message: "What documents are required?",
      language: "en",
      includeJourney: false,
      activeJourneyContext: {
        docSlug: pmKisanRes.journey!.docSlug,
        schemeSlug: pmKisanRes.journey!.schemeSlug,
        objective: pmKisanRes.journey!.objective,
      },
    });
    expect(pmKisanFollowUp.identifiedSchemeSlugs).toContain("pm-kisan");
    expect(pmKisanFollowUp.sources[0]?.url).toBe("https://pmkisan.gov.in/");

    // 2. NSP Scholarship journey (requires confirmation aggregate notice)
    const nspKnowledge = retrieveVerifiedKnowledge(
      "Tell me about NSP scholarship portal",
      [],
      "en"
    );
    const nspJourney = buildCitizenJourney(
      nspKnowledge,
      "Tell me about NSP scholarship portal"
    );
    expect(nspJourney?.schemeSlug).toBe("nsp-scholarships");
    expect(nspJourney?.verificationStatus).toBe("requires-confirmation");
    expect(nspJourney?.steps[1]?.details.join(" ")).toMatch(
      /multiple separate scholarship/i
    );

    // 3. AP welfare schemes (Annadata Sukhibhava + Thalliki Vandanam with null lastVerified)
    const apKnowledge = retrieveVerifiedKnowledge(
      "How to check AP Annadata Sukhibhava?",
      [],
      "hi"
    );
    const apJourney = buildCitizenJourney(
      apKnowledge,
      "How to check AP Annadata Sukhibhava?"
    );
    expect(apJourney?.schemeSlug).toBe("ap-annadata-sukhibhava");
    expect(apJourney?.serviceTitleHi).toBeTruthy();

    const thallikiKnowledge = retrieveVerifiedKnowledge(
      "Thalliki Vandanam scheme eligibility",
      [],
      "en"
    );
    const thallikiJourney = buildCitizenJourney(
      thallikiKnowledge,
      "Thalliki Vandanam scheme eligibility"
    );
    expect(thallikiJourney?.schemeSlug).toBe("ap-thalliki-vandanam");
    expect(thallikiJourney?.verificationStatus).toBe("requires-confirmation");
    expect(thallikiJourney?.verificationNote).toMatch(/Verification date unavailable/i);
  });

  it("supports all 17 government schemes without errors or missing multilingual steps, and rejects unsupported scheme queries", () => {
    expect(SCHEMES).toHaveLength(17);

    for (const scheme of SCHEMES) {
      const knowledge = retrieveVerifiedKnowledge(
        scheme.name,
        [],
        "en",
        undefined,
        scheme.slug
      );
      const forcedSchemeKnowledge = {
        ...knowledge,
        supported: true,
        document: undefined,
        matchedSchemes: [scheme],
        verificationStatus:
          scheme.verificationStatus === "verified" && scheme.lastVerified !== null
            ? ("verified" as const)
            : ("requires-confirmation" as const),
      };
      const journey = buildCitizenJourney(
        forcedSchemeKnowledge,
        `Guidance for ${scheme.name}`
      );
      expect(journey, `Missing journey for scheme ${scheme.slug}`).toBeDefined();
      expect(journey?.schemeSlug).toBe(scheme.slug);
      expect(journey?.steps).toHaveLength(7);
      expect(journey?.officialPortalUrl).toBe(scheme.officialApplicationUrl);
      for (const step of journey!.steps) {
        expect(step.title.length).toBeGreaterThan(0);
        expect(step.titleTe.length).toBeGreaterThan(0);
        expect(step.titleHi?.length).toBeGreaterThan(0);
      }
    }

    const unsupportedKnowledge = retrieveVerifiedKnowledge(
      "How do I apply for SpaceX Mars colonization subsidy scheme?",
      [],
      "en"
    );
    expect(unsupportedKnowledge.supported).toBe(false);
    expect(
      buildCitizenJourney(
        unsupportedKnowledge,
        "How do I apply for SpaceX Mars colonization subsidy scheme?"
      )
    ).toBeUndefined();
  });

  it("clarifies ambiguous generic certificate requests instead of silently picking Birth Certificate", () => {
    const ambiguous = retrieveVerifiedKnowledge(
      "I need to correct my name on a certificate.",
      [],
      "en"
    );
    expect(ambiguous.clarificationNeeded).toBe(true);
    expect(ambiguous.document).toBeUndefined();
    expect(ambiguous.suggestedActions.some((a) => a.href === "/documents/birth-certificate")).toBe(true);
    expect(ambiguous.suggestedActions.some((a) => a.href === "/documents/caste-certificate")).toBe(true);
    expect(buildCitizenJourney(ambiguous, "I need to correct my name on a certificate.")).toBeUndefined();
  });

  it("links up to two deduplicated valid checklists for schemes and handles schemes with zero checklist matches gracefully", () => {
    // PM-KISAN has aadhaar-card and residence-certificate (land record has no docSlug) -> 2 distinct checklists
    const pmKisanKnowledge = retrieveVerifiedKnowledge("PM-KISAN", [], "en");
    const checklistActions = pmKisanKnowledge.suggestedActions.filter(
      (a) => a.kind === "checklist"
    );
    expect(checklistActions).toHaveLength(2);
    expect(new Set(checklistActions.map((a) => a.href)).size).toBe(2);

    const pmKisanJourney = buildCitizenJourney(pmKisanKnowledge, "Apply for PM-KISAN");
    expect(pmKisanJourney?.steps[2]?.internalGuideLink.href).toMatch(/^\/checklist\?doc=/);
    expect(pmKisanJourney?.steps[2]?.secondaryGuideLinks).toHaveLength(1);
    expect(pmKisanJourney?.steps[2]?.secondaryGuideLinks?.[0]?.href).not.toBe(
      pmKisanJourney?.steps[2]?.internalGuideLink.href
    );

    // Custom/edge scheme with duplicate or no checklist matches degrades safely without invalid /checklist links
    const baseScheme = SCHEMES[0]!;
    const noChecklistScheme = {
      ...baseScheme,
      requiredDocuments: [{ name: "Custom Dept Passbook Only", nameTe: "కస్టమ్ పాస్‌బుక్" }],
    };
    const noChecklistJourney = buildCitizenJourney(
      {
        ...pmKisanKnowledge,
        matchedSchemes: [noChecklistScheme],
      },
      "Guidance"
    );
    expect(noChecklistJourney?.steps[2]?.internalGuideLink.href).toBe("/documents");
    expect(noChecklistJourney?.steps[2]?.secondaryGuideLinks).toBeUndefined();
  });
});
