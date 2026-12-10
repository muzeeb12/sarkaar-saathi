import { getChecklistTemplateBySlug } from "@/data/checklists";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { READINESS_RULES } from "@/data/readinessRules";
import { isApprovedOfficialUrl } from "@/lib/approvedPortals";
import { pickLocalized } from "@/lib/i18n";
import {
  ChannelRecommendation,
  DocumentReadinessDimensionStatus,
  EligibilityCheck,
  EligibilityDimensionStatus,
  MissingPrerequisite,
  ProofRequirementGroup,
  ReadinessAnswer,
  ReadinessAssessment,
  ReadinessRecommendedAction,
  ReadinessRule,
  ReadinessRuleHiTranslation,
  ReadinessVerdict,
} from "@/types/readiness";

const DEFAULT_DISCLAIMER_EN =
  "Independent Citizen Guidance Only: Sarkaar Saathi never requests Aadhaar, PAN, phone numbers, or bank details. A 'Ready' result indicates document and eligibility preparedness based on your self-declared inputs — final eligibility and approval rest solely with the issuing government authority.";
const DEFAULT_DISCLAIMER_TE =
  "స్వతంత్ర పౌర మార్గదర్శకం మాత్రమే: Sarkaar Saathi ఆధార్, పాన్, ఫోన్ నంబర్లు లేదా బ్యాంక్ వివరాలు సేకరించదు. తుది అర్హత మరియు ఆమోదాన్ని సంబంధిత ప్రభుత్వ శాఖ మాత్రమే నిర్ణయిస్తుంది.";
const DEFAULT_DISCLAIMER_HI =
  "केवल स्वतंत्र नागरिक मार्गदर्शन: Sarkaar Saathi कभी भी आधार, पैन, फ़ोन नंबर या बैंक विवरण नहीं मांगता। अंतिम पात्रता और स्वीकृति केवल संबंधित सरकारी प्राधिकरण द्वारा तय की जाती है।";

function isProofGroupApplicable(
  group: ProofRequirementGroup,
  answers: ReadinessAnswer
): boolean {
  if (!group.conditionalWhen) return true;
  const current = answers.questionAnswers[group.conditionalWhen.questionId];
  return Boolean(current && group.conditionalWhen.answerIn.includes(current));
}

function getEffectiveGroupState(
  group: ProofRequirementGroup,
  answers: ReadinessAnswer
): {
  satisfiedCount: number;
  hasExplicitMissing: boolean;
  hasNotSureOrUnanswered: boolean;
  matchedLabels: string[];
} {
  let satisfiedCount = 0;
  let explicitMissingCount = 0;
  let notSureOrBlankCount = 0;
  const matchedLabels: string[] = [];

  for (const opt of group.options) {
    const state =
      answers.proofAvailability[opt.id] ?? answers.proofAvailability[group.id];
    if (state === "have") {
      satisfiedCount += 1;
      matchedLabels.push(opt.label);
    } else if (state === "missing") {
      explicitMissingCount += 1;
    } else {
      notSureOrBlankCount += 1;
    }
  }

  const groupMet = satisfiedCount >= group.minimumRequired;
  const hasExplicitMissing = !groupMet && explicitMissingCount > 0 && notSureOrBlankCount === 0;
  const hasNotSureOrUnanswered = !groupMet && !hasExplicitMissing;

  return {
    satisfiedCount,
    hasExplicitMissing,
    hasNotSureOrUnanswered,
    matchedLabels,
  };
}

interface PrerequisiteExpansionResult {
  items: MissingPrerequisite[];
  warnings: string[];
}

