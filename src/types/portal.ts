export type Language = "en" | "te";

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
  description: string;
  descriptionTe: string;
  iconName: string;
  accentColor: "navy" | "saffron" | "green";
}

export interface DocumentFAQ {
  question: string;
  answer: string;
  questionTe?: string;
  answerTe?: string;
}

export interface DocumentSummary {
  slug: string;
  name: string;
  nameTe: string;
  shortDescription: string;
  shortDescriptionTe: string;
  category: CategorySlug;
  categoryLabel: string;
  categoryLabelTe: string;
  mode: ApplicationMode;
  popular?: boolean;
  featuredDeepGuide?: boolean;
  issuingAuthority: string;
  issuingAuthorityTe: string;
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
  subtitle: string;
  subtitleTe?: string;
  iconName: string;
  stageTag: string;
  stageTagTe?: string;
  description: string;
  descriptionTe?: string;
  recommendedDocSlugs: string[];
  additionalServices: string[];
  additionalServicesTe?: string[];
}

export interface PortalLink {
  name: string;
  shortName: string;
  url: string;
  description: string;
  descriptionTe?: string;
  category: string;
  categoryTe?: string;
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
