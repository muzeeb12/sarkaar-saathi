export const INPUT_LIMITS = {
  search: 80,
  demoName: 50,
  demoCity: 60,
} as const;

export interface SensitiveCheckResult {
  isSensitive: boolean;
  warningMessage: string | null;
}

const AADHAAR_LIKE_REGEX = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const SPACED_LONG_DIGITS_REGEX = /\b(?:\d[\s-]*){10,}\b/;
const PAN_LIKE_REGEX = /\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b/;
const PASSWORD_OTP_REGEX =
  /\b(password|passwd|passcode|otp|cvv|mpin|secret|atm\s*pin|upi\s*pin|debit\s*pin)\b|\b(?:atm|upi|debit|bank)\s*pin\s*\d{4,6}\b|\bpin\s*(?!code\b)(?:is|:|=|number|no)?\s*\d{4}\b|(?:पासवर्ड|ओटीपी|सीवीवी|एमपिन|पासकोड|పాస్‌వర్డ్|ఓటీపీ|ఎంపిన్)|(?:मेरा|अपना|यह)\s*पिन\s*\d{4,6}|(?:నా|ఈ)\s*పిన్\s*\d{4,6}/i;

/**
 * Strips ASCII control characters (preserving tab, LF, CR) and zero-width
 * obfuscation code points from untrusted user text.
 */
export function stripUnsafeControlChars(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "");
}

/**
 * Checks whether user text resembles sensitive personal identifiers or secrets
 * (such as Aadhaar, PAN, phone/account numbers, or passwords/OTPs).
 * Never stores, logs, or echoes back the raw input value.
 */
export function detectSensitiveInput(value: string): SensitiveCheckResult {
  const trimmed = stripUnsafeControlChars(value).trim();
  if (!trimmed) {
    return { isSensitive: false, warningMessage: null };
  }

  if (AADHAAR_LIKE_REGEX.test(trimmed)) {
    return {
      isSensitive: true,
      warningMessage:
        "Do not enter Aadhaar-like 12-digit numbers here. Sarkaar Saathi never collects government ID numbers.",
    };
  }

  if (PAN_LIKE_REGEX.test(trimmed)) {
    return {
      isSensitive: true,
      warningMessage:
        "Do not enter PAN-like identifiers here. Use document names (e.g. 'PAN Card') instead of personal IDs.",
    };
  }

  if (SPACED_LONG_DIGITS_REGEX.test(trimmed)) {
    return {
      isSensitive: true,
      warningMessage:
        "Avoid entering long personal numeric IDs, phone numbers, card numbers, or account numbers.",
    };
  }

  if (PASSWORD_OTP_REGEX.test(trimmed)) {
    return {
      isSensitive: true,
      warningMessage:
        "Do not enter passwords, PINs, or OTPs on this informational guidance platform.",
    };
  }

  return { isSensitive: false, warningMessage: null };
}

export function clampInput(value: string, maxLength: number): string {
  return stripUnsafeControlChars(value).slice(0, maxLength);
}
