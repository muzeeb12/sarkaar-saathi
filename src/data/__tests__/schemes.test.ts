import { describe, expect, it } from "vitest";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { SCHEME_CATEGORIES, SCHEMES, getSchemeBySlug } from "@/data/schemes";
import { isApprovedOfficialUrl } from "@/lib/approvedPortals";

describe("schemes verified database validation", () => {
  it("covers all 10 required discovery categories with exact audited counts (17 schemes: 11 Central + 6 AP)", () => {
    expect(SCHEME_CATEGORIES).toHaveLength(10);
    expect(SCHEMES).toHaveLength(17);

    for (const cat of SCHEME_CATEGORIES) {
      const matching = SCHEMES.filter((s) => s.categories.includes(cat.slug));
      expect(
        matching.length,
        `Category ${cat.slug} must have at least one scheme`
      ).toBeGreaterThan(0);
    }

    const centralCount = SCHEMES.filter(
      (s) => s.governmentLevel === "Central"
    ).length;
    const apCount = SCHEMES.filter(
      (s) => s.governmentLevel === "State" && s.stateName === "Andhra Pradesh"
    ).length;
    expect(centralCount).toBe(11);
    expect(apCount).toBe(6);
  });

  it("ensures every scheme has bilingual fields, valid official URLs, honest verification metadata, portal roles, and valid document slugs", () => {
    const validDocSlugs = new Set(DOCUMENT_SUMMARIES.map((d) => d.slug));

    for (const scheme of SCHEMES) {
      expect(scheme.name.trim().length).toBeGreaterThan(0);
      expect(scheme.nameTe.trim().length).toBeGreaterThan(0);
      expect(scheme.description.trim().length).toBeGreaterThan(0);
      expect(scheme.descriptionTe.trim().length).toBeGreaterThan(0);
      expect(scheme.eligibilityCriteria.length).toBeGreaterThan(0);
      expect(scheme.eligibilityCriteriaTe.length).toBeGreaterThan(0);
      expect(scheme.benefits.length).toBeGreaterThan(0);
      expect(scheme.benefitsTe.length).toBeGreaterThan(0);
      expect(scheme.requiredDocuments.length).toBeGreaterThan(0);
      expect(scheme.applicationProcedure.length).toBeGreaterThan(0);
      expect(scheme.applicationProcedureTe.length).toBeGreaterThan(0);
      expect(scheme.officialApplicationUrl).toMatch(/^https:\/\//);
      expect(scheme.officialInformationUrl).toMatch(/^https:\/\//);
      expect(
        isApprovedOfficialUrl(scheme.officialApplicationUrl),
        `Unapproved URL on ${scheme.slug}: ${scheme.officialApplicationUrl}`
      ).toBe(true);
      expect(
        isApprovedOfficialUrl(scheme.officialInformationUrl),
        `Unapproved info URL on ${scheme.slug}: ${scheme.officialInformationUrl}`
      ).toBe(true);
      for (const extra of scheme.additionalOfficialLinks ?? []) {
        expect(isApprovedOfficialUrl(extra.url)).toBe(true);
      }
      expect(scheme.actionPortalLabel.trim().length).toBeGreaterThan(0);
      expect(scheme.actionPortalLabelTe.trim().length).toBeGreaterThan(0);
      expect(scheme.infoPortalLabel.trim().length).toBeGreaterThan(0);
      expect(scheme.infoPortalLabelTe.trim().length).toBeGreaterThan(0);
      expect([
        "online-application",
        "beneficiary-status",
        "branch-registration",
        "eligibility-and-application",
      ]).toContain(scheme.actionPortalRole);

      if (scheme.lastVerified !== null) {
        expect(scheme.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
      expect([
        "verified",
        "requires-confirmation",
        "outdated",
        "unavailable",
      ]).toContain(scheme.verificationStatus);

      for (const reqDoc of scheme.requiredDocuments) {
        if (reqDoc.docSlug) {
          expect(
            validDocSlugs.has(reqDoc.docSlug),
            `Scheme ${scheme.slug} references unknown docSlug ${reqDoc.docSlug}`
          ).toBe(true);
        }
      }
    }

    expect(
      SCHEMES.some((s) => s.verificationStatus === "requires-confirmation")
    ).toBe(true);
    expect(SCHEMES.some((s) => s.verificationStatus === "verified")).toBe(true);
    expect(SCHEMES.some((s) => s.lastVerified === null)).toBe(true);
  });

  it("enforces factual-audit portal and rule corrections across audited schemes", () => {
    expect(getSchemeBySlug("pmay-housing")).toBeUndefined();
    expect(getSchemeBySlug("pmay-urban-2")?.officialApplicationUrl).toContain(
      "pmaymis.gov.in"
    );
    expect(getSchemeBySlug("pmay-gramin")?.officialApplicationUrl).toContain(
      "pmayg.nic.in"
    );

    const vaidya = getSchemeBySlug("ap-ntr-vaidya-seva")!;
    expect(vaidya.officialInformationUrl).toContain("drntrvaidyaseva.ap.gov.in");
    expect(vaidya.officialApplicationUrl).not.toContain("ysrtryr");

    const apy = getSchemeBySlug("atal-pension-yojana")!;
    expect(apy.officialApplicationUrl).not.toContain("enps.nsdl.com");
    expect(apy.officialApplicationUrl).toContain("proteantech.in");
    expect(apy.officialInformationUrl).toContain("pfrda.org.in");

    const deepam = getSchemeBySlug("ap-deepam-2")!;
    expect(deepam.actionPortalRole).toBe("beneficiary-status");
    expect(deepam.officialApplicationUrl).toContain("bm-sgsw.ap.gov.in");
    expect(deepam.officialInformationUrl).toContain("mylpg.in");
    expect(deepam.additionalOfficialLinks?.length).toBeGreaterThanOrEqual(3);

    const thalliki = getSchemeBySlug("ap-thalliki-vandanam")!;
    expect(thalliki.lastVerified).toBeNull();
    expect(thalliki.verificationStatus).toBe("requires-confirmation");

    // AP schemes lacking dated current-year GOs carry lastVerified: null instead of a stamped generic review date
    const apSchemes = SCHEMES.filter((s) => s.governmentLevel === "State");
    expect(apSchemes.every((s) => s.lastVerified === null)).toBe(true);
    expect(apSchemes.every((s) => s.verificationStatus === "requires-confirmation")).toBe(true);

    const pmKisan = getSchemeBySlug("pm-kisan")!;
    expect(pmKisan.eligibilityRules.incomeBands).toBeUndefined();
    expect(pmKisan.eligibilityRules.taxpayerExclusionApplies).toBe(true);

    const sukanya = getSchemeBySlug("sukanya-samriddhi")!;
    expect(sukanya.actionPortalRole).toBe("branch-registration");
    expect(sukanya.eligibilityRules.ageBands).toContain("18-25");
  });
});
