import { pickLocalized } from "@/lib/i18n";
import { Language } from "@/types/portal";
import {
  SchemeEligibilityMatch,
  SchemeVerificationStatus,
} from "@/types/schemes";

export function getRelevanceBadgeStyle(
  level: SchemeEligibilityMatch["relevance"]
): string {
  switch (level) {
    case "strong-match":
      return "border-emerald-300 bg-emerald-50 text-emerald-900";
    case "possible-match":
      return "border-amber-300 bg-amber-50 text-amber-950";
    case "unlikely-match":
      return "border-slate-300 bg-slate-100 text-slate-800";
  }
}

export function getVerificationStatusPresentation(
  status: SchemeVerificationStatus,
  language: Language
): { badgeClass: string; label: string } {
  switch (status) {
    case "verified":
      return {
        badgeClass: "border-emerald-300 bg-emerald-50 text-emerald-900",
        label: pickLocalized(
          language,
          "Verified against official source",
          "అధికారిక ఆధారం నుండి ధృవీకరించబడింది",
          "आधिकारिक स्रोत से सत्यापित"
        ),
      };
    case "requires-confirmation":
      return {
        badgeClass: "border-amber-300 bg-amber-50 text-amber-950",
        label: pickLocalized(
          language,
          "Additional confirmation required",
          "అదనపు నిర్ధారణ అవసరం",
          "अतिरिक्त पुष्टि आवश्यक"
        ),
      };
    case "outdated":
      return {
        badgeClass: "border-amber-300 bg-amber-50 text-amber-950",
        label: pickLocalized(
          language,
          "Information may be outdated",
          "సమాచారం పాతది కావొచ్చు",
          "जानकारी पुरानी हो सकती है"
        ),
      };
    case "unavailable":
      return {
        badgeClass: "border-slate-300 bg-slate-100 text-slate-800",
        label: pickLocalized(
          language,
          "Official information currently unavailable",
          "ప్రస్తుతం అధికారిక సమాచారం అందుబాటులో లేదు",
          "आधिकारिक जानकारी वर्तमान में अनुपलब्ध"
        ),
      };
  }
}
