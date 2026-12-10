export type GovernmentLevel = "Central" | "State";

export type SchemeCategorySlug =
  | "student"
  | "farmer"
  | "women"
  | "senior-citizen"
  | "employment"
  | "education"
  | "health"
  | "housing"
  | "financial-assistance"
  | "general-welfare";

export type SchemeVerificationStatus =
  | "verified"
  | "requires-confirmation"
  | "outdated"
  | "unavailable";

export type ActionPortalRole =
  | "online-application"
  | "beneficiary-status"
  | "branch-registration"
  | "eligibility-and-application";

export type SchemeOccupation =
  | "student"
  | "farmer"
  | "artisan"
  | "self-employed"
  | "salaried"
  | "homemaker"
  | "unemployed"
  | "retired";

export type SchemeAgeBand =
  | "under-18"
  | "18-25"
  | "26-40"
  | "41-59"
  | "60-69"
  | "70-plus";

export type SchemeIncomeBand =
  | "low-under-3l"
  | "ews-under-8l"
  | "above-8l";

export interface SchemeCategoryMeta {
  slug: SchemeCategorySlug;
  name: string;
  nameTe: string;
  description: string;
  descriptionTe: string;
}

export interface SchemeDocumentRequirement {
  name: string;
  nameTe: string;
  docSlug?: string;
}

export interface SchemeSourceLink {
  label: string;
  labelTe: string;
  url: string;
}

export interface SchemeEligibilityRules {
  states: "all" | string[];
  ageBands?: SchemeAgeBand[];
  occupations?: SchemeOccupation[];
  requiresStudent?: boolean;
  incomeBands?: SchemeIncomeBand[];
  womenOrGirlFocused?: boolean;
  taxpayerExclusionApplies?: boolean;
  requiresAdultFemaleLpgHolder?: boolean;
  seccOrListBasedSelection?: boolean;
  pensionCategoryRules?: boolean;
  aggregateSubSchemes?: boolean;
  migUpperCapNineLakh?: boolean;
}

export interface GovernmentScheme {
  slug: string;
  name: string;
  nameTe: string;
  description: string;
  descriptionTe: string;
  governmentLevel: GovernmentLevel;
  stateName?: string;
  stateNameTe?: string;
  department: string;
  departmentTe: string;
  categories: SchemeCategorySlug[];
  targetBeneficiaries: string[];
  targetBeneficiariesTe: string[];
  eligibilityCriteria: string[];
  eligibilityCriteriaTe: string[];
  eligibilityRules: SchemeEligibilityRules;
  benefits: string[];
  benefitsTe: string[];
  requiredDocuments: SchemeDocumentRequirement[];
  applicationProcedure: string[];
  applicationProcedureTe: string[];
  officialApplicationUrl: string;
  actionPortalRole: ActionPortalRole;
  actionPortalLabel: string;
  actionPortalLabelTe: string;
  officialInformationUrl: string;
  infoPortalLabel: string;
  infoPortalLabelTe: string;
  officialPortalName: string;
  additionalOfficialLinks?: SchemeSourceLink[];
  lastVerified: string | null;
  verificationStatus: SchemeVerificationStatus;
  verificationNote: string;
  verificationNoteTe: string;
  outdatedWarning?: string;
  outdatedWarningTe?: string;
  keywords: string[];
}

export interface SchemeProfileInput {
  state: string;
  ageBand: "" | SchemeAgeBand;
  occupation: "" | SchemeOccupation;
  isStudent: "unknown" | "yes" | "no";
  incomeBand: "" | SchemeIncomeBand;
}

export type SchemeRelevanceLevel =
  | "strong-match"
  | "possible-match"
  | "unlikely-match";

export interface SchemeEligibilityMatch {
  scheme: GovernmentScheme;
  relevance: SchemeRelevanceLevel;
  score: number;
  whyRelevant: string;
  whyRelevantTe: string;
  whyRelevantHi?: string;
  satisfiedConditions: string[];
  satisfiedConditionsTe: string[];
  satisfiedConditionsHi?: string[];
  needsConfirmation: string[];
  needsConfirmationTe: string[];
  needsConfirmationHi?: string[];
  missingInformation: string[];
  missingInformationTe: string[];
  missingInformationHi?: string[];
}

export interface SchemeCategoryHi {
  name: string;
  description: string;
}

export interface SchemeHiTranslation {
  name: string;
  description: string;
  stateName?: string;
  department: string;
  targetBeneficiaries: string[];
  eligibilityCriteria: string[];
  benefits: string[];
  requiredDocuments: string[];
  applicationProcedure: string[];
  actionPortalLabel: string;
  infoPortalLabel: string;
  additionalOfficialLinks?: string[];
  verificationNote: string;
  outdatedWarning?: string;
}
