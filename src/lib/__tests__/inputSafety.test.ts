import { describe, it, expect } from "vitest";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";

describe("inputSafety", () => {
  it("allows safe document search queries", () => {
    expect(detectSensitiveInput("Income Certificate")).toEqual({
      isSensitive: false,
      warningMessage: null,
    });
    expect(detectSensitiveInput("EWS Nellore")).toEqual({
      isSensitive: false,
      warningMessage: null,
    });
    expect(detectSensitiveInput("Form 49A 10th marksheet")).toEqual({
      isSensitive: false,
      warningMessage: null,
    });
  });

  it("detects 12-digit Aadhaar-like and spaced card/phone numbers", () => {
    const aadhaar = detectSensitiveInput("1234 5678 9012");
    expect(aadhaar.isSensitive).toBe(true);
    expect(aadhaar.warningMessage).toContain("Aadhaar");

    const spacedCard = detectSensitiveInput("4111-1111-1111-1111");
    expect(spacedCard.isSensitive).toBe(true);

    const phone = detectSensitiveInput("9876543210");
    expect(phone.isSensitive).toBe(true);
  });

  it("detects PAN-like identifiers", () => {
    const res = detectSensitiveInput("ABCDE1234F");
    expect(res.isSensitive).toBe(true);
    expect(res.warningMessage).toContain("PAN");
  });

  it("detects password or OTP keywords", () => {
    const res = detectSensitiveInput("my password is test");
    expect(res.isSensitive).toBe(true);
    expect(res.warningMessage).toContain("password");
  });

  it("clamps strings to configured maximum lengths", () => {
    const longString = "a".repeat(120);
    expect(clampInput(longString, INPUT_LIMITS.search)).toHaveLength(INPUT_LIMITS.search);
    expect(clampInput(longString, INPUT_LIMITS.demoName)).toHaveLength(INPUT_LIMITS.demoName);
  });
});
