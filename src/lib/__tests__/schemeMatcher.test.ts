import { afterEach, describe, expect, it } from "vitest";
import { SCHEMES, getSchemeBySlug } from "@/data/schemes";
import { runSaathiAssistant } from "@/lib/ai/saathiService";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";
import {
  createEmptySchemeProfile,
  evaluateSchemeEligibility,
  matchSchemesToProfile,
} from "@/lib/schemeMatcher";

describe("schemeMatcher & Saathi AI scheme integration", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("reports missing profile fields cleanly when profile is blank", () => {
    const empty = createEmptySchemeProfile();
    const pmKisan = getSchemeBySlug("pm-kisan")!;
    const evalRes = evaluateSchemeEligibility(pmKisan, empty);
    expect(evalRes.missingInformation).toContain("State of residence");
    expect(evalRes.missingInformation).toContain("Occupation category");
    expect(evalRes.needsConfirmation.length).toBeGreaterThan(0);
  });

  it("matches AP low-income farmer strongly and marks AP state schemes unlikely for other states", () => {
    const apFarmer = matchSchemesToProfile(SCHEMES, {
      state: "Andhra Pradesh",
      ageBand: "26-40",
      occupation: "farmer",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });

    const annadata = apFarmer.find(
      (m) => m.scheme.slug === "ap-annadata-sukhibhava"
    );
    expect(annadata?.relevance).toBe("strong-match");
    expect(annadata?.satisfiedConditions.length).toBeGreaterThanOrEqual(3);

    const karnatakaFarmer = matchSchemesToProfile(SCHEMES, {
      state: "Karnataka",
      ageBand: "26-40",
      occupation: "farmer",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });
    const annadataKarn = karnatakaFarmer.find(
      (m) => m.scheme.slug === "ap-annadata-sukhibhava"
    );
    const pmKisanKarn = karnatakaFarmer.find(
      (m) => m.scheme.slug === "pm-kisan"
    );
    expect(annadataKarn?.relevance).toBe("unlikely-match");
    expect(pmKisanKarn?.relevance).toBe("strong-match");
  });

  it("applies universal 70+ rule for Ayushman Bharat even with higher income", () => {
    const seniorProfile = {
      state: "Andhra Pradesh",
      ageBand: "70-plus" as const,
      occupation: "retired" as const,
      isStudent: "no" as const,
      incomeBand: "above-8l" as const,
    };
    const pmjay = evaluateSchemeEligibility(
      getSchemeBySlug("ayushman-bharat-pmjay")!,
      seniorProfile
    );
    expect(pmjay.relevance).toBe("strong-match");
    expect(pmjay.satisfiedConditions.some((c) => c.includes("70+"))).toBe(true);
  });

  it("answers all required Saathi AI scheme questions and follow-ups with citations", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    const studentRes = await runSaathiAssistant({
      message: "What scholarships are available for students?",
      language: "en",
    });
    expect(studentRes.identifiedSchemeSlugs).toContain("nsp-scholarships");
    expect(
      studentRes.sources.some((s) => s.url.includes("scholarships.gov.in"))
    ).toBe(true);

    const farmerRes = await runSaathiAssistant({
      message: "Which schemes may be relevant to farmers in Andhra Pradesh?",
      language: "en",
    });
    expect(farmerRes.identifiedSchemeSlugs?.[0]).toBe("ap-annadata-sukhibhava");
    expect(farmerRes.verificationStatus).toBe("mixed");

    const housingRes = await runSaathiAssistant({
      message: "Are there housing assistance schemes?",
      language: "en",
    });
    expect(housingRes.identifiedSchemeSlugs).toContain("pmay-urban-2");
    expect(housingRes.identifiedSchemeSlugs).toContain("pmay-gramin");

    const followUp = retrieveVerifiedKnowledge(
      "What documents are needed for this scheme?",
      [
        {
          role: "assistant",
          content: farmerRes.answer,
          schemeSlugs: ["ap-annadata-sukhibhava"],
        },
      ],
      "en"
    );
    expect(followUp.matchedSchemes?.[0]?.slug).toBe("ap-annadata-sukhibhava");
    expect(followUp.focus).toBe("documents");
  });

  it("handles factual-audit rules across PM-KISAN, PMAY-U/G, Sukanya, NTR Bharosa, Deepam 2.0, NSP, and verification states", () => {
    // 1. PM-KISAN: no ₹8L income cap, taxpayer exclusion still flagged
    const highFarmIncome = evaluateSchemeEligibility(getSchemeBySlug("pm-kisan")!, {
      state: "Andhra Pradesh",
      ageBand: "41-59",
      occupation: "farmer",
      isStudent: "no",
      incomeBand: "above-8l",
    });
    expect(highFarmIncome.relevance).toBe("strong-match");
    expect(
      highFarmIncome.needsConfirmation.some((n) => /Income Tax/i.test(n))
    ).toBe(true);

    // 2. PMAY-U 2.0 supports up to ₹9L MIG without hard rejection for above-8l; PMAY-G blocks auto strong-match (SECC waitlist)
    const urbanMig = evaluateSchemeEligibility(getSchemeBySlug("pmay-urban-2")!, {
      state: "Andhra Pradesh",
      ageBand: "26-40",
      occupation: "salaried",
      isStudent: "no",
      incomeBand: "above-8l",
    });
    expect(urbanMig.relevance).not.toBe("unlikely-match");
    expect(urbanMig.needsConfirmation.some((n) => /₹9 Lakh/i.test(n))).toBe(true);

    const ruralHousing = evaluateSchemeEligibility(getSchemeBySlug("pmay-gramin")!, {
      state: "Andhra Pradesh",
      ageBand: "26-40",
      occupation: "farmer",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });
    expect(ruralHousing.relevance).toBe("possible-match");
    expect(ruralHousing.needsConfirmation.some((n) => /SECC-2011/i.test(n))).toBe(
      true
    );

    // 3. Sukanya Samriddhi accepts 18-25 parents and reminds of girl <10 + branch opening
    const youngParent = evaluateSchemeEligibility(
      getSchemeBySlug("sukanya-samriddhi")!,
      {
        state: "Andhra Pradesh",
        ageBand: "18-25",
        occupation: "self-employed",
        isStudent: "no",
        incomeBand: "low-under-3l",
      }
    );
    expect(youngParent.relevance).toBe("strong-match");
    expect(youngParent.needsConfirmation.some((n) => /below 10 years/i.test(n))).toBe(
      true
    );

    // 4. NTR Bharosa separates Widow/PWD (18+) vs Occupational (50+) vs OAP (60+)
    const adultPension = evaluateSchemeEligibility(
      getSchemeBySlug("ap-ntr-bharosa")!,
      {
        state: "Andhra Pradesh",
        ageBand: "26-40",
        occupation: "homemaker",
        isStudent: "no",
        incomeBand: "low-under-3l",
      }
    );
    expect(adultPension.relevance).not.toBe("unlikely-match");
    expect(adultPension.needsConfirmation.some((n) => /Widow/i.test(n))).toBe(true);

    // 5. Deepam 2.0 requires adult female + White Rice Card + LPG in her name (never auto strong-match)
    const deepamCheck = evaluateSchemeEligibility(getSchemeBySlug("ap-deepam-2")!, {
      state: "Andhra Pradesh",
      ageBand: "26-40",
      occupation: "homemaker",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });
    expect(deepamCheck.relevance).toBe("possible-match");
    expect(
      deepamCheck.needsConfirmation.some((n) => /LPG connection/i.test(n))
    ).toBe(true);

    // 6. NSP aggregate disclaimer
    const nspCheck = evaluateSchemeEligibility(getSchemeBySlug("nsp-scholarships")!, {
      state: "Andhra Pradesh",
      ageBand: "18-25",
      occupation: "student",
      isStudent: "yes",
      incomeBand: "low-under-3l",
    });
    expect(nspCheck.needsConfirmation.some((n) => /sub-schemes|multiple Central\/State schemes/i.test(n))).toBe(
      true
    );

    // 7. Outdated / unavailable / null-date verification handling
    const outdatedScheme = {
      ...getSchemeBySlug("ap-thalliki-vandanam")!,
      verificationStatus: "outdated" as const,
      outdatedWarning: "Archived circular — verify replacement order.",
    };
    const outdatedEval = evaluateSchemeEligibility(outdatedScheme, {
      state: "Andhra Pradesh",
      ageBand: "26-40",
      occupation: "homemaker",
      isStudent: "no",
      incomeBand: "low-under-3l",
    });
    expect(outdatedEval.relevance).not.toBe("strong-match");
    expect(
      outdatedEval.needsConfirmation.some((n) => /Archived circular/i.test(n))
    ).toBe(true);
    expect(
      outdatedEval.needsConfirmation.some((n) => /unconfirmed/i.test(n))
    ).toBe(true);
  });
});
