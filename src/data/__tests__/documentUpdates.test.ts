import { describe, expect, it } from "vitest";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { DOCUMENT_LIFECYCLES } from "@/data/documentUpdates";
import { SMART_SEARCH_INDEX } from "@/data/smartSearchIndex";
import { isApprovedOfficialUrl } from "@/lib/approvedPortals";

describe("documentUpdates lifecycle and update rules integrity", () => {
  it("provides lifecycle and update options for every supported document", () => {
    for (const summary of DOCUMENT_SUMMARIES) {
      const bundle = DOCUMENT_LIFECYCLES[summary.slug];
      expect(bundle, `Missing bundle for ${summary.slug}`).toBeDefined();
      expect(bundle.operations.length).toBeGreaterThan(0);
      expect(bundle.updateOptions.length).toBeGreaterThan(0);
      expect(bundle.officialSourceUrl).toMatch(/^https:\/\//);
      expect(isApprovedOfficialUrl(bundle.officialSourceUrl)).toBe(true);
      expect(bundle.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("marks unconfirmed Aadhaar June 2027 free online update extension claim as requires-confirmation (feeVerified: false)", () => {
    const aadhaar = DOCUMENT_LIFECYCLES["aadhaar-card"];
    const addressOpt = aadhaar.updateOptions.find((o) => o.id === "address");
    expect(addressOpt).toBeDefined();
    expect(addressOpt?.feeVerified).toBe(false);
    expect(addressOpt?.lastVerified).toBe("2026-12-10");
  });

  it("includes all 8 required update options for Aadhaar Card", () => {
    const aadhaar = DOCUMENT_LIFECYCLES["aadhaar-card"];
    const optionIds = aadhaar.updateOptions.map((o) => o.id);
    expect(optionIds).toEqual([
      "photograph",
      "address",
      "mobile",
      "name",
      "dob",
      "gender",
      "email",
      "biometric",
    ]);
  });

  it("populates all 11 guide fields in both English and Telugu for every update option", () => {
    for (const [docSlug, bundle] of Object.entries(DOCUMENT_LIFECYCLES)) {
      const optionIds = new Set(bundle.updateOptions.map((o) => o.id));

      for (const op of bundle.operations) {
        expect(op.title.trim().length, `${docSlug}.${op.id}.title`).toBeGreaterThan(0);
        expect(op.titleTe.trim().length, `${docSlug}.${op.id}.titleTe`).toBeGreaterThan(0);
        if (op.targetUpdateId) {
          expect(
            optionIds.has(op.targetUpdateId),
            `${docSlug} op ${op.id} points to unknown updateId ${op.targetUpdateId}`
          ).toBe(true);
        }
      }

      for (const opt of bundle.updateOptions) {
        expect(opt.title.trim().length, `${docSlug}.${opt.id}`).toBeGreaterThan(0);
        expect(opt.titleTe.trim().length, `${docSlug}.${opt.id}`).toBeGreaterThan(0);
        expect(opt.eligibility.length, `${docSlug}.${opt.id}.eligibility`).toBeGreaterThan(0);
        expect(opt.eligibilityTe.length, `${docSlug}.${opt.id}.eligibilityTe`).toBeGreaterThan(0);
        expect(opt.requiredDocuments.length, `${docSlug}.${opt.id}.requiredDocuments`).toBeGreaterThan(0);
        expect(opt.requiredDocumentsTe.length, `${docSlug}.${opt.id}.requiredDocumentsTe`).toBeGreaterThan(0);
        expect(opt.availabilityNote.trim().length).toBeGreaterThan(0);
        expect(opt.availabilityNoteTe.trim().length).toBeGreaterThan(0);
        expect(opt.steps.length, `${docSlug}.${opt.id}.steps`).toBeGreaterThan(0);
        expect(opt.stepsTe.length, `${docSlug}.${opt.id}.stepsTe`).toBeGreaterThan(0);
        expect(opt.officialPortalUrl).toMatch(/^https:\/\//);
        expect(
          isApprovedOfficialUrl(opt.officialPortalUrl),
          `Unapproved URL ${opt.officialPortalUrl} in ${docSlug}.${opt.id}`
        ).toBe(true);
        expect(opt.fees.trim().length).toBeGreaterThan(0);
        expect(opt.feesTe.trim().length).toBeGreaterThan(0);
        expect(opt.processingTime.trim().length).toBeGreaterThan(0);
        expect(opt.processingTimeTe.trim().length).toBeGreaterThan(0);
        expect(opt.maxPermittedUpdates.trim().length).toBeGreaterThan(0);
        expect(opt.maxPermittedUpdatesTe.trim().length).toBeGreaterThan(0);
        expect(opt.waitingPeriod.trim().length).toBeGreaterThan(0);
        expect(opt.waitingPeriodTe.trim().length).toBeGreaterThan(0);
        expect(opt.lifetimeOrTimeRestrictions.trim().length).toBeGreaterThan(0);
        expect(opt.lifetimeOrTimeRestrictionsTe.trim().length).toBeGreaterThan(0);
        expect(opt.exceptionsAndSpecialConditions.trim().length).toBeGreaterThan(0);
        expect(opt.exceptionsAndSpecialConditionsTe.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("ensures every updateId in SMART_SEARCH_INDEX resolves to a valid update option", () => {
    for (const entry of SMART_SEARCH_INDEX) {
      if (entry.updateId) {
        const bundle = DOCUMENT_LIFECYCLES[entry.docSlug];
        expect(bundle, `Unknown docSlug ${entry.docSlug} in ${entry.id}`).toBeDefined();
        expect(
          bundle.updateOptions.some((o) => o.id === entry.updateId),
          `SmartSearch entry ${entry.id} references missing updateId ${entry.updateId} on ${entry.docSlug}`
        ).toBe(true);
      }
    }
  });
});
