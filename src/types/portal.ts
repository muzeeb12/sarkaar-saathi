export type Language = "en" | "te" | "hi";

export type ApplicationMode = "Online" | "Partially Online" | "Offline";

export type CategorySlug =
  | "identity-citizenship"
  | "birth-family"
  | "caste-reservation"
  | "income-financial"
  | "education"
  | "property-land"
  | "employment"
  | "transport"
  | "senior-citizens"
  | "other-services";

export interface CategoryItem {
  slug: CategorySlug;
  name: string;
  nameTe: string;
  nameHi: string;
  description: string;
  descriptionTe: string;
  descriptionHi: string;
  iconName: string;
  accentColor: "navy" | "saffron" | "green";
}

export interface DocumentFAQ {
  question: string;
  answer: string;
  questionTe?: string;
  answerTe?: string;
  questionHi?: string;
  answerHi?: string;
}

export interface DocumentSummary {
  slug: string;
  name: string;
  nameTe: string;
  nameHi: string;
  shortDescription: string;
  shortDescriptionTe: string;
  shortDescriptionHi: string;
  category: CategorySlug;
  categoryLabel: string;
  categoryLabelTe: string;
  categoryLabelHi: string;
  mode: ApplicationMode;
  popular?: boolean;
  featuredDeepGuide?: boolean;
  issuingAuthority: string;
  issuingAuthorityTe: string;
  issuingAuthorityHi: string;
}