function expandNestedPrerequisites(
  rootTarget: ReadinessRule,
  directMissingGroups: ProofRequirementGroup[],
  ruleCatalog: ReadinessRule[],
  hiCatalog?: Record<string, ReadinessRuleHiTranslation>
): PrerequisiteExpansionResult {
  const items: MissingPrerequisite[] = [];
  const warnings: string[] = [];
  const seenPrereqKeys = new Set<string>();
  const visitedRuleSlugs = new Set<string>([rootTarget.docSlug]);

  const ruleByDocSlug = new Map<string, ReadinessRule>();
  for (const rule of ruleCatalog) {
    if (!ruleByDocSlug.has(rule.docSlug)) {
      ruleByDocSlug.set(rule.docSlug, rule);
    }
  }

  interface QueueNode {
    proofGroupId: string;
    title: string;
    titleTe: string;
    titleHi: string;
    prerequisiteDocSlug?: string;
    depth: number;
    ancestors: Set<string>;
  }

  const queue: QueueNode[] = [];

  for (const group of directMissingGroups) {
    const hiGroup = hiCatalog?.[rootTarget.id]?.proofGroups[group.id];
    const docSlugs = Array.from(
      new Set([
        ...(group.prerequisiteDocSlugs ?? []),
        ...group.options
          .map((o) => o.docSlug)
          .filter((s): s is string => Boolean(s)),
      ])
    );

    if (docSlugs.length === 0) {
      queue.push({
        proofGroupId: group.id,
        title: group.title,
        titleTe: group.titleTe,
        titleHi: hiGroup?.title ?? group.title,
        depth: 1,
        ancestors: new Set([rootTarget.docSlug]),
      });
    } else {
      for (const slug of docSlugs) {
        queue.push({
          proofGroupId: group.id,
          title: group.title,
          titleTe: group.titleTe,
          titleHi: hiGroup?.title ?? group.title,
          prerequisiteDocSlug: slug,
          depth: 1,
          ancestors: new Set([rootTarget.docSlug]),
        });
      }
    }
  }

  while (queue.length > 0) {
    const current = queue.shift()!;
    const dedupeKey = current.prerequisiteDocSlug
      ? `slug:${current.prerequisiteDocSlug}`
      : `group:${current.proofGroupId}`;

    if (current.prerequisiteDocSlug) {
      const isDirectBaseRecoveryOnUpdate =
        current.depth === 1 &&
        rootTarget.category === "document-update" &&
        current.prerequisiteDocSlug === rootTarget.docSlug;

      if (!isDirectBaseRecoveryOnUpdate && current.ancestors.has(current.prerequisiteDocSlug)) {
        warnings.push(
          `Circular prerequisite dependency detected and skipped for "${current.prerequisiteDocSlug}".`
        );
        if (!seenPrereqKeys.has(`cycle:${dedupeKey}`)) {
          seenPrereqKeys.add(`cycle:${dedupeKey}`);
          items.push({
            proofGroupId: current.proofGroupId,
            title: current.title,
            titleTe: current.titleTe,
            titleHi: current.titleHi,
            prerequisiteDocSlug: current.prerequisiteDocSlug,
            depth: current.depth,
            isCircularReference: true,
          });
        }
        continue;
      }

      if (seenPrereqKeys.has(dedupeKey)) {
        continue;
      }

      const summary = getDocumentSummaryBySlug(current.prerequisiteDocSlug);
      if (!summary) {
        seenPrereqKeys.add(dedupeKey);
        warnings.push(
          `Invalid prerequisite document reference "${current.prerequisiteDocSlug}" ignored cleanly.`
        );
        items.push({
          proofGroupId: current.proofGroupId,
          title: current.title,
          titleTe: current.titleTe,
          titleHi: current.titleHi,
          prerequisiteDocSlug: current.prerequisiteDocSlug,
          depth: current.depth,
          isInvalidReference: true,
        });
        continue;
      }

      seenPrereqKeys.add(dedupeKey);
      const hasChecklist = Boolean(getChecklistTemplateBySlug(summary.slug));
      const nestedRule = ruleByDocSlug.get(summary.slug);

      items.push({
        proofGroupId: current.proofGroupId,
        title:
          current.depth === 1
            ? current.title
            : `Prerequisite for above: ${summary.name}`,
        titleTe:
          current.depth === 1
            ? current.titleTe
            : `పై పత్రం కోసం అవసరం: ${summary.nameTe}`,
        titleHi:
          current.depth === 1
            ? current.titleHi
            : `उपरोक्त के लिए आवश्यक: ${summary.nameHi || summary.name}`,
        prerequisiteDocSlug: summary.slug,
        depth: current.depth,
        guideHref: `/documents/${summary.slug}`,
        checklistHref: hasChecklist ? `/checklist?doc=${summary.slug}` : undefined,
        readinessTargetId: nestedRule?.id,
      });

      // Traverse child rule's mandatory prerequisites up to bounded depth (max depth 3)
      if (nestedRule && current.depth < 3 && !visitedRuleSlugs.has(nestedRule.docSlug)) {
        visitedRuleSlugs.add(nestedRule.docSlug);
        const nextAncestors = new Set(current.ancestors);
        nextAncestors.add(summary.slug);

        for (const childGroup of nestedRule.proofGroups) {
          if (childGroup.requirementKind !== "mandatory" || childGroup.conditionalWhen) {
            continue;
          }
          const childSlugs = childGroup.prerequisiteDocSlugs ?? [];
          for (const childSlug of childSlugs) {
            queue.push({
              proofGroupId: childGroup.id,
              title: childGroup.title,
              titleTe: childGroup.titleTe,
              titleHi:
                hiCatalog?.[nestedRule.id]?.proofGroups[childGroup.id]?.title ??
                childGroup.title,
              prerequisiteDocSlug: childSlug,
              depth: current.depth + 1,
              ancestors: nextAncestors,
            });
          }
        }
      }
    } else {
      if (seenPrereqKeys.has(dedupeKey)) continue;
      seenPrereqKeys.add(dedupeKey);
      items.push({
        proofGroupId: current.proofGroupId,
        title: current.title,
        titleTe: current.titleTe,
        titleHi: current.titleHi,
        depth: current.depth,
      });
    }
  }

  return { items, warnings };
}

