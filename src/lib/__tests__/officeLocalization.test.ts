import { describe, expect, it } from "vitest";
import { SAMPLE_OFFICE_COUNT } from "@/data/officeMeta";
import { OFFICES } from "@/data/offices";
import {
  OFFICE_DISTRICT_HI,
  OFFICE_MANDAL_HI,
  OFFICE_TEXT_HI,
  OFFICE_TYPE_HI,
} from "@/data/officesHi";
import {
  OFFICE_DISTRICT_TE,
  OFFICE_MANDAL_TE,
  OFFICE_TEXT_TE,
  OFFICE_TYPE_TE,
} from "@/data/officesTe";
import { isApprovedOfficialUrl } from "@/lib/approvedPortals";
import {
  OFFICIAL_OFFICE_LOCATORS,
  OfficeTranslationBundle,
  resolveDistrictLabel,
  resolveLocalizedOffice,
  resolveMandalLabel,
} from "@/lib/officeLocalization";

const teBundle: OfficeTranslationBundle = {
  types: OFFICE_TYPE_TE,
  districts: OFFICE_DISTRICT_TE,
  mandals: OFFICE_MANDAL_TE,
  entries: OFFICE_TEXT_TE,
};

const hiBundle: OfficeTranslationBundle = {
  types: OFFICE_TYPE_HI,
  districts: OFFICE_DISTRICT_HI,
  mandals: OFFICE_MANDAL_HI,
  entries: OFFICE_TEXT_HI,
};

describe("officeLocalization & office metadata consistency", () => {
  it("matches lightweight SAMPLE_OFFICE_COUNT metadata with OFFICES dataset", () => {
    expect(SAMPLE_OFFICE_COUNT).toBe(OFFICES.length);
    for (const office of OFFICES) {
      expect(office.isDemo).toBe(true);
    }
  });

  it("resolves English, Telugu, and Hindi office fields with safe non-mixing fallbacks", () => {
    const sample = OFFICES[0]!;
    const enView = resolveLocalizedOffice(sample, "en", teBundle, hiBundle);
    expect(enView.name).toBe(sample.name);
    expect(enView.district).toBe("Nellore");

    const teView = resolveLocalizedOffice(sample, "te", teBundle, hiBundle);
    expect(teView.name).toBe(OFFICE_TEXT_TE[sample.id]!.name);
    expect(teView.district).toBe("నెల్లూరు");

    const hiView = resolveLocalizedOffice(sample, "hi", teBundle, hiBundle);
    expect(hiView.name).toBe(OFFICE_TEXT_HI[sample.id]!.name);
    expect(hiView.district).toBe("नेल्लोर");

    // When a translation bundle is absent or incomplete, safely falls back to English
    const missingHiFallback = resolveLocalizedOffice(sample, "hi", teBundle, undefined);
    expect(missingHiFallback.name).toBe(sample.name);
    expect(missingHiFallback.address).toBe(sample.address);
    expect(missingHiFallback.services).toEqual(sample.services);
    expect(resolveDistrictLabel("All Districts", "hi", teBundle, undefined)).toBe(
      "सभी जिले"
    );
    expect(resolveMandalLabel("All Mandals", "te", undefined, hiBundle)).toBe(
      "అన్ని మండలాలు"
    );
  });

  it("ensures every national/state official office discovery locator passes Stage 2 URL safety", () => {
    expect(OFFICIAL_OFFICE_LOCATORS.length).toBeGreaterThanOrEqual(4);
    for (const portal of OFFICIAL_OFFICE_LOCATORS) {
      expect(isApprovedOfficialUrl(portal.url)).toBe(true);
    }
  });
});