export interface DocumentGuideDetailTe {
  whatIsIt: string;
  whyRequired: string[];
  whoIsEligible: string[];
  whereToApply: string[];
  canApplyFromHomeExplanation: string;
  requiredDocuments: {
    name: string;
    note?: string;
  }[];
  originalsToCarry: string[];
  photocopySummary: string;
  applicationFees: {
    amount: string;
    note: string;
  };
  processingTime: {
    duration: string;
    note: string;
  };
  applicationProcedure: {
    stepTitle: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface DocumentGuide extends DocumentSummary {
  officialPortalName: string;
  officialUrl: string;
  officialUrlVerified: boolean;
  // 13 required sections
  whatIsIt: string;
  whyRequired: string[];
  whoIsEligible: string[];
  whereToApply: string[];
  canApplyFromHome: {
    status: "Yes (Fully Online)" | "Partially (Online + Biometric/Verification)" | "No (In-Person Visit Required)";
    explanation: string;
  };
  requiredDocuments: {
    name: string;
    note?: string;
    isDemo?: boolean;
  }[];
  originalsToCarry: string[];
  photocopyRequirements: {
    summary: string;
    isDemo: boolean;
  };
  applicationFees: {
    amount: string;
    note: string;
    isDemo: boolean;
  };
  processingTime: {
    duration: string;
    note: string;
    isDemo: boolean;
  };
  applicationProcedure: {
    stepTitle: string;
    description: string;
  }[];
  faqs: DocumentFAQ[];
  te?: DocumentGuideDetailTe;
  hi?: DocumentGuideDetailTe;
}

export type OfficeType =
  | "MeeSeva Centre"
  | "Tahsildar Office"
  | "Mandal Revenue Office"
  | "District Collector Office";

export interface OfficeLocation {
  id: string;
  name: string;
  nameTe?: string;
  type: OfficeType;
  typeTe?: string;
  district: string;
  districtTe?: string;
  mandal: string;
  mandalTe?: string;
  address: string;
  addressTe?: string;
  landmark: string;
  landmarkTe?: string;
  timings: string;
  timingsTe?: string;
  contactPhone: string;
  services: string[];
  servicesTe?: string[];
  coordinates: {
    x: number; // Percentage on SVG map (0-100)
    y: number; // Percentage on SVG map (0-100)
    lat: number;
    lng: number;
  };
  isDemo: boolean;
}

export interface LifeEventItem {
  id: string;
  title: string;
  titleTe: string;
  titleHi: string;
  subtitle: string;
  subtitleTe?: string;
  subtitleHi: string;
  iconName: string;
  stageTag: string;
  stageTagTe?: string;
  stageTagHi?: string;
  description: string;
  descriptionTe?: string;
  descriptionHi: string;
  recommendedDocSlugs: string[];
  additionalServices: string[];
  additionalServicesTe?: string[];
  additionalServicesHi: string[];
}

export interface PortalLink {
  name: string;
  shortName: string;
  url: string;
  description: string;
  descriptionTe?: string;
  descriptionHi: string;
  category: string;
  categoryTe?: string;
  categoryHi: string;
}

export type LifecycleOperationId =
  | "apply-new"
  | "download"
  | "update-details"
  | "correct-mistakes"
  | "change-photo"
  | "change-address"
  | "renew"
  | "replace-lost"
  | "replace-damaged"
  | "check-status"
  | "verify-authenticity";

export type SearchIntentCategory =
  | "apply"
  | "update"
  | "correct"
  | "download"
  | "renew"
  | "replace-lost"
  | "check-status";

export interface LifecycleOperation {
  id: LifecycleOperationId;
  intentCategory: SearchIntentCategory;
  title: string;
  titleTe: string;
  summary: string;
  summaryTe: string;
  mode: ApplicationMode;
  portalName: string;
  portalUrl: string;
  officialSourceName: string;
  lastVerified: string;
  feeNote: string;
  feeNoteTe: string;
  timelineNote: string;
  timelineNoteTe: string;
  targetUpdateId?: string;
}

export type UpdatePermissionStatus =
  | "Permitted"
  | "Permitted with Conditions"
  | "Limited / Exception Only"
  | "Not Permitted";

export interface DocumentUpdateOption {
  id: string;
  title: string;
  titleTe: string;
  intentCategory: SearchIntentCategory;
  shortTag: string;
  shortTagTe: string;
  keywords: string[];
  permitted: UpdatePermissionStatus;
  eligibility: string[];
  eligibilityTe: string[];
  requiredDocuments: string[];
  requiredDocumentsTe: string[];
  mode: ApplicationMode;
  availabilityNote: string;
  availabilityNoteTe: string;
  steps: string[];
  stepsTe: string[];
  officialPortalName: string;
  officialPortalUrl: string;
  officialSourceName: string;
  lastVerified: string;
  fees: string;
  feesTe: string;
  feeVerified: boolean;
  processingTime: string;
  processingTimeTe: string;
  processingVerified: boolean;
  maxPermittedUpdates: string;
  maxPermittedUpdatesTe: string;
  waitingPeriod: string;
  waitingPeriodTe: string;
  lifetimeOrTimeRestrictions: string;
  lifetimeOrTimeRestrictionsTe: string;
  exceptionsAndSpecialConditions: string;
  exceptionsAndSpecialConditionsTe: string;
}

export interface DocumentLifecycleBundle {
  docSlug: string;
  lastVerified: string;
  officialSourceName: string;
  officialSourceUrl: string;
  operations: LifecycleOperation[];
  updateOptions: DocumentUpdateOption[];
}

export interface SmartSearchEntry {
  id: string;
  kind: "document" | "update" | "lifecycle";
  docSlug: string;
  docName: string;
  docNameTe: string;
  title: string;
  titleTe: string;
  description: string;
  descriptionTe: string;
  intentCategory: SearchIntentCategory;
  mode: ApplicationMode;
  categoryLabel: string;
  categoryLabelTe: string;
  href: string;
  keywords: string[];
  updateId?: string;
}

export interface ChecklistTemplate {
  docSlug: string;
  docName: string;
  docNameTe?: string;
  department: string;
  departmentTe?: string;
  onlineAvailable: ApplicationMode;
  officialUrl: string;
  officialPortalName: string;
  requiredDocs: { id: string; label: string; labelTe?: string; note?: string }[];
  supportingDocs: { id: string; label: string; labelTe?: string; note?: string }[];
  originalsToCarry: { id: string; label: string; labelTe?: string }[];
  stateNotes: Record<string, string>;
  stateNotesTe?: Record<string, string>;
}

export interface LifecycleOperationHi {
  title: string;
  summary: string;
  feeNote: string;
  timelineNote: string;
}

export interface UpdateOptionHi {
  title: string;
  shortTag: string;
  eligibility: string[];
  requiredDocuments: string[];
  availabilityNote: string;
  steps: string[];
  fees: string;
  processingTime: string;
  maxPermittedUpdates: string;
  waitingPeriod: string;
  lifetimeOrTimeRestrictions: string;
  exceptionsAndSpecialConditions: string;
}

export interface DocumentLifecycleHiBundle {
  operations: Record<string, LifecycleOperationHi>;
  updateOptions: Record<string, UpdateOptionHi>;
}

export interface SmartSearchHiTranslation {
  docNameHi: string;
  titleHi: string;
  descriptionHi: string;
  categoryLabelHi: string;
  keywordsHi: string[];
}
