import { describe, it, expect } from "vitest";
import { DOCUMENTS } from "@/data/documents";

describe("Telugu document guide translations", () => {
  it("covers all 18 document guides and matches section counts", () => {
    expect(DOCUMENTS).toHaveLength(18);
    for (const doc of DOCUMENTS) {
      expect(doc.te, `Missing Telugu guide for ${doc.slug}`).toBeDefined();
      expect(doc.te?.whatIsIt.length).toBeGreaterThan(20);
      expect(doc.te?.whyRequired).toHaveLength(doc.whyRequired.length);
      expect(doc.te?.whoIsEligible).toHaveLength(doc.whoIsEligible.length);
      expect(doc.te?.whereToApply).toHaveLength(doc.whereToApply.length);
      expect(doc.te?.requiredDocuments).toHaveLength(doc.requiredDocuments.length);
      expect(doc.te?.originalsToCarry).toHaveLength(doc.originalsToCarry.length);
      expect(doc.te?.applicationProcedure).toHaveLength(
        doc.applicationProcedure.length
      );
      expect(doc.te?.faqs).toHaveLength(doc.faqs.length);
    }
  });
});
