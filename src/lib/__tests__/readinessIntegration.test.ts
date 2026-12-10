import { describe, expect, it } from "vitest";
import { getChecklistTemplateBySlug } from "@/data/checklists";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { READINESS_RULES } from "@/data/readinessRules";
import { READINESS_RULES_HI } from "@/data/readinessRulesHi";
import { buildSchemeRuleHiTranslation } from "@/data/schemeReadinessHi";
import { SCHEMES } from "@/data/schemes";
import { SCHEMES_HI } from "@/data/schemesHi";
import {
  isApprovedOfficialUrl,
  SAFE_PORTAL_FALLBACK_URL,
} from "@/lib/approvedPortals";
import { buildCitizenJourney } from "@/lib/journeyEngine";
import { evaluateCitizenReadiness } from "@/lib/readinessEngine";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";

describe("Citizen Readiness Integration, Security, and Multilingual Audits", () => {
  it("enforces approved official HTTPS portals across all 10 readiness rules and all 17 welfare schemes", () => {
    for (const rule of READINESS_RULES) {
      expect(
        isApprovedOfficialUrl(rule.officialSourceUrl),
        `Unapproved sourceUrl in ${rule.id}: ${rule.officialSourceUrl}`
      ).toBe(true);
      expect(
        isApprovedOfficialUrl(rule.officialApplicationUrl),
        `Unapproved applicationUrl in ${rule.id}: ${rule.officialApplicationUrl}`
      ).toBe(true);
    }

    for (const scheme of SCHEMES) {
      expect(
        isApprovedOfficialUrl(scheme.officialInformationUrl),
        `Unapproved info URL in scheme ${scheme.slug}: ${scheme.officialInformationUrl}`
      ).toBe(true);
      expect(
        isApprovedOfficialUrl(scheme.officialApplicationUrl),
        `Unapproved app URL in scheme ${scheme.slug}: ${scheme.officialApplicationUrl}`
      ).toBe(true);
    }
  });

  it("ensures every readiness docSlug, prerequisiteDocSlug, checklistHref, and nested targetId maps cleanly to existing data", () => {
    const validRuleIds = new Set(READINESS_RULES.map((r) => r.id));

    for (const rule of READINESS_RULES) {
      expect(getDocumentSummaryBySlug(rule.docSlug)).toBeDefined();
      for (const pg of rule.proofGroups) {
        for (const pSlug of pg.prerequisiteDocSlugs ?? []) {
          expect(getDocumentSummaryBySlug(pSlug)).toBeDefined();
        }
        for (const opt of pg.options) {
          if (opt.docSlug) {
            expect(getDocumentSummaryBySlug(opt.docSlug)).toBeDefined();
          }
        }
      }

      // Run a full all-missing evaluation to inspect generated recovery links
      const missingProofs: Record<string, "missing"> = {};
      for (const pg of rule.proofGroups) {
        for (const opt of pg.options) {
          missingProofs[opt.id] = "missing";
        }
      }
      const answers: Record<string, string> = {};
      for (const q of rule.questions) {
        answers[q.id] = q.qualifyingValues[0] ?? "yes";
      }
      const res = evaluateCitizenReadiness(rule, {
        questionAnswers: answers,
        proofAvailability: missingProofs,
      });

      for (const item of res.missingPrerequisites) {
        expect(item.isInvalidReference).not.toBe(true);
        if (item.readinessTargetId) {
          expect(validRuleIds.has(item.readinessTargetId)).toBe(true);
        }
        if (item.checklistHref) {
          const slug = item.checklistHref.replace("/checklist?doc=", "");
          expect(getChecklistTemplateBySlug(slug)).toBeDefined();
        }
        if (item.guideHref) {
          const slug = item.guideHref.replace("/documents/", "");
          expect(getDocumentSummaryBySlug(slug)).toBeDefined();
        }
      }
    }

    for (const scheme of SCHEMES) {
      for (const req of scheme.requiredDocuments) {
        if (req.docSlug) {
          expect(getDocumentSummaryBySlug(req.docSlug)).toBeDefined();
        }
      }
    }
  });

  it("verifies 100% Hindi and Telugu translation completeness for all readiness rules and dynamic scheme prompts", () => {
    for (const rule of READINESS_RULES) {
      expect(rule.titleTe.trim().length).toBeGreaterThan(0);
      expect(rule.summaryTe.trim().length).toBeGreaterThan(0);
      expect(rule.verificationNoteTe.trim().length).toBeGreaterThan(0);

      const hi = READINESS_RULES_HI[rule.id];
      expect(hi, `Missing Hindi translation for rule ${rule.id}`).toBeDefined();
      expect(hi.title.trim().length).toBeGreaterThan(0);
      expect(hi.summary.trim().length).toBeGreaterThan(0);

      for (const q of rule.questions) {
        expect(q.promptTe.trim().length).toBeGreaterThan(0);
        const hq = hi.questions[q.id];
        expect(hq, `Missing Hindi question ${rule.id}.${q.id}`).toBeDefined();
        expect(hq.prompt.trim().length).toBeGreaterThan(0);
        if (q.options) {
          for (const opt of q.options) {
            expect(opt.labelTe.trim().length).toBeGreaterThan(0);
            expect(
              hq.options?.[opt.value],
              `Missing Hindi option ${rule.id}.${q.id}.${opt.value}`
            ).toBeTruthy();
          }
        }
      }

      for (const pg of rule.proofGroups) {
        expect(pg.titleTe.trim().length).toBeGreaterThan(0);
        const hpg = hi.proofGroups[pg.id];
        expect(hpg, `Missing Hindi proofGroup ${rule.id}.${pg.id}`).toBeDefined();
        for (const opt of pg.options) {
          expect(opt.labelTe.trim().length).toBeGreaterThan(0);
          expect(
            hpg.options?.[opt.id],
            `Missing Hindi proof option ${rule.id}.${pg.id}.${opt.id}`
          ).toBeTruthy();
        }
      }
    }

    for (const scheme of SCHEMES) {
      const sHi = SCHEMES_HI[scheme.slug];
      expect(sHi, `Missing SCHEMES_HI for ${scheme.slug}`).toBeDefined();
      const builtHi = buildSchemeRuleHiTranslation(scheme, [], sHi);
      expect(builtHi.title).toBe(sHi.name);
      expect(builtHi.questions["scheme-occupation"]?.options?.farmer).toBeTruthy();
      expect(builtHi.questions["scheme-income"]?.options?.["low-under-3l"]).toBeTruthy();
    }
  });

  it("ensures every scheme slug from Readiness links (/journey?scheme=...) resolves a 7-step journey", () => {
    for (const scheme of SCHEMES) {
      const journeyGoal = `Tell me how to apply for scheme ${scheme.slug.replace(/-/g, " ")}`;
      const knowledge = retrieveVerifiedKnowledge(journeyGoal, []);
      expect(
        knowledge.matchedSchemes?.some((m) => m.slug === scheme.slug),
        `Failed to resolve scheme ${scheme.slug} for /journey?scheme=${scheme.slug}`
      ).toBe(true);
      const journey = buildCitizenJourney(knowledge, journeyGoal);
      expect(journey).not.toBeNull();
      expect(journey?.steps).toHaveLength(7);
    }
  });

  it("filters unapproved external URLs out of recommendedActions while never failing on unknown inputs", () => {
    const tamperedRule = {
      ...READINESS_RULES[0]!,
      officialSourceUrl: "https://evil-phishing.example.com/fake",
      officialApplicationUrl: "https://evil-phishing.example.com/apply",
    };
    const res = evaluateCitizenReadiness(tamperedRule, {
      questionAnswers: {
        "mobile-linked-otp": "yes-linked",
        "address-basis": "own-poa",
        "fee-window-check": "yes",
      },
      proofAvailability: { "aad-poa-passport": "have" },
    });

    const externalHrefs = res.recommendedActions
      .filter((a) => a.external)
      .map((a) => a.href);
    expect(externalHrefs).toEqual([]);
    expect(isApprovedOfficialUrl(res.sourceUrl)).toBe(false);
    expect(SAFE_PORTAL_FALLBACK_URL).toBe("https://services.india.gov.in/");
  });
});
