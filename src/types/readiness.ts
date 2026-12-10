import { ApplicationMode } from "@/types/portal";

export type VerificationStatus =
  | "verified"
  | "requires-confirmation"
  | "outdated"
  | "unavailable";

export type ReadinessTargetCategory =
  | "document-application"
  | "document-update"
  | "scheme";

export type ReadinessAnswerValue = "yes" | "no" | "not-sure" | string;

export interface ReadinessSelectOption {
  value: string;
  label: string;
  labelTe: string;
}

export interface ReadinessQuestion {
  id: string;
  prompt: string;
  promptTe: string;
  helpText?: string;
  helpTextTe?: string;
  kind: "yes-no-unsure" | "single-select";
  options?: ReadinessSelectOption[];
  ruleRole: "eligibility" | "channel" | "confirmation";
  verificationStatus: VerificationStatus;
  /** Values under which this condition is clearly met */
  qualifyingValues: string[];
  /** Values under which a verified rule establishes ineligibility / channel block */
  disqualifyingValues?: string[];
  /** Values requiring external portal/office confirmation (never flagged ineligible) */
  confirmationValues?: string[];
  /** Values requiring an offline/in-person visit instead of online self-service */
  offlineChannelValues?: string[];
  /** True when disqualifyingValues indicate statutory ineligibility vs procedural readiness block */
  disqualifiesEligibility?: boolean;
  passSummary: string;
  passSummaryTe: string;
  failSummary: string;
  failSummaryTe: string;
  confirmSummary: string;
  confirmSummaryTe: string;
}

export interface ProofOption {
  id: string;
  label: string;
  labelTe: string;
  /** Mapped document slug in Sarkaar Saathi catalog when this proof itself is an obtainable document */
  docSlug?: string;
}

export interface ProofRequirementGroup {
  id: string;
  title: string;
  titleTe: string;
  description?: string;
  descriptionTe?: string;
  requirementKind: "mandatory" | "optional-supporting";
  /** Minimum number of options needed from `options` (default 1 => OR-group) */
  minimumRequired: number;
  /** Direct prerequisite document slugs used to trace nested recovery paths */
  prerequisiteDocSlugs?: string[];
  options: ProofOption[];
  /** Optional condition restricting when this proof group applies */
  conditionalWhen?: {
    questionId: string;
    answerIn: string[];
  };
}

export interface ReadinessTarget {
  id: string;
  docSlug: string;
  updateId?: string;
  category: ReadinessTargetCategory;
  title: string;
  titleTe: string;
  summary: string;
  summaryTe: string;
  jurisdiction: string;
  jurisdictionTe: string;
  officialSourceName: string;
  officialSourceUrl: string;
  officialApplicationUrl: string;
  verificationStatus: VerificationStatus;
  lastVerified: string | null;
  verificationNote: string;
  verificationNoteTe: string;
}

export interface ReadinessRule extends ReadinessTarget {
  defaultChannel: ApplicationMode;
  questions: ReadinessQuestion[];
  proofGroups: ProofRequirementGroup[];
}

export interface ReadinessRuleHiQuestionTranslation {
  prompt: string;
  helpText?: string;
  options?: Record<string, string>;
  passSummary: string;
  failSummary: string;
  confirmSummary: string;
}

export interface ReadinessRuleHiProofTranslation {
  title: string;
  description?: string;
  options: Record<string, string>;
}

export interface ReadinessRuleHiTranslation {
  title: string;
  summary: string;
  jurisdiction: string;
  verificationNote: string;
  questions: Record<string, ReadinessRuleHiQuestionTranslation>;
  proofGroups: Record<string, ReadinessRuleHiProofTranslation>;
}

export type ProofAvailabilityState = "have" | "missing" | "not-sure";

export interface ReadinessAnswer {
  /** Strictly non-identifying question responses; no IDs, phone numbers, or rupee numbers */
  questionAnswers: Record<string, ReadinessAnswerValue>;
  /** Keyed by proof option id (`option.id`) or group id (`group.id`) */
  proofAvailability: Record<string, ProofAvailabilityState>;
}

export interface EligibilityCheck {
  questionId: string;
  label: string;
  labelTe: string;
  labelHi: string;
  status: "passed" | "failed" | "requires-confirmation" | "unanswered";
  verificationStatus: VerificationStatus;
  ruleRole: ReadinessQuestion["ruleRole"];
  detail: string;
  detailTe: string;
  detailHi: string;
}

export interface MissingPrerequisite {
  proofGroupId: string;
  title: string;
  titleTe: string;
  titleHi: string;
  prerequisiteDocSlug?: string;
  depth: number;
  guideHref?: string;
  checklistHref?: string;
  readinessTargetId?: string;
  isCircularReference?: boolean;
  isInvalidReference?: boolean;
}

export type ReadinessVerdict =
  | "ready"
  | "action-needed"
  | "confirmation-required"
  | "not-eligible-indicative";

export type EligibilityDimensionStatus =
  | "indicative-eligible"
  | "ineligible-indicative"
  | "needs-confirmation";

export type DocumentReadinessDimensionStatus =
  | "documents-ready"
  | "missing-mandatory"
  | "optional-only-missing"
  | "documents-unconfirmed";

export type ChannelRecommendation =
  | "online-eligible"
  | "offline-required"
  | "hybrid-portal-plus-office"
  | "confirm-channel";

export interface ReadinessRecommendedAction {
  label: string;
  labelTe: string;
  labelHi: string;
  href: string;
  kind: "guide" | "checklist" | "readiness" | "portal" | "offices";
  external?: boolean;
}

export interface ReadinessAssessment {
  targetId: string;
  docSlug: string;
  verdict: ReadinessVerdict;
  eligibilityStatus: EligibilityDimensionStatus;
  documentReadinessStatus: DocumentReadinessDimensionStatus;
  channelRecommendation: ChannelRecommendation;
  eligibilityChecks: EligibilityCheck[];
  satisfiedProofGroups: {
    groupId: string;
    title: string;
    titleTe: string;
    titleHi: string;
    matchedOptionLabels: string[];
  }[];
  missingPrerequisites: MissingPrerequisite[];
  missingOptionalDocs: {
    groupId: string;
    title: string;
    titleTe: string;
    titleHi: string;
  }[];
  conditionsRequiringConfirmation: string[];
  conditionsRequiringConfirmationTe: string[];
  conditionsRequiringConfirmationHi: string[];
  recommendedActions: ReadinessRecommendedAction[];
  integrityWarnings: string[];
  sourceUrl: string;
  applicationUrl: string;
  verificationStatus: VerificationStatus;
  lastVerified: string | null;
  disclaimer: string;
  disclaimerTe: string;
  disclaimerHi: string;
}
