import { describe, expect, it } from "vitest";
import { getChecklistTemplateBySlug } from "@/data/checklists";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { READINESS_RULES, getReadinessRuleById } from "@/data/readinessRules";
import { READINESS_RULES_HI } from "@/data/readinessRulesHi";
import { isApprovedOfficialUrl } from "@/lib/approvedPortals";
import { evaluateCitizenReadiness } from "@/lib/readinessEngine";
import { ReadinessRule } from "@/types/readiness";

describe("Citizen Readiness Checker Engine & Rule Catalog", () => {
  it("covers all 10 priority services with valid portals, honest verification metadata, and EN/TE/HI parity", () => {
    const expectedIds = [
      "aadhaar-address-update",
      "aadhaar-mobile-update",
      "income-certificate",
      "caste-certificate",
      "birth-certificate",
      "pan-card",
      "voter-id",
      "driving-licence",
      "passport",
      "ews-certificate",
    ];
    expect(READINESS_RULES.map((r) => r.id)).toEqual(expectedIds);

    for (const rule of READINESS_RULES) {
      expect(getDocumentSummaryBySlug(rule.docSlug)).toBeDefined();
      expect(isApprovedOfficialUrl(rule.officialSourceUrl)).toBe(true);
      expect(isApprovedOfficialUrl(rule.officialApplicationUrl)).toBe(true);

      const hiRule = READINESS_RULES_HI[rule.id];
      expect(hiRule, `Missing Hindi translation for ${rule.id}`).toBeDefined();
      expect(hiRule?.title.trim().length).toBeGreaterThan(0);

      for (const q of rule.questions) {
        expect(q.promptTe.trim().length).toBeGreaterThan(0);
        expect(hiRule?.questions[q.id]?.prompt.trim().length).toBeGreaterThan(0);
        if (q.options) {
          for (const opt of q.options) {
            expect(opt.labelTe.trim().length).toBeGreaterThan(0);
            expect(hiRule?.questions[q.id]?.options?.[opt.value]).toBeTruthy();
          }
        }
      }

      for (const grp of rule.proofGroups) {
        expect(grp.titleTe.trim().length).toBeGreaterThan(0);
        expect(hiRule?.proofGroups[grp.id]?.title.trim().length).toBeGreaterThan(0);
        for (const opt of grp.options) {
          expect(opt.labelTe.trim().length).toBeGreaterThan(0);
          expect(hiRule?.proofGroups[grp.id]?.options[opt.id]).toBeTruthy();
        }
      }
    }

    // State-varying certificates must never claim verified national GOs
    expect(getReadinessRuleById("income-certificate")?.verificationStatus).toBe(
      "requires-confirmation"
    );
    expect(getReadinessRuleById("income-certificate")?.lastVerified).toBeNull();
    expect(getReadinessRuleById("caste-certificate")?.verificationStatus).toBe(
      "requires-confirmation"
    );
    expect(getReadinessRuleById("caste-certificate")?.lastVerified).toBeNull();
  });

  it("returns verdict 'ready' when applicant is eligible and all mandatory proofs are satisfied", () => {
    const voterRule = getReadinessRuleById("voter-id")!;
    const result = evaluateCitizenReadiness(
      voterRule,
      {
        questionAnswers: {
          "voter-citizen": "yes",
          "voter-age": "18-plus",
          "voter-resident": "yes",
        },
        proofAvailability: {
          "vot-age-birth": "have",
          "vot-res-aadhaar": "have",
        },
      },
      { hiCatalog: READINESS_RULES_HI }
    );

    expect(result.verdict).toBe("ready");
    expect(result.eligibilityStatus).toBe("indicative-eligible");
    expect(result.documentReadinessStatus).toBe("documents-ready");
    expect(result.channelRecommendation).toBe("online-eligible");
    expect(result.missingPrerequisites).toHaveLength(0);
    expect(result.disclaimerHi).toMatch(/गारंटी|प्राधिकरण/);
    expect(
      result.recommendedActions.some(
        (a) => a.external && a.href === "https://voters.eci.gov.in/"
      )
    ).toBe(true);
  });

  it("keeps eligibility and document readiness independent when an eligible applicant misses a mandatory document", () => {
    const aadhaarMobileRule = getReadinessRuleById("aadhaar-mobile-update")!;
    const result = evaluateCitizenReadiness(aadhaarMobileRule, {
      questionAnswers: {
        "in-person-ask-possible": "yes",
        "has-active-sim": "yes",
      },
      proofAvailability: {
        "aad-mob-card": "missing",
      },
    });

    // Citizen IS indicatively eligible, yet NOT ready -> verdict is action-needed
    expect(result.eligibilityStatus).toBe("indicative-eligible");
    expect(result.documentReadinessStatus).toBe("missing-mandatory");
    expect(result.verdict).toBe("action-needed");
    expect(result.channelRecommendation).toBe("offline-required");
    expect(result.missingPrerequisites).toHaveLength(1);
    expect(result.missingPrerequisites[0]?.prerequisiteDocSlug).toBe("aadhaar-card");
    expect(result.missingPrerequisites[0]?.checklistHref).toBe(
      "/checklist?doc=aadhaar-card"
    );
  });

  it("accepts any valid alternative proof inside OR-groups cleanly", () => {
    const voterRule = getReadinessRuleById("voter-id")!;
    const result = evaluateCitizenReadiness(voterRule, {
      questionAnswers: {
        "voter-citizen": "yes",
        "voter-age": "turning-18-upcoming",
        "voter-resident": "yes",
      },
      proofAvailability: {
        // Applicant lacks Birth Certificate, but has Aadhaar/PAN alternative -> group satisfied!
        "vot-age-birth": "missing",
        "vot-age-aadhaar-pan": "have",
        "vot-res-aadhaar": "have",
      },
    });

    expect(result.verdict).toBe("ready");
    expect(result.documentReadinessStatus).toBe("documents-ready");
    expect(result.satisfiedProofGroups.some((g) => g.groupId === "vot-age-group")).toBe(
      true
    );
    expect(result.missingPrerequisites).toHaveLength(0);
  });

  it("handles conditional rules cleanly across Passport DoB cutoff and Aadhaar OTP channel switching", () => {
    const passportRule = getReadinessRuleById("passport")!;
    const post2023MissingBc = evaluateCitizenReadiness(passportRule, {
      questionAnswers: {
        "passport-citizen": "yes",
        "passport-dob-cutoff": "on-after-oct-2023",
      },
      proofAvailability: {
        "pass-poa-aadhaar": "have",
        "pass-dob-bc-mandatory": "missing",
        "pass-ecnr-cert": "have",
      },
    });
    expect(post2023MissingBc.verdict).toBe("action-needed");
    expect(post2023MissingBc.missingPrerequisites[0]?.prerequisiteDocSlug).toBe(
      "birth-certificate"
    );

    const aadhaarAddrRule = getReadinessRuleById("aadhaar-address-update")!;
    const noOtpChannel = evaluateCitizenReadiness(aadhaarAddrRule, {
      questionAnswers: {
        "mobile-linked-otp": "no-not-linked",
        "address-basis": "own-poa",
        "fee-window-check": "yes",
      },
      proofAvailability: {
        "aad-poa-passport": "have",
      },
    });
    expect(noOtpChannel.channelRecommendation).toBe("hybrid-portal-plus-office");
    expect(noOtpChannel.eligibilityStatus).not.toBe("ineligible-indicative");
  });

  it("traces nested prerequisites with deduplication and protects against circular or invalid references", () => {
    const ewsRule = getReadinessRuleById("ews-certificate")!;
    const ewsMissingIncome = evaluateCitizenReadiness(
      ewsRule,
      {
        questionAnswers: {
          "ews-community": "yes",
          "ews-income": "yes",
          "ews-assets": "yes",
        },
        proofAvailability: {
          "ews-id-aadhaar-pan": "have",
          "ews-inc-cert": "missing",
          "ews-land-res": "have",
        },
      },
      { hiCatalog: READINESS_RULES_HI }
    );

    expect(ewsMissingIncome.verdict).toBe("action-needed");
    const prereqSlugs = ewsMissingIncome.missingPrerequisites.map(
      (p) => p.prerequisiteDocSlug
    );
    // Depth 1: income-certificate; Depth 2 (nested from income-certificate): aadhaar-card, voter-id, residence-certificate
    expect(prereqSlugs).toContain("income-certificate");
    expect(prereqSlugs).toContain("residence-certificate");
    expect(new Set(prereqSlugs).size).toBe(prereqSlugs.length);

    // Every generated checklist href must point to an actual checklist template
    for (const missing of ewsMissingIncome.missingPrerequisites) {
      if (missing.checklistHref) {
        const slug = missing.checklistHref.replace("/checklist?doc=", "");
        expect(getChecklistTemplateBySlug(slug)).toBeDefined();
      }
    }

    // Synthetic circular + invalid prerequisite protection test
    const syntheticA: ReadinessRule = {
      ...ewsRule,
      id: "synthetic-a",
      docSlug: "ews-certificate",
      proofGroups: [
        {
          id: "circ-grp",
          title: "Needs Income",
          titleTe: "ఆదాయం",
          requirementKind: "mandatory",
          minimumRequired: 1,
          prerequisiteDocSlugs: ["income-certificate", "non-existent-doc-xyz"],
          options: [{ id: "opt-a", label: "Opt", labelTe: "ఆప్షన్" }],
        },
      ],
    };
    const syntheticB: ReadinessRule = {
      ...ewsRule,
      id: "synthetic-b",
      docSlug: "income-certificate",
      proofGroups: [
        {
          id: "back-edge",
          title: "Needs EWS Loop",
          titleTe: "లూప్",
          requirementKind: "mandatory",
          minimumRequired: 1,
          prerequisiteDocSlugs: ["ews-certificate"],
          options: [{ id: "opt-b", label: "Opt", labelTe: "ఆప్షన్" }],
        },
      ],
    };

    const edgeResult = evaluateCitizenReadiness(
      syntheticA,
      {
        questionAnswers: {
          "ews-community": "yes",
          "ews-income": "yes",
          "ews-assets": "yes",
        },
        proofAvailability: { "circ-grp": "missing" },
      },
      { ruleCatalog: [syntheticA, syntheticB] }
    );

    expect(
      edgeResult.missingPrerequisites.some((p) => p.isCircularReference)
    ).toBe(true);
    expect(
      edgeResult.missingPrerequisites.some(
        (p) => p.isInvalidReference && p.prerequisiteDocSlug === "non-existent-doc-xyz"
      )
    ).toBe(true);
    expect(edgeResult.integrityWarnings.length).toBeGreaterThanOrEqual(2);
    expect(
      edgeResult.recommendedActions.some((a) => a.href.includes("non-existent-doc-xyz"))
    ).toBe(false);
  });

  it("never classifies missing or 'not-sure' answers as ineligible, while enforcing verified statutory bars strictly", () => {
    const ewsRule = getReadinessRuleById("ews-certificate")!;

    // Missing / unsure income -> confirmation-required (NOT ineligible)
    const unsureEws = evaluateCitizenReadiness(ewsRule, {
      questionAnswers: {
        "ews-community": "yes",
        "ews-income": "not-sure",
        "ews-assets": "yes",
      },
      proofAvailability: {
        "ews-id-aadhaar-pan": "have",
        "ews-inc-cert": "have",
        "ews-land-res": "have",
      },
    });
    expect(unsureEws.verdict).toBe("confirmation-required");
    expect(unsureEws.eligibilityStatus).toBe("needs-confirmation");
    expect(unsureEws.conditionsRequiringConfirmation.length).toBeGreaterThan(0);

    // Verified statutory disqualifier (SC/ST/OBC or >= ₹8L) -> not-eligible-indicative
    const barredEws = evaluateCitizenReadiness(ewsRule, {
      questionAnswers: {
        "ews-community": "yes",
        "ews-income": "no",
        "ews-assets": "yes",
      },
      proofAvailability: {
        "ews-id-aadhaar-pan": "have",
        "ews-inc-cert": "have",
        "ews-land-res": "have",
      },
    });
    expect(barredEws.verdict).toBe("not-eligible-indicative");
    expect(barredEws.eligibilityStatus).toBe("ineligible-indicative");

    // Duplicate PAN bar -> not-eligible-indicative
    const panRule = getReadinessRuleById("pan-card")!;
    const duplicatePan = evaluateCitizenReadiness(panRule, {
      questionAnswers: {
        "already-has-pan": "yes",
        "pan-channel": "yes",
      },
      proofAvailability: { "pan-proof-aadhaar": "have" },
    });
    expect(duplicatePan.verdict).toBe("not-eligible-indicative");

    // State-varying rule (`requires-confirmation`) must NOT emit definitive `not-eligible-indicative`
    const incomeRule = getReadinessRuleById("income-certificate")!;
    const stateConfirm = evaluateCitizenReadiness(incomeRule, {
      questionAnswers: {
        "state-residency": "no",
        "state-rules-confirm": "yes",
      },
      proofAvailability: {
        "inc-id-aadhaar": "have",
        "inc-res-cert": "have",
        "inc-ev-docs": "have",
      },
    });
    expect(stateConfirm.verdict).toBe("confirmation-required");
    expect(stateConfirm.eligibilityStatus).toBe("needs-confirmation");
  });
});
