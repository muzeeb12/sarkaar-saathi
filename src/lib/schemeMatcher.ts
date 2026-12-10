import { SCHEMES_HI } from "@/data/schemesHi";
import {
  createEmptySchemeProfile,
  evaluateSchemeEligibilityWithHi,
  hasActiveProfileFilters,
  matchSchemesToProfileWithHi,
} from "@/lib/schemeMatcherCore";
import {
  GovernmentScheme,
  SchemeEligibilityMatch,
  SchemeProfileInput,
} from "@/types/schemes";

export { createEmptySchemeProfile, hasActiveProfileFilters };

export function evaluateSchemeEligibility(
  scheme: GovernmentScheme,
  profile: SchemeProfileInput
): SchemeEligibilityMatch {
  return evaluateSchemeEligibilityWithHi(scheme, profile, SCHEMES_HI[scheme.slug]);
}

export function matchSchemesToProfile(
  schemes: GovernmentScheme[],
  profile: SchemeProfileInput
): SchemeEligibilityMatch[] {
  return matchSchemesToProfileWithHi(schemes, profile, SCHEMES_HI);
}