/**
 * Pure deterministic evaluator for Sarkaar Saathi's Citizen Readiness Checker.
 * Runs entirely client-side without persisting or transmitting PII answers.
 */
export function evaluateCitizenReadiness(
  rule: ReadinessRule,
  answerInput: ReadinessAnswer,
  options: {
    ruleCatalog?: ReadinessRule[];
    hiCatalog?: Record<string, ReadinessRuleHiTranslation>;
  } = {}
): ReadinessAssessment {
  const ruleCatalog = options.ruleCatalog ?? READINESS_RULES;
  const hiRule = options.hiCatalog?.[rule.id];

  const eligibilityChecks: EligibilityCheck[] = [];
  const confirmationsEn: string[] = [];
  const confirmationsTe: string[] = [];
  const confirmationsHi: string[] = [];

  let hasVerifiedStatutoryIneligible = false;
  let hasNonEligibilityBlocker = false;
  let hasQuestionConfirmation = false;
  let needsOfflineVisit = rule.defaultChannel === "Offline";

  // A. Evaluate Questions (Eligibility & Channel & Confirmation Dimensions)
  for (const q of rule.questions) {
    const rawVal = answerInput.questionAnswers[q.id]?.trim();
    const hiQ = hiRule?.questions[q.id];
    const qLabel = q.prompt;
    const qLabelTe = q.promptTe;
    const qLabelHi = hiQ?.prompt ?? q.prompt;

    if (!rawVal) {
      hasQuestionConfirmation = true;
      eligibilityChecks.push({
        questionId: q.id,
        label: qLabel,
        labelTe: qLabelTe,
        labelHi: qLabelHi,
        status: "unanswered",
        verificationStatus: q.verificationStatus,
        ruleRole: q.ruleRole,
        detail: q.confirmSummary,
        detailTe: q.confirmSummaryTe,
        detailHi: hiQ?.confirmSummary ?? q.confirmSummary,
      });
      confirmationsEn.push(q.confirmSummary);
      confirmationsTe.push(q.confirmSummaryTe);
      confirmationsHi.push(hiQ?.confirmSummary ?? q.confirmSummary);
      continue;
    }

    if (q.offlineChannelValues?.includes(rawVal)) {
      needsOfflineVisit = true;
    }

    if (q.disqualifyingValues?.includes(rawVal)) {
      if (q.disqualifiesEligibility && q.verificationStatus === "verified") {
        hasVerifiedStatutoryIneligible = true;
      } else if (q.disqualifiesEligibility) {
        // State/unverified disqualifier triggers confirmation rather than absolute statutory rejection
        hasQuestionConfirmation = true;
      } else {
        hasNonEligibilityBlocker = true;
      }
      eligibilityChecks.push({
        questionId: q.id,
        label: qLabel,
        labelTe: qLabelTe,
        labelHi: qLabelHi,
        status: "failed",
        verificationStatus: q.verificationStatus,
        ruleRole: q.ruleRole,
        detail: q.failSummary,
        detailTe: q.failSummaryTe,
        detailHi: hiQ?.failSummary ?? q.failSummary,
      });
      continue;
    }

    if (q.confirmationValues?.includes(rawVal) || rawVal === "not-sure") {
      hasQuestionConfirmation = true;
      eligibilityChecks.push({
        questionId: q.id,
        label: qLabel,
        labelTe: qLabelTe,
        labelHi: qLabelHi,
        status: "requires-confirmation",
        verificationStatus: q.verificationStatus,
        ruleRole: q.ruleRole,
        detail: q.confirmSummary,
        detailTe: q.confirmSummaryTe,
        detailHi: hiQ?.confirmSummary ?? q.confirmSummary,
      });
      confirmationsEn.push(q.confirmSummary);
      confirmationsTe.push(q.confirmSummaryTe);
      confirmationsHi.push(hiQ?.confirmSummary ?? q.confirmSummary);
      continue;
    }

    if (q.qualifyingValues.includes(rawVal)) {
      eligibilityChecks.push({
        questionId: q.id,
        label: qLabel,
        labelTe: qLabelTe,
        labelHi: qLabelHi,
        status: "passed",
        verificationStatus: q.verificationStatus,
        ruleRole: q.ruleRole,
        detail: q.passSummary,
        detailTe: q.passSummaryTe,
        detailHi: hiQ?.passSummary ?? q.passSummary,
      });
    }
  }

  if (
    rule.verificationStatus === "requires-confirmation" ||
    rule.lastVerified === null
  ) {
    confirmationsEn.push(rule.verificationNote);
    confirmationsTe.push(rule.verificationNoteTe);
    confirmationsHi.push(hiRule?.verificationNote ?? rule.verificationNote);
  }

  // B. Separate Eligibility Dimension Result
  let eligibilityStatus: EligibilityDimensionStatus = "indicative-eligible";
  if (hasVerifiedStatutoryIneligible) {
    eligibilityStatus = "ineligible-indicative";
  } else if (
    hasQuestionConfirmation ||
    rule.verificationStatus === "requires-confirmation"
  ) {
    eligibilityStatus = "needs-confirmation";
  }

  // C. Evaluate Proof Requirement Groups (Document Readiness Dimension)
  const satisfiedProofGroups: ReadinessAssessment["satisfiedProofGroups"] = [];
  const directMissingMandatoryGroups: ProofRequirementGroup[] = [];
  const missingOptionalDocs: ReadinessAssessment["missingOptionalDocs"] = [];
  let hasUnconfirmedMandatoryDocs = false;

  for (const group of rule.proofGroups) {
    if (!isProofGroupApplicable(group, answerInput)) {
      continue;
    }

    const hiGroup = hiRule?.proofGroups[group.id];
    const groupState = getEffectiveGroupState(group, answerInput);

    if (groupState.satisfiedCount >= group.minimumRequired) {
      satisfiedProofGroups.push({
        groupId: group.id,
        title: group.title,
        titleTe: group.titleTe,
        titleHi: hiGroup?.title ?? group.title,
        matchedOptionLabels: groupState.matchedLabels,
      });
      continue;
    }

    if (group.requirementKind === "mandatory") {
      if (groupState.hasExplicitMissing) {
        directMissingMandatoryGroups.push(group);
      } else {
        hasUnconfirmedMandatoryDocs = true;
      }
    } else if (groupState.hasExplicitMissing) {
      missingOptionalDocs.push({
        groupId: group.id,
        title: group.title,
        titleTe: group.titleTe,
        titleHi: hiGroup?.title ?? group.title,
      });
    }
  }

  const expandedPrereqs = expandNestedPrerequisites(
    rule,
    directMissingMandatoryGroups,
    ruleCatalog,
    options.hiCatalog
  );

  let documentReadinessStatus: DocumentReadinessDimensionStatus = "documents-ready";
  if (directMissingMandatoryGroups.length > 0) {
    documentReadinessStatus = "missing-mandatory";
  } else if (hasUnconfirmedMandatoryDocs) {
    documentReadinessStatus = "documents-unconfirmed";
  } else if (missingOptionalDocs.length > 0) {
    documentReadinessStatus = "optional-only-missing";
  }

  // D. Channel Recommendation
  let channelRecommendation: ChannelRecommendation = "online-eligible";
  if (needsOfflineVisit) {
    channelRecommendation =
      rule.defaultChannel === "Offline"
        ? "offline-required"
        : "hybrid-portal-plus-office";
  } else if (rule.defaultChannel === "Partially Online") {
    channelRecommendation = "hybrid-portal-plus-office";
  }

  // E. Final Overall Verdict (Strictly Separating Ineligible vs Action-Needed vs Confirmation)
  let verdict: ReadinessVerdict = "ready";
  if (eligibilityStatus === "ineligible-indicative") {
    verdict = "not-eligible-indicative";
  } else if (
    documentReadinessStatus === "missing-mandatory" ||
    hasNonEligibilityBlocker
  ) {
    verdict = "action-needed";
  } else if (
    eligibilityStatus === "needs-confirmation" ||
    documentReadinessStatus === "documents-unconfirmed" ||
    hasQuestionConfirmation
  ) {
    verdict = "confirmation-required";
  }

  // F. Build Recommended Next Actions (Deduplicated & URL-Allowlisted)
  const recommendedActions: ReadinessRecommendedAction[] = [];
  const seenActionHrefs = new Set<string>();

  const pushUniqueAction = (act: ReadinessRecommendedAction) => {
    if (act.external && !isApprovedOfficialUrl(act.href)) return;
    if (seenActionHrefs.has(act.href)) return;
    seenActionHrefs.add(act.href);
    recommendedActions.push(act);
  };

  for (const missing of expandedPrereqs.items) {
    if (missing.isInvalidReference || missing.isCircularReference) continue;
    if (missing.readinessTargetId && missing.depth === 1) {
      pushUniqueAction({
        label: `Check Readiness First: ${missing.prerequisiteDocSlug}`,
        labelTe: `ముందుగా సంసిద్ధత తనిఖీ: ${missing.prerequisiteDocSlug}`,
        labelHi: `पहले तैयारी जाँचें: ${missing.prerequisiteDocSlug}`,
        href: `/readiness?target=${missing.readinessTargetId}`,
        kind: "readiness",
      });
    }
    if (missing.checklistHref) {
      pushUniqueAction({
        label: `Prepare Checklist: ${missing.prerequisiteDocSlug}`,
        labelTe: `చెక్‌లిస్ట్: ${missing.prerequisiteDocSlug}`,
        labelHi: `चेकलिस्ट तैयार करें: ${missing.prerequisiteDocSlug}`,
        href: missing.checklistHref,
        kind: "checklist",
      });
    } else if (missing.guideHref) {
      pushUniqueAction({
        label: `Read Guide: ${missing.prerequisiteDocSlug}`,
        labelTe: `గైడ్ చూడండి: ${missing.prerequisiteDocSlug}`,
        labelHi: `दस्तावेज़ गाइड पढ़ें: ${missing.prerequisiteDocSlug}`,
        href: missing.guideHref,
        kind: "guide",
      });
    }
  }

  if (getChecklistTemplateBySlug(rule.docSlug)) {
    pushUniqueAction({
      label: `Open Packing Checklist (${rule.title})`,
      labelTe: `పూర్తి చెక్‌లిస్ట్ తెరవండి (${rule.titleTe})`,
      labelHi: `पूरी चेकलिस्ट खोलें (${hiRule?.title ?? rule.title})`,
      href: `/checklist?doc=${rule.docSlug}`,
      kind: "checklist",
    });
  }

  if (needsOfflineVisit || rule.defaultChannel !== "Online") {
    pushUniqueAction({
      label: "Locate Authorized Offices & Official Locators",
      labelTe: "అధీకృత కేంద్రాలు / లోకేటర్లు చూడండి",
      labelHi: "नजदीकी केंद्र और आधिकारिक लोकेटर देखें",
      href: "/offices",
      kind: "offices",
    });
  }

  if (isApprovedOfficialUrl(rule.officialApplicationUrl)) {
    pushUniqueAction({
      label: `Official Portal: ${rule.officialSourceName}`,
      labelTe: `అధికారిక పోర్టల్: ${rule.officialSourceName}`,
      labelHi: `आधिकारिक पोर्टल: ${rule.officialSourceName}`,
      href: rule.officialApplicationUrl,
      kind: "portal",
      external: true,
    });
  }

  return {
    targetId: rule.id,
    docSlug: rule.docSlug,
    verdict,
    eligibilityStatus,
    documentReadinessStatus,
    channelRecommendation,
    eligibilityChecks,
    satisfiedProofGroups,
    missingPrerequisites: expandedPrereqs.items,
    missingOptionalDocs,
    conditionsRequiringConfirmation: Array.from(new Set(confirmationsEn)),
    conditionsRequiringConfirmationTe: Array.from(new Set(confirmationsTe)),
    conditionsRequiringConfirmationHi: Array.from(new Set(confirmationsHi)),
    recommendedActions,
    integrityWarnings: expandedPrereqs.warnings,
    sourceUrl: rule.officialSourceUrl,
    applicationUrl: rule.officialApplicationUrl,
    verificationStatus: rule.verificationStatus,
    lastVerified: rule.lastVerified,
    disclaimer: pickLocalized("en", DEFAULT_DISCLAIMER_EN),
    disclaimerTe: pickLocalized("te", DEFAULT_DISCLAIMER_EN, DEFAULT_DISCLAIMER_TE),
    disclaimerHi: pickLocalized(
      "hi",
      DEFAULT_DISCLAIMER_EN,
      DEFAULT_DISCLAIMER_TE,
      DEFAULT_DISCLAIMER_HI
    ),
  };
}
