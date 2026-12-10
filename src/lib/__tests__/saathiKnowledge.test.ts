import { describe, expect, it } from "vitest";
import { retrieveVerifiedKnowledge } from "@/lib/saathiKnowledge";

describe("saathiKnowledge retrieval", () => {
  it("retrieves Aadhaar address update rule with UIDAI citation", () => {
    const ctx = retrieveVerifiedKnowledge("Can I change my address in Aadhaar?");
    expect(ctx.supported).toBe(true);
    expect(ctx.document?.slug).toBe("aadhaar-card");
    expect(ctx.updateOption?.id).toBe("address");
    expect(ctx.sources.some((s) => s.url.includes("uidai.gov.in"))).toBe(true);
  });

  it("retrieves Aadhaar photograph rule and links checklist + update explorer", () => {
    const ctx = retrieveVerifiedKnowledge("Can I change my Aadhaar photograph?");
    expect(ctx.supported).toBe(true);
    expect(ctx.document?.slug).toBe("aadhaar-card");
    expect(ctx.updateOption?.id).toBe("photograph");
    expect(ctx.suggestedActions.some((a) => a.href.includes("?update=photograph"))).toBe(true);
    expect(ctx.suggestedActions.some((a) => a.href === "/checklist?doc=aadhaar-card")).toBe(true);
  });

  it("retrieves Birth Certificate, Caste documents, Lost PAN, Passport status, and Income eligibility", () => {
    const birth = retrieveVerifiedKnowledge("How can I apply for a birth certificate?");
    expect(birth.document?.slug).toBe("birth-certificate");
    expect(birth.sources.some((s) => s.url.includes("crsorgi.gov.in"))).toBe(true);

    const caste = retrieveVerifiedKnowledge("What documents are required for a caste certificate?");
    expect(caste.document?.slug).toBe("caste-certificate");
    expect(caste.focus).toBe("documents");

    const panLost = retrieveVerifiedKnowledge("I lost my PAN card. What should I do?");
    expect(panLost.document?.slug).toBe("pan-card");
    expect(panLost.updateOption?.id).toBe("pan-reprint");

    const passportStatus = retrieveVerifiedKnowledge("How can I check my passport application status?");
    expect(passportStatus.document?.slug).toBe("passport");
    expect(passportStatus.focus).toBe("status");

    const income = retrieveVerifiedKnowledge("Am I eligible for an income certificate?");
    expect(income.document?.slug).toBe("income-certificate");
    expect(income.focus).toBe("eligibility");
    expect(income.verificationStatus).toBe("mixed");
  });

  it("maintains conversation context during follow-up questions", () => {
    const followUp = retrieveVerifiedKnowledge("What documents are needed for it?", [
      { role: "user", content: "How can I apply for a passport?", docSlug: "passport" },
      { role: "assistant", content: "Apply via Passport Seva.", docSlug: "passport" },
    ]);
    expect(followUp.supported).toBe(true);
    expect(followUp.isFollowUp).toBe(true);
    expect(followUp.document?.slug).toBe("passport");
    expect(followUp.focus).toBe("documents");
  });

  it("marks out-of-scope queries as unsupported without inventing citations", () => {
    const unsupported = retrieveVerifiedKnowledge("What is the weather forecast tomorrow in Delhi?");
    expect(unsupported.supported).toBe(false);
    expect(unsupported.verificationStatus).toBe("unsupported");
    expect(unsupported.sources[0]?.url).toBe("https://services.india.gov.in/");
  });

  it("handles greetings and women/health scheme categories cleanly across languages", () => {
    const hiGreet = retrieveVerifiedKnowledge("नमस्ते", [], "hi");
    expect(hiGreet.supported).toBe(true);
    expect(hiGreet.capabilityHelp).toBe(true);

    const womenSchemes = retrieveVerifiedKnowledge("What schemes are available for women?");
    expect(womenSchemes.supported).toBe(true);
    expect(womenSchemes.matchedSchemes?.length).toBeGreaterThan(0);

    const teRenew = retrieveVerifiedKnowledge("డ్రైవింగ్ లైసెన్స్ పునరుద్ధరణ ఎలా చేయాలి?", [], "te");
    expect(teRenew.supported).toBe(true);
    expect(teRenew.document?.slug).toBe("driving-licence");
    expect(teRenew.updateOption?.id).toBe("dl-renew");
  });

  it("flags unconfirmed Aadhaar June 2027 free-update fees as mixed and avoids fabricated dates on AP schemes", () => {
    const aadhaarAddress = retrieveVerifiedKnowledge(
      "Can I update my Aadhaar address online for free?",
      [],
      "en"
    );
    expect(aadhaarAddress.supported).toBe(true);
    expect(aadhaarAddress.verificationStatus).toBe("mixed");

    const thalliki = retrieveVerifiedKnowledge("Tell me about AP Thalliki Vandanam", [], "en");
    expect(thalliki.supported).toBe(true);
    expect(thalliki.matchedSchemes?.[0]?.slug).toBe("ap-thalliki-vandanam");
    expect(thalliki.sources[0]?.lastVerified).toBeNull();
  });
});
