import { pickLocalized } from "@/lib/i18n";
import {
  DocumentUpdateOption,
  Language,
  LifecycleOperation,
  LifecycleOperationHi,
  UpdateOptionHi,
} from "@/types/portal";

export function resolveLocalizedOperationFields(
  op: LifecycleOperation,
  language: Language,
  hi?: LifecycleOperationHi
): {
  title: string;
  summary: string;
  feeNote: string;
  timelineNote: string;
} {
  return {
    title: pickLocalized(language, op.title, op.titleTe, hi?.title),
    summary: pickLocalized(language, op.summary, op.summaryTe, hi?.summary),
    feeNote: pickLocalized(language, op.feeNote, op.feeNoteTe, hi?.feeNote),
    timelineNote: pickLocalized(
      language,
      op.timelineNote,
      op.timelineNoteTe,
      hi?.timelineNote
    ),
  };
}

export function resolveLocalizedUpdateOptionFields(
  opt: DocumentUpdateOption,
  language: Language,
  hi?: UpdateOptionHi
): {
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
} {
  return {
    title: pickLocalized(language, opt.title, opt.titleTe, hi?.title),
    shortTag: pickLocalized(language, opt.shortTag, opt.shortTagTe, hi?.shortTag),
    eligibility: pickLocalized(
      language,
      opt.eligibility,
      opt.eligibilityTe,
      hi?.eligibility
    ),
    requiredDocuments: pickLocalized(
      language,
      opt.requiredDocuments,
      opt.requiredDocumentsTe,
      hi?.requiredDocuments
    ),
    availabilityNote: pickLocalized(
      language,
      opt.availabilityNote,
      opt.availabilityNoteTe,
      hi?.availabilityNote
    ),
    steps: pickLocalized(language, opt.steps, opt.stepsTe, hi?.steps),
    fees: pickLocalized(language, opt.fees, opt.feesTe, hi?.fees),
    processingTime: pickLocalized(
      language,
      opt.processingTime,
      opt.processingTimeTe,
      hi?.processingTime
    ),
    maxPermittedUpdates: pickLocalized(
      language,
      opt.maxPermittedUpdates,
      opt.maxPermittedUpdatesTe,
      hi?.maxPermittedUpdates
    ),
    waitingPeriod: pickLocalized(
      language,
      opt.waitingPeriod,
      opt.waitingPeriodTe,
      hi?.waitingPeriod
    ),
    lifetimeOrTimeRestrictions: pickLocalized(
      language,
      opt.lifetimeOrTimeRestrictions,
      opt.lifetimeOrTimeRestrictionsTe,
      hi?.lifetimeOrTimeRestrictions
    ),
    exceptionsAndSpecialConditions: pickLocalized(
      language,
      opt.exceptionsAndSpecialConditions,
      opt.exceptionsAndSpecialConditionsTe,
      hi?.exceptionsAndSpecialConditions
    ),
  };
}
