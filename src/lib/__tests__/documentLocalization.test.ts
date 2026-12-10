import { describe, expect, it } from "vitest";
import { getDocumentBySlug } from "@/data/documents";
import { mapDocumentGuideForLanguage } from "@/lib/documentLocalization";

describe("mapDocumentGuideForLanguage", () => {
  it("maps aligned Telugu and Hindi translations cleanly with deterministic item keys", () => {
    const doc = getDocumentBySlug("aadhaar-card")!;
    const hiView = mapDocumentGuideForLanguage(doc, "hi");
    expect(hiView.whatIsIt).toBe(doc.hi?.whatIsIt);
    expect(hiView.requiredDocuments).toHaveLength(doc.requiredDocuments.length);
    expect(hiView.requiredDocuments[0].name).toBe(doc.hi?.requiredDocuments[0].name);
    expect(hiView.requiredDocuments[0].key).toContain("aadhaar-card-req-0");
    expect(hiView.applicationProcedure[0].key).toContain("aadhaar-card-proc-0");
    expect(hiView.faqs[0].key).toContain("aadhaar-card-faq-0");
  });

  it("falls back safely to English when localized array lengths are misaligned", () => {
    const doc = getDocumentBySlug("income-certificate")!;
    const mismatchedDoc = {
      ...doc,
      hi: doc.hi
        ? {
            ...doc.hi,
            requiredDocuments: doc.hi.requiredDocuments.slice(0, 1),
            faqs: doc.hi.faqs.slice(0, 1),
          }
        : undefined,
    };

    const view = mapDocumentGuideForLanguage(mismatchedDoc, "hi");
    expect(view.requiredDocuments).toHaveLength(doc.requiredDocuments.length);
    expect(view.requiredDocuments[0].name).toBe(doc.requiredDocuments[0].name);
    expect(view.faqs[0].questionHi).toBe(doc.faqs[0].questionHi);
  });
});
