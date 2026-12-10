/**
 * Curated allowlist of verified official Government of India, State Government,
 * and authorised statutory/PSU service portals referenced by Sarkaar Saathi.
 *
 * Security rule: do NOT blindly allow wildcard `*.gov.in` or `*.nic.in` hosts;
 * validate parsed URLs (`https:` only, no embedded credentials) against this
 * exact hostname set so hallucinated lookalikes or unrelated third-party hosts
 * cannot appear in AI replies or suggested source citations.
 */

export const APPROVED_OFFICIAL_HOSTS: ReadonlySet<string> = new Set([
  // Central citizen portals & core identity/tax/travel services
  "services.india.gov.in",
  "www.myscheme.gov.in",
  "myscheme.gov.in",
  "www.digilocker.gov.in",
  "digilocker.gov.in",
  "web.umang.gov.in",
  "uidai.gov.in",
  "myaadhaar.uidai.gov.in",
  "bhuvan-app3.nrsc.gov.in",
  "www.incometax.gov.in",
  "incometax.gov.in",
  "onlineservices.proteantech.in",
  "tin.tin.proteantech.in",
  "www.pan.utiitsl.com",
  "pan.utiitsl.com",
  "voters.eci.gov.in",
  "electoralsearch.eci.gov.in",
  "parivahan.gov.in",
  "sarathi.parivahan.gov.in",
  "www.passportindia.gov.in",
  "passportindia.gov.in",
  "dc.crsorgi.gov.in",
  "egazette.gov.in",
  "dolr.gov.in",
  "locator.csccloud.in",
  "www.swavlambancard.gov.in",
  "swavlambancard.gov.in",

  // Central welfare schemes & financial inclusion portals
  "scholarships.gov.in",
  "www.education.gov.in",
  "education.gov.in",
  "pmkisan.gov.in",
  "pmjay.gov.in",
  "beneficiary.nha.gov.in",
  "pmaymis.gov.in",
  "pmay-urban.gov.in",
  "pmayg.nic.in",
  "dord.gov.in",
  "pmsuryaghar.gov.in",
  "pmmvy.wcd.gov.in",
  "wcd.gov.in",
  "www.nsiindia.gov.in",
  "nsiindia.gov.in",
  "www.indiapost.gov.in",
  "indiapost.gov.in",
  "pmvishwakarma.gov.in",
  "www.jansamarth.in",
  "jansamarth.in",
  "www.mudra.org.in",
  "mudra.org.in",
  "www.npscra.proteantech.in",
  "npscra.proteantech.in",
  "apy.nps-proteantech.in",
  "www.pfrda.org.in",
  "pfrda.org.in",
  "jansuraksha.gov.in",

  // Official LPG OMCs referenced cleanly for Deepam 2.0
  "www.mylpg.in",
  "mylpg.in",
  "cx.indianoil.in",
  "myhpgas.in",
  "my.ebharatgas.com",

  // Andhra Pradesh official state & department portals
  "ap.gov.in",
  "www.ap.gov.in",
  "gsws.ap.gov.in",
  "ap.meeseva.gov.in",
  "meebhoomi.ap.gov.in",
  "registration.ap.gov.in",
  "jnanabhumi.ap.gov.in",
  "bm-sgsw.ap.gov.in",
  "cse.ap.gov.in",
  "annadathasukhibhava.ap.gov.in",
  "sspensions.ap.gov.in",
  "drntrvaidyaseva.ap.gov.in",
]);

export const SAFE_PORTAL_FALLBACK_URL = "https://services.india.gov.in/";

/**
 * Returns true strictly when `rawUrl` uses `https:`, has no embedded
 * userinfo (`user:pass@host`), no port override (or standard 443), and matches
 * an exact hostname in `APPROVED_OFFICIAL_HOSTS`.
 */
export function isApprovedOfficialUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (parsed.port && parsed.port !== "443") return false;
    const host = parsed.hostname.toLowerCase();
    return APPROVED_OFFICIAL_HOSTS.has(host);
  } catch {
    return false;
  }
}

const MARKDOWN_LINK_REGEX = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/gi;
const BARE_URL_REGEX = /\bhttps?:\/\/[^\s<>\]"']+/gi;
const TRAILING_PUNCT_REGEX = /[.,;:!?\)\]]+$/;

/**
 * Inspects URLs appearing in AI-generated text (both Markdown `[text](url)`
 * and bare `http(s)://...` URLs). Approved official URLs are preserved;
 * unapproved, insecure (`http://`), lookalike, or spoofed URLs are stripped and
 * replaced with an explicit safe notice.
 */
export function sanitizeUrlsInText(text: string): string {
  // First validate Markdown links so labels stay readable
  const withCleanMarkdown = text.replace(
    MARKDOWN_LINK_REGEX,
    (fullMatch, label: string, rawUrl: string) => {
      if (isApprovedOfficialUrl(rawUrl)) {
        return fullMatch;
      }
      const cleanLabel = isApprovedOfficialUrl(label)
        ? label
        : label.replace(/https?:\/\/\S+/gi, "[UNVERIFIED-LINK-REMOVED]");
      return `${cleanLabel} ([UNVERIFIED-LINK-REMOVED])`;
    }
  );

  // Next scan all remaining bare http(s):// URLs
  return withCleanMarkdown.replace(BARE_URL_REGEX, (candidate) => {
    const trailingMatch = candidate.match(TRAILING_PUNCT_REGEX);
    const trailing = trailingMatch ? trailingMatch[0] : "";
    const coreUrl = trailing
      ? candidate.slice(0, candidate.length - trailing.length)
      : candidate;

    if (isApprovedOfficialUrl(coreUrl)) {
      return candidate;
    }

    return `[UNVERIFIED-LINK-REMOVED]${trailing}`;
  });
}
