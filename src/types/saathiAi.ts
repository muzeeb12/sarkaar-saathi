import { Language } from "@/types/portal";

export type SaathiMessageRole = "user" | "assistant";

export interface SaathiChatTurn {
  role: SaathiMessageRole;
  content: string;
  docSlug?: string;
  updateId?: string;
  schemeSlugs?: string[];
}

export type SaathiAiMode = "live-ai" | "demo-verified-kb";

export type SaathiVerificationStatus =
  | "verified"
  | "mixed"
  | "requires-confirmation"
  | "unsupported"
  | "safety-refusal";

export interface SaathiSourceCitation {
  title: string;
  department: string;
  url: string;
  lastVerified: string | null;
  verifiedStatus: "verified" | "requires-confirmation" | "outdated" | "unavailable";
  docSlug?: string;
}

export interface SaathiSuggestedAction {
  label: string;
  labelTe: string;
  labelHi?: string;
  href: string;
  kind: "guide" | "update" | "checklist" | "offices" | "portal" | "scheme";
  external?: boolean;
}

export interface CitizenJourneyLink {
  label: string;
  labelTe: string;
  labelHi?: string;
  href: string;
}

export type JourneyStageCategory =
  | "requirement"
  | "eligibility"
  | "documents"
  | "availability"
  | "procedure"
  | "portal-office"
  | "next-steps";

export interface CitizenJourneyStep {
  id: string;
  stepNumber: number;
  stageCategory: JourneyStageCategory;
  title: string;
  titleTe: string;
  titleHi?: string;
  explanation: string;
  explanationTe: string;
  explanationHi?: string;
  details: string[];
  detailsTe: string[];
  detailsHi?: string[];
  officialSource: SaathiSourceCitation;
  internalGuideLink: CitizenJourneyLink;
  secondaryGuideLinks?: CitizenJourneyLink[];
  requiresConfirmation?: boolean;
}

export interface CitizenJourney {
  journeyId: string;
  objective: string;
  serviceTitle: string;
  serviceTitleTe: string;
  serviceTitleHi?: string;
  actionLabel: string;
  actionLabelTe: string;
  actionLabelHi?: string;
  docSlug: string;
  schemeSlug?: string;
  docName: string;
  docNameTe: string;
  docNameHi?: string;
  updateId?: string;
  availabilityMode: "Online" | "Partially Online" | "Offline";
  verificationStatus: SaathiVerificationStatus;
  verificationNote: string;
  verificationNoteTe: string;
  verificationNoteHi?: string;
  feesSummary: string;
  feesSummaryTe: string;
  feesSummaryHi?: string;
  processingSummary: string;
  processingSummaryTe: string;
  processingSummaryHi?: string;
  steps: CitizenJourneyStep[];
  sources: SaathiSourceCitation[];
  officialPortalUrl: string;
  officialPortalName: string;
}

export interface ActiveJourneyContextPayload {
  docSlug: string;
  schemeSlug?: string;
  updateId?: string;
  objective?: string;
}

export interface SaathiChatRequest {
  message: string;
  language?: Language;
  history?: SaathiChatTurn[];
  contextDocSlug?: string;
  contextSchemeSlug?: string;
  includeJourney?: boolean;
  activeJourneyContext?: ActiveJourneyContextPayload;
}

export interface SaathiChatResponse {
  answer: string;
  language: Language;
  mode: SaathiAiMode;
  providerName: string;
  verificationStatus: SaathiVerificationStatus;
  verificationNote: string;
  identifiedDocSlug?: string;
  identifiedDocName?: string;
  identifiedUpdateId?: string;
  identifiedSchemeSlugs?: string[];
  sources: SaathiSourceCitation[];
  suggestedActions: SaathiSuggestedAction[];
  journey?: CitizenJourney;
  providerFallbackUsed?: boolean;
  providerNotice?: string;
}
