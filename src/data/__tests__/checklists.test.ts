import { describe, it, expect } from "vitest";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { CHECKLIST_TEMPLATES, getChecklistTemplateBySlug } from "@/data/checklists";

describe("checklist templates coverage", () => {
  it("provides a dedicated checklist for every document summary", () => {
    expect(DOCUMENT_SUMMARIES).toHaveLength(18);
    for (const doc of DOCUMENT_SUMMARIES) {
      const tpl = getChecklistTemplateBySlug(doc.slug);
      expect(tpl, `Missing checklist template for ${doc.slug}`).toBeDefined();
      expect(tpl?.docSlug).toBe(doc.slug);
      expect(tpl?.requiredDocs.length).toBeGreaterThan(0);
    }
  });

  it("returns undefined for unknown slugs instead of falling back", () => {
    expect(getChecklistTemplateBySlug("nonexistent-certificate")).toBeUndefined();
    expect(CHECKLIST_TEMPLATES.length).toBeGreaterThanOrEqual(18);
  });
});
