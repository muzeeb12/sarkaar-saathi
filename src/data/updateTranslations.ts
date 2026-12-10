import { UPDATE_UI_COPY_CORE } from "@/data/updateTranslationsCore";
import { UPDATE_UI_COPY_HI } from "@/data/updateTranslationsHi";
import {
  Language,
  SearchIntentCategory,
  UpdatePermissionStatus,
} from "@/types/portal";

export interface UpdateUICopy {
  intentLabels: Record<SearchIntentCategory, string>;
  smartSearch: {
    allIntents: string;
    matchingActionGuides: string;
    matchingDocuments: string;
    suggestedQueriesTitle: string;
    popularSuggestions: string[];
    intentDetectedPrefix: string;
    openUpdateGuide: string;
    openFullGuide: string;
    clearFilters: string;
    noResultsTitle: string;
    noResultsHint: string;
    externalGuidanceNote: string;
  };
  lifecycle: {
    sectionTitle: string;
    sectionSubtitle: string;
    applicableCountLabel: string;
    openUpdateBtn: string;
    officialPortalBtn: string;
    feeLabel: string;
    timelineLabel: string;
    sourceLabel: string;
    verifiedLabel: string;
  };
  explorer: {
    sectionTitle: string;
    sectionSubtitle: string;
    selectOptionLabel: string;
    permissionHeading: string;
    eligibilityHeading: string;
    requiredDocsHeading: string;
    availabilityHeading: string;
    stepsHeading: string;
    portalHeading: string;
    limitsGridHeading: string;
    feesHeading: string;
    processingHeading: string;
    maxUpdatesHeading: string;
    waitingPeriodHeading: string;
    restrictionsHeading: string;
    exceptionsHeading: string;
    verificationBadge: string;
    verifiedBadge: string;
    visitPortalCta: string;
    independentDisclaimer: string;
    permissionLabels: Record<UpdatePermissionStatus, string>;
  };
  hub: {
    title: string;
    subtitle: string;
    selectDocLabel: string;
    quickJumpLabel: string;
    totalOptionsLabel: string;
    aadhaarHighlightLabel: string;
    disclaimer: string;
  };
}

export { UPDATE_UI_COPY_CORE };

export const UPDATE_UI_COPY: Record<Language, UpdateUICopy> = {
  ...UPDATE_UI_COPY_CORE,
  hi: UPDATE_UI_COPY_HI,
};
