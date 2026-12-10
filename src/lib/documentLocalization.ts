import {
  DocumentFAQ,
  DocumentGuide,
  DocumentGuideDetailTe,
  Language,
} from "@/types/portal";

export interface LocalizedRequiredDocument {
  key: string;
  name: string;
  note?: string;
  isDemo?: boolean;
}

export interface LocalizedProcedureStep {
  key: string;
  stepTitle: string;
  description: string;
}

export interface LocalizedDocumentFaq extends DocumentFAQ {
  key: string;
}

export interface LocalizedDocumentView {
  whatIsIt: string;
  whyRequired: string[];
  whoIsEligible: string[];
  whereToApply: string[];
  canApplyExplanation: string;
  requiredDocuments: LocalizedRequiredDocument[];
  originalsToCarry: string[];
  photocopySummary: string;
  applicationFeeAmount: string;
  applicationFeeNote: string;
  processingDuration: string;
  processingNote: string;
  applicationProcedure: LocalizedProcedureStep[];
  faqs: LocalizedDocumentFaq[];
}

function getDetailForLanguage(
  doc: DocumentGuide,
  language: Language
): DocumentGuideDetailTe | undefined {
  if (language === "te") return doc.te;
  if (language === "hi") return doc.hi;
  return undefined;
}

/**
 * Maps a `DocumentGuide` into render-ready localized sections with length-guarded
 * list alignment so mismatched translation arrays safely fall back to English per item
 * instead of reading undefined parallel entries.
 */
export function mapDocumentGuideForLanguage(
  doc: DocumentGuide,
  language: Language
): LocalizedDocumentView {
  const te = language === "te" ? doc.te : undefined;
  const hi = language === "hi" ? doc.hi : undefined;
  const localizedDetail = getDetailForLanguage(doc, language);

  const reqAligned =
    localizedDetail &&
    localizedDetail.requiredDocuments.length === doc.requiredDocuments.length
      ? localizedDetail.requiredDocuments
      : undefined;

  const procAligned =
    localizedDetail &&
    localizedDetail.applicationProcedure.length === doc.applicationProcedure.length
      ? localizedDetail.applicationProcedure
      : undefined;

  const teFaqsAligned =
    te && te.faqs.length === doc.faqs.length ? te.faqs : undefined;
  const hiFaqsAligned =
    hi && hi.faqs.length === doc.faqs.length ? hi.faqs : undefined;

  return {
    whatIsIt: localizedDetail?.whatIsIt ?? doc.whatIsIt,
    whyRequired: localizedDetail?.whyRequired ?? doc.whyRequired,
    whoIsEligible: localizedDetail?.whoIsEligible ?? doc.whoIsEligible,
    whereToApply: localizedDetail?.whereToApply ?? doc.whereToApply,
    canApplyExplanation:
      localizedDetail?.canApplyFromHomeExplanation ??
      doc.canApplyFromHome.explanation,
    requiredDocuments: doc.requiredDocuments.map((item, idx) => ({
      key: `${doc.slug}-req-${idx}-${item.name.slice(0, 24)}`,
      name: reqAligned?.[idx]?.name ?? item.name,
      note: reqAligned?.[idx]?.note ?? item.note,
      isDemo: item.isDemo,
    })),
    originalsToCarry: localizedDetail?.originalsToCarry ?? doc.originalsToCarry,
    photocopySummary:
      localizedDetail?.photocopySummary ?? doc.photocopyRequirements.summary,
    applicationFeeAmount:
      localizedDetail?.applicationFees.amount ?? doc.applicationFees.amount,
    applicationFeeNote:
      localizedDetail?.applicationFees.note ?? doc.applicationFees.note,
    processingDuration:
      localizedDetail?.processingTime.duration ?? doc.processingTime.duration,
    processingNote:
      localizedDetail?.processingTime.note ?? doc.processingTime.note,
    applicationProcedure: doc.applicationProcedure.map((step, idx) => ({
      key: `${doc.slug}-proc-${idx}-${step.stepTitle.slice(0, 24)}`,
      stepTitle: procAligned?.[idx]?.stepTitle ?? step.stepTitle,
      description: procAligned?.[idx]?.description ?? step.description,
    })),
    faqs: doc.faqs.map((faq, idx) => ({
      ...faq,
      key: `${doc.slug}-faq-${idx}-${faq.question.slice(0, 24)}`,
      questionTe: teFaqsAligned?.[idx]?.question ?? faq.questionTe,
      answerTe: teFaqsAligned?.[idx]?.answer ?? faq.answerTe,
      questionHi: hiFaqsAligned?.[idx]?.question ?? faq.questionHi,
      answerHi: hiFaqsAligned?.[idx]?.answer ?? faq.answerHi,
    })),
  };
}
