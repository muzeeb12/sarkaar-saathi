import { describe, expect, it } from "vitest";
import { SMART_SEARCH_INDEX } from "@/data/smartSearchIndex";
import { structuredCitizenSearch } from "@/lib/smartSearch";

describe("structuredCitizenSearch", () => {
  it("matches natural-language photo update query to Aadhaar Photograph guide", () => {
    const res = structuredCitizenSearch(
      "I want to change my Aadhaar photograph"
    );
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("update");
    expect(res.matches[0]?.entry.docSlug).toBe("aadhaar-card");
    expect(res.matches[0]?.entry.updateId).toBe("photograph");
  });

  it("matches PAN name correction query with correct intent", () => {
    const res = structuredCitizenSearch("How can I correct my name in PAN?");
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("correct");
    expect(res.matches[0]?.entry.docSlug).toBe("pan-card");
    expect(res.matches[0]?.entry.updateId).toBe("pan-name");
  });

  it("matches mobile update in Aadhaar query", () => {
    const res = structuredCitizenSearch("Change mobile number in Aadhaar");
    expect(res.blocked).toBe(false);
    expect(res.matches[0]?.entry.docSlug).toBe("aadhaar-card");
    expect(res.matches[0]?.entry.updateId).toBe("mobile");
  });

  it("matches lost voter ID query with replace-lost intent", () => {
    const res = structuredCitizenSearch("I lost my voter ID");
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("replace-lost");
    expect(res.matches[0]?.entry.docSlug).toBe("voter-id");
    expect(res.matches[0]?.entry.updateId).toBe("voter-replacement");
  });

  it("matches driving licence renewal query with renew intent", () => {
    const res = structuredCitizenSearch("How can I renew my driving licence?");
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("renew");
    expect(res.matches[0]?.entry.docSlug).toBe("driving-licence");
    expect(res.matches[0]?.entry.updateId).toBe("dl-renew");
  });

  it("matches ration card address query to guidance bridge", () => {
    const res = structuredCitizenSearch(
      "I want to change my address in my ration card"
    );
    expect(res.blocked).toBe(false);
    expect(res.matches[0]?.entry.docSlug).toBe("residence-certificate");
    expect(res.matches[0]?.entry.title.toLowerCase()).toContain("ration card");
  });

  it("matches birth certificate download query with download intent", () => {
    const res = structuredCitizenSearch(
      "How can I download my birth certificate?"
    );
    expect(res.blocked).toBe(false);
    expect(res.detectedIntent).toBe("download");
    expect(res.matches[0]?.entry.docSlug).toBe("birth-certificate");
    expect(res.matches[0]?.entry.updateId).toBe("birth-download");
  });

  it("blocks Aadhaar-like numeric PII in search queries", () => {
    const res = structuredCitizenSearch("1234 5678 9012");
    expect(res.blocked).toBe(true);
    expect(res.matches).toEqual([]);
  });

  it("filters results strictly when intentFilter is provided", () => {
    const res = structuredCitizenSearch("", { intentFilter: "renew", limit: 30 });
    expect(res.matches.length).toBeGreaterThanOrEqual(4);
    expect(
      res.matches.every((m) => m.entry.intentCategory === "renew")
    ).toBe(true);
    expect(SMART_SEARCH_INDEX.length).toBeGreaterThanOrEqual(40);
  });
});
