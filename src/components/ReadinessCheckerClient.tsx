"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ClipboardCheck,
  Search,
  ShieldCheck,
} from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import {
  ReadinessQuestionStep,
  UiProofState,
} from "@/components/readiness/ReadinessQuestionStep";
import { ReadinessVerdictCard } from "@/components/readiness/ReadinessVerdictCard";
import { usePortal } from "@/context/PortalContext";
import {
  CHECKLIST_STATES,
  getChecklistTemplateBySlug,
} from "@/data/checklists";
import { createLocalizer } from "@/lib/i18n";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";
import { evaluateCitizenReadiness } from "@/lib/readinessEngine";
import { resolveLocalizedScheme } from "@/lib/schemeLocalization";
import { evaluateSchemeEligibilityWithHi } from "@/lib/schemeMatcherCore";
import {
  useChecklistStateNoteHi,
  useReadinessRulesHi,
  useSchemeReadinessHi,
  useSchemesHi,
} from "@/lib/useLazyHindiData";
import { useLocationSearch } from "@/lib/useLocationSearch";
import {
  ProofRequirementGroup,
  ReadinessAnswerValue,
  ReadinessAssessment,
  ReadinessQuestion,
  ReadinessRule,
  ReadinessTargetCategory,
} from "@/types/readiness";
import {
  GovernmentScheme,
  SchemeAgeBand,
  SchemeIncomeBand,
  SchemeOccupation,
  SchemeProfileInput,
} from "@/types/schemes";

const EMPTY_RULES: ReadinessRule[] = [];
const EMPTY_SCHEMES: GovernmentScheme[] = [];

type FilterCategory = "all" | ReadinessTargetCategory;
type StepStage = "select" | "questions" | "proofs" | "result";

/**
 * Derives a structured `ReadinessRule` directly from a verified/audited
 * `GovernmentScheme` record without inventing external rules.
 */
function buildRuleFromScheme(scheme: GovernmentScheme): ReadinessRule {
  const rules = scheme.eligibilityRules;
  const questions: ReadinessQuestion[] = [];

  if (Array.isArray(rules.states)) {
    const reqState = scheme.stateName ?? rules.states[0] ?? "Target State";
    questions.push({
      id: "scheme-state",
      prompt: `Are you a permanent / eligible resident of ${reqState}?`,
      promptTe: `మీరు ${scheme.stateNameTe ?? reqState} నివాసిగా ఉన్నారా?`,
      kind: "yes-no-unsure",
      ruleRole: "eligibility",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["yes"],
      disqualifyingValues: ["no"],
      confirmationValues: ["not-sure"],
      disqualifiesEligibility: true,
      passSummary: `Resides in ${reqState}.`,
      passSummaryTe: `${scheme.stateNameTe ?? reqState} నివాస అర్హత సరిపోతుంది.`,
      failSummary: `Restricted to ${reqState} residents.`,
      failSummaryTe: `${scheme.stateNameTe ?? reqState} నివాసితులకు మాత్రమే వర్తిస్తుంది.`,
      confirmSummary: `Verify domicile/Rice Card status in ${reqState}.`,
      confirmSummaryTe: `${scheme.stateNameTe ?? reqState} నివాస నిబంధన తనిఖీ చేయండి.`,
    });
  }

  if (rules.pensionCategoryRules) {
    questions.push({
      id: "scheme-age-band",
      prompt: "Select your age bracket (category-specific pension age norms apply):",
      promptTe: "మీ వయస్సు వర్గాన్ని ఎంచుకోండి (విభాగాల వారీగా వయోపరిమితి మారుతుంది):",
      helpText:
        "Old Age Pension requires age 60+; 50+ occupational rules and 18+ Widow/Single Woman/PWD rules also apply.",
      helpTextTe:
        "వృద్ధాప్య పెన్షన్‌కు 60+ అవసరం; 50+ వృత్తి/18+ వితంతు/దివ్యాంగ విభాగాలకు ప్రత్యేక నియమాలు ఉన్నాయి.",
      kind: "single-select",
      options: [
        { value: "under-18", label: "Under 18", labelTe: "18 లోపు" },
        { value: "18-25", label: "18–25 years", labelTe: "18–25 ఏళ్ళు" },
        { value: "26-40", label: "26–40 years", labelTe: "26–40 ఏళ్ళు" },
        { value: "41-59", label: "41–59 years", labelTe: "41–59 ఏళ్ళు" },
        { value: "60-69", label: "60–69 years", labelTe: "60–69 ఏళ్ళు" },
        { value: "70-plus", label: "70+ years", labelTe: "70+ ఏళ్ళు" },
      ],
      ruleRole: "confirmation",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["60-69", "70-plus"],
      confirmationValues: ["under-18", "18-25", "26-40", "41-59"],
      disqualifiesEligibility: false,
      passSummary: "Age aligns with Old Age (60+) as well as Widow/PWD pension categories.",
      passSummaryTe: "వయస్సు వృద్ధాప్య పెన్షన్ (60+) మరియు ఇతర విభాగాలకు సరిపోతుంది.",
      failSummary: "Confirm category-specific age requirement on SERP portal.",
      failSummaryTe: "SERP పోర్టల్‌లో వయోపరిమితిని నిర్ధారించండి.",
      confirmSummary:
        "Old Age Pension requires 60+; ages under 60 require qualifying under 50+ occupational or 18+ Widow/Single Woman/PWD categories via Grama/Ward Sachivalayam.",
      confirmSummaryTe:
        "60 లోపు వారికి 50+ వృత్తి/18+ వితంతు/దివ్యాంగ విభాగాల అర్హతను గ్రామ సచివాలయంలో నిర్ధారించుకోవాలి.",
    });
  } else if (rules.ageBands && rules.ageBands.length > 0) {
    const isSukanya = scheme.slug === "sukanya-samriddhi";
    questions.push({
      id: "scheme-age-band",
      prompt: isSukanya
        ? "Select parent / legal guardian age bracket (girl child's <10 age is checked separately):"
        : "Select your applicable age bracket:",
      promptTe: isSukanya
        ? "తల్లిదండ్రులు / సంరక్షకుల వయస్సు ఎంచుకోండి (బాలిక వయస్సు తదుపరి ప్రశ్నలో ఉంటుంది):"
        : "మీ వయస్సు వర్గాన్ని ఎంచుకోండి:",
      kind: "single-select",
      options: [
        { value: "under-18", label: "Under 18", labelTe: "18 లోపు" },
        { value: "18-25", label: "18–25 years", labelTe: "18–25 ఏళ్ళు" },
        { value: "26-40", label: "26–40 years", labelTe: "26–40 ఏళ్ళు" },
        { value: "41-59", label: "41–59 years", labelTe: "41–59 ఏళ్ళు" },
        { value: "60-69", label: "60–69 years", labelTe: "60–69 ఏళ్ళు" },
        { value: "70-plus", label: "70+ years", labelTe: "70+ ఏళ్ళు" },
      ],
      ruleRole: isSukanya ? "confirmation" : "eligibility",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: rules.ageBands,
      disqualifyingValues: isSukanya
        ? []
        : (
            ["under-18", "18-25", "26-40", "41-59", "60-69", "70-plus"] as const
          ).filter((b) => !rules.ageBands!.includes(b)),
      disqualifiesEligibility: !isSukanya,
      passSummary: "Age band aligns with scheme norms.",
      passSummaryTe: "వయోపరిమితి సరిపోతుంది.",
      failSummary: "Age bracket falls outside scheme criteria.",
      failSummaryTe: "వయస్సు నిబంధనలకు సరిపోకపోవచ్చు.",
      confirmSummary: "Confirm age criteria on scheme portal.",
      confirmSummaryTe: "వయోపరిమితి పోర్టల్‌లో తనిఖీ చేయండి.",
    });
  }

  if (scheme.slug === "sukanya-samriddhi") {
    questions.push({
      id: "scheme-girl-child-confirm",
      prompt: "Is this account being opened for a girl child aged below 10 years?",
      promptTe: "ఈ ఖాతాను 10 సంవత్సరాల లోపు ఆడపిల్ల పేరుమీద తెరుస్తున్నారా?",
      kind: "yes-no-unsure",
      ruleRole: "eligibility",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["yes"],
      disqualifyingValues: ["no"],
      confirmationValues: ["not-sure"],
      disqualifiesEligibility: true,
      passSummary: "Meets core Sukanya Samriddhi girl-child (<10 years) age rule.",
      passSummaryTe: "10 సంవత్సరాల లోపు ఆడపిల్ల నియమం సరిపోతుంది.",
      failSummary: "New Sukanya Samriddhi accounts can only be opened for girl children under age 10.",
      failSummaryTe: "10 సంవత్సరాల లోపు ఆడపిల్ల పేరుమీద మాత్రమే కొత్త సుకన్య సమృద్ధి ఖాతా తెరవగలరు.",
      confirmSummary: "Verify girl child's Birth Certificate (<10 years) at Post Office / bank.",
      confirmSummaryTe: "జనన ధృవీకరణ పత్రంతో బాలిక వయస్సు (10 లోపు) నిర్ధారించండి.",
    });
  }

  if (rules.occupations && rules.occupations.length > 0) {
    questions.push({
      id: "scheme-occupation",
      prompt: "Select your current occupation / role:",
      promptTe: "మీ ప్రస్తుత వృత్తిని ఎంచుకోండి:",
      kind: "single-select",
      options: [
        { value: "student", label: "Student", labelTe: "విద్యార్థి" },
        { value: "farmer", label: "Farmer / Cultivator", labelTe: "రైతు" },
        { value: "artisan", label: "Traditional Artisan", labelTe: "చేతివృత్తిదారు" },
        { value: "self-employed", label: "Self-Employed / Business", labelTe: "స్వయం ఉపాధి" },
        { value: "salaried", label: "Salaried Employee", labelTe: "ఉద్యోగి" },
        { value: "homemaker", label: "Homemaker / Unorganized", labelTe: "గృహిణి / కార్మికులు" },
        { value: "unemployed", label: "Job Seeker / Unemployed", labelTe: "నిరుద్యోగి" },
        { value: "retired", label: "Senior Citizen / Retired", labelTe: "విశ్రాంత / వృద్ధులు" },
      ],
      ruleRole: "eligibility",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: rules.occupations,
      disqualifyingValues: (
        [
          "student",
          "farmer",
          "artisan",
          "self-employed",
          "salaried",
          "homemaker",
          "unemployed",
          "retired",
        ] as const
      ).filter((o) => !rules.occupations!.includes(o)),
      disqualifiesEligibility: true,
      passSummary: "Occupation aligns with scheme target group.",
      passSummaryTe: "వృత్తి వివరాలకు సరిపోతుంది.",
      failSummary: "Scheme targets a different occupation category.",
      failSummaryTe: "ఈ పథకం వేరే వృత్తి వర్గాలకు ఉద్దేశించబడింది.",
      confirmSummary: "Confirm occupation eligibility.",
      confirmSummaryTe: "వృత్తి అర్హతను నిర్ధారించండి.",
    });
  }

  if (rules.incomeBands && rules.incomeBands.length > 0) {
    const isMigNineLakh = Boolean(rules.migUpperCapNineLakh);
    questions.push({
      id: "scheme-income",
      prompt: "Select your household's approximate annual income band:",
      promptTe: "మీ కుటుంబ వార్షిక ఆదాయ వర్గాన్ని ఎంచుకోండి:",
      helpText: isMigNineLakh
        ? "PMAY-U 2.0 covers EWS (≤ ₹3L), LIG (₹3L–₹6L), and MIG up to ₹9 Lakh/year."
        : undefined,
      helpTextTe: isMigNineLakh
        ? "PMAY-U 2.0 కింద EWS (₹3L), LIG (₹3–₹6L) మరియు MIG గరిష్టంగా ₹9 లక్షల వరకు వర్తిస్తుంది."
        : undefined,
      kind: "single-select",
      options: [
        { value: "low-under-3l", label: "Under ₹3 Lakh/year", labelTe: "₹3 లక్షల లోపు" },
        { value: "ews-under-8l", label: "₹3 Lakh – ₹8 Lakh/year", labelTe: "₹3L – ₹8L లోపు" },
        { value: "above-8l", label: "Above ₹8 Lakh/year", labelTe: "₹8 లక్షల పైన" },
      ],
      ruleRole: isMigNineLakh ? "confirmation" : "eligibility",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: isMigNineLakh
        ? ["low-under-3l", "ews-under-8l"]
        : rules.incomeBands,
      confirmationValues: isMigNineLakh ? ["above-8l"] : undefined,
      disqualifyingValues: isMigNineLakh
        ? []
        : (["low-under-3l", "ews-under-8l", "above-8l"] as const).filter(
            (b) => !rules.incomeBands!.includes(b)
          ),
      disqualifiesEligibility: !isMigNineLakh,
      passSummary: "Income band falls within published limits.",
      passSummaryTe: "ఆదాయ పరిమితిలో ఉంది.",
      failSummary: "Published income thresholds may exclude this bracket.",
      failSummaryTe: "ఆదాయ పరిమితి మించి ఉండవచ్చు.",
      confirmSummary: isMigNineLakh
        ? "PMAY-U 2.0 caps MIG at ₹9 Lakh/year — confirm total household income is ≤ ₹9L/year and you do not own a pucca house."
        : "Verify household income limit on official portal.",
      confirmSummaryTe: isMigNineLakh
        ? "PMAY-U 2.0 MIG గరిష్ట పరిమితి సంవత్సరానికి ₹9 లక్షలు మాత్రమే — మీ ఆదాయం ₹9L లోపు ఉందని నిర్ధారించండి."
        : "పోర్టల్‌లో ఆదాయ పరిమితి చూడండి.",
    });
  }

  if (rules.taxpayerExclusionApplies) {
    questions.push({
      id: "scheme-non-taxpayer",
      prompt: "Confirm that eligible family members are NOT Income Tax payers or constitutional/govt pensioners excluded by guidelines:",
      promptTe: "కుటుంబంలో ఆదాయపు పన్ను చెల్లింపుదారులు / మినహాయించబడిన ప్రభుత్వ ఉద్యోగులు లేరా?",
      kind: "yes-no-unsure",
      ruleRole: "confirmation",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["yes"],
      disqualifyingValues: ["no"],
      confirmationValues: ["not-sure"],
      disqualifiesEligibility: true,
      passSummary: "Applicant declares no income-taxpayer exclusion.",
      passSummaryTe: "ఆదాయపు పన్ను మినహాయింపు లేదని నిర్ధారించారు.",
      failSummary: "Official scheme rules exclude Income Tax payers.",
      failSummaryTe: "ఆదాయపు పన్ను చెల్లింపుదారులకు ఈ పథకం వర్తించదు.",
      confirmSummary: "Confirm Income Tax payer status before applying.",
      confirmSummaryTe: "పన్ను చెల్లింపుదారు స్థితిని ముందుగా నిర్ధారించండి.",
    });
  }

  if (rules.seccOrListBasedSelection) {
    questions.push({
      id: "scheme-list-inclusion",
      prompt:
        scheme.slug === "ayushman-bharat-pmjay"
          ? "Does your family appear in SECC 2011 / converged state list, OR is the beneficiary age 70+ (Vaya Vandana)?"
          : "Is the household included in the official survey/waitlist (SECC-2011 / Awaas+ / Gram Sabha)?",
      promptTe:
        scheme.slug === "ayushman-bharat-pmjay"
          ? "మీ కుటుంబం SECC 2011 / రాష్ట్ర జాబితాలో ఉందా, లేదా లబ్ధిదారు వయస్సు 70+ ఉందా?"
          : "మీ కుటుంబం SECC-2011 / Awaas+ / గ్రామసభ అధికారిక జాబితాలో ఉందా?",
      kind: "yes-no-unsure",
      ruleRole: "confirmation",
      verificationStatus: "requires-confirmation",
      qualifyingValues: ["yes"],
      confirmationValues: ["no", "not-sure"],
      disqualifiesEligibility: false,
      passSummary: "Applicant indicates SECC / official list eligibility or 70+ universal category.",
      passSummaryTe: "అధికారిక జాబితా / 70+ వృద్ధుల విభాగంలో ఉన్నట్లు సూచించారు.",
      failSummary: "Official database/list inclusion must be verified before expecting benefits.",
      failSummaryTe: "అధికారిక జాబితాలో పేరు ఉందో ముందుగా తనిఖీ చేయాలి.",
      confirmSummary:
        "Eligibility depends on SECC / Awaas+ / PM-JAY official lists rather than open online self-registration.",
      confirmSummaryTe:
        "ఈ పథకం SECC / Awaas+ / PM-JAY అధికారిక జాబితాల ఆధారంగా మాత్రమే అమలవుతుంది.",
    });
  }

  if (rules.requiresAdultFemaleLpgHolder) {
    questions.push({
      id: "scheme-lpg-woman",
      prompt:
        "Does an adult woman (18+) hold an active AP White Rice Card and domestic LPG connection strictly in her name?",
      promptTe:
        "18+ వయస్సు మహిళ పేరుమీద చెల్లుబాటు అయ్యే AP తెల్ల రైస్ కార్డ్ మరియు గృహ LPG కనెక్షన్ ఉందా?",
      kind: "yes-no-unsure",
      ruleRole: "confirmation",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["yes"],
      disqualifyingValues: ["no"],
      confirmationValues: ["not-sure"],
      disqualifiesEligibility: false,
      passSummary: "Adult female Rice Card & LPG connection holder alignment noted.",
      passSummaryTe: "మహిళ పేరుమీద రైస్ కార్డ్ & LPG కనెక్షన్ వివరాలు సరిపోతున్నాయి.",
      failSummary: "Deepam 2.0 requires an adult woman (18+) holding an AP White Rice Card and domestic LPG connection in her own name.",
      failSummaryTe: "18+ మహిళ పేరుమీద AP తెల్ల రైస్ కార్డ్ మరియు గృహ LPG కనెక్షన్ తప్పనిసరి.",
      confirmSummary: "Confirm e-KYC and LPG consumer linkage at GSWS / gas distributor.",
      confirmSummaryTe: "GSWS సచివాలయం లేదా గ్యాస్ ఏజెన్సీలో e-KYC లింకేజీని నిర్ధారించండి.",
    });
  }

  if (rules.aggregateSubSchemes) {
    questions.push({
      id: "scheme-subscheme-confirm",
      prompt:
        "Have you checked the specific Ministry/UGC/AICTE sub-scheme income & marks cutoff inside NSP?",
      promptTe:
        "NSP పోర్టల్‌లో మీరు దరఖాస్తు చేసే నిర్దిష్ట స్కాలర్‌షిప్ ఉప-పథకం ఆదాయ & మార్కుల నియమాలను చూశారా?",
      kind: "yes-no-unsure",
      ruleRole: "confirmation",
      verificationStatus: "requires-confirmation",
      qualifyingValues: ["yes"],
      confirmationValues: ["no", "not-sure"],
      disqualifiesEligibility: false,
      passSummary: "Specific NSP sub-scheme circular reviewed.",
      passSummaryTe: "నిర్దిష్ట NSP ఉప-పథకం నియమాలను పరిశీలించారు.",
      failSummary: "Review your chosen NSP sub-scheme notice carefully before submitting OTR.",
      failSummaryTe: "OTR దరఖాస్తుకు ముందు సంబంధిత ఉప-పథకం నియమాలు తప్పక చూడండి.",
      confirmSummary:
        "NSP hosts multiple schemes with distinct income and merit rules — verify exact cutoffs in the scheme PDF on scholarships.gov.in.",
      confirmSummaryTe:
        "NSP లోని ప్రతి ఉప-పథకానికి వేర్వేరు ఆదాయ మరియు మార్కుల నియమాలు ఉంటాయి — scholarships.gov.in లో నిర్ధారించండి.",
    });
  }

  if (questions.length === 0) {
    questions.push({
      id: "scheme-general-confirm",
      prompt: "Have you reviewed the beneficiary rules for this scheme on the official portal?",
      promptTe: "అధికారిక పోర్టల్‌లో ఈ పథకం అర్హత నిబంధనలను చూశారా?",
      kind: "yes-no-unsure",
      ruleRole: "confirmation",
      verificationStatus: scheme.verificationStatus,
      qualifyingValues: ["yes"],
      confirmationValues: ["no", "not-sure"],
      disqualifiesEligibility: false,
      passSummary: "Reviewed official scheme category requirements.",
      passSummaryTe: "అధికారిక పథకం నియమాలను పరిశీలించారు.",
      failSummary: "Confirm requirements on portal.",
      failSummaryTe: "పోర్టల్‌లో నియమాలు చూడండి.",
      confirmSummary: scheme.verificationNote,
      confirmSummaryTe: scheme.verificationNoteTe,
    });
  }

  const proofGroups: ProofRequirementGroup[] = scheme.requiredDocuments.map(
    (doc, idx) => ({
      id: `scheme-req-${scheme.slug}-${idx}`,
      title: doc.name,
      titleTe: doc.nameTe,
      requirementKind: "mandatory",
      minimumRequired: 1,
      prerequisiteDocSlugs: doc.docSlug ? [doc.docSlug] : undefined,
      options: [
        {
          id: `scheme-req-opt-${scheme.slug}-${idx}`,
          label: doc.name,
          labelTe: doc.nameTe,
          docSlug: doc.docSlug,
        },
      ],
    })
  );

  return {
    id: `scheme:${scheme.slug}`,
    docSlug: scheme.requiredDocuments.find((d) => d.docSlug)?.docSlug ?? scheme.slug,
    category: "scheme",
    title: scheme.name,
    titleTe: scheme.nameTe,
    summary: scheme.description,
    summaryTe: scheme.descriptionTe,
    jurisdiction:
      scheme.governmentLevel === "Central"
        ? "Central Govt Scheme"
        : `${scheme.stateName ?? "State"} Scheme`,
    jurisdictionTe:
      scheme.governmentLevel === "Central"
        ? "కేంద్ర ప్రభుత్వ పథకం"
        : `${scheme.stateNameTe ?? scheme.stateName ?? "రాష్ట్ర"} పథకం`,
    officialSourceName: scheme.officialPortalName,
    officialSourceUrl: scheme.officialInformationUrl,
    officialApplicationUrl: scheme.officialApplicationUrl,
    verificationStatus: scheme.verificationStatus,
    lastVerified: scheme.lastVerified,
    verificationNote: scheme.verificationNote,
    verificationNoteTe: scheme.verificationNoteTe,
    defaultChannel:
      scheme.actionPortalRole === "branch-registration"
        ? "Offline"
        : scheme.actionPortalRole === "beneficiary-status"
          ? "Partially Online"
          : "Online",
    questions,
    proofGroups,
  };
}

export function ReadinessCheckerClient({
  rules = EMPTY_RULES,
  schemes = EMPTY_SCHEMES,
  initialTargetId,
}: {
  rules?: ReadinessRule[];
  schemes?: GovernmentScheme[];
  initialTargetId?: string;
}) {
  const { language } = usePortal();
  const L = createLocalizer(language);

  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState<string>(CHECKLIST_STATES[0]);

  const rulesHi = useReadinessRulesHi(language);
  const schemesHiBundle = useSchemesHi(language, searchQuery);
  const schemeHiBuilder = useSchemeReadinessHi(language);
  const getChecklistStateNoteHi = useChecklistStateNoteHi(language);

  const locationSearch = useLocationSearch();
  const urlTargetParam = useMemo(
    () => new URLSearchParams(locationSearch).get("target")?.trim() || undefined,
    [locationSearch]
  );

  const allTargets = useMemo(() => {
    const schemeTargets = schemes.map((s) => buildRuleFromScheme(s));
    return [...rules, ...schemeTargets];
  }, [rules, schemes]);

  const initialMatch = useMemo(() => {
    const slug = urlTargetParam ?? initialTargetId?.trim();
    if (!slug) return undefined;
    return (
      allTargets.find((t) => t.id === slug || t.id === `scheme:${slug}`) ??
      allTargets.find((t) => t.docSlug === slug)
    );
  }, [allTargets, urlTargetParam, initialTargetId]);

  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(
    initialMatch?.id ?? null
  );
  const [stage, setStage] = useState<StepStage>(
    initialMatch ? "questions" : "select"
  );
  const [questionAnswers, setQuestionAnswers] = useState<
    Record<string, ReadinessAnswerValue>
  >({});
  const [proofStates, setProofStates] = useState<Record<string, UiProofState>>(
    {}
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const urlSlug = urlTargetParam ?? initialTargetId?.trim() ?? "";
  const [syncedUrlSlug, setSyncedUrlSlug] = useState(urlSlug);
  if (urlSlug !== syncedUrlSlug) {
    setSyncedUrlSlug(urlSlug);
    const match = urlSlug
      ? allTargets.find((t) => t.id === urlSlug || t.id === `scheme:${urlSlug}`) ??
        allTargets.find((t) => t.docSlug === urlSlug)
      : undefined;
    if (match) {
      setSelectedTargetId(match.id);
      setStage("questions");
      setQuestionAnswers({});
      setProofStates({});
      setValidationError(null);
    } else if (!urlSlug) {
      setSelectedTargetId(null);
      setStage("select");
      setQuestionAnswers({});
      setProofStates({});
      setValidationError(null);
    }
  }

  const sensitiveCheck = detectSensitiveInput(searchQuery);

  const categoryCounts = useMemo(() => {
    let appCount = 0;
    let updCount = 0;
    let schemeCount = 0;
    for (const item of allTargets) {
      if (item.category === "document-application") appCount += 1;
      else if (item.category === "document-update") updCount += 1;
      else if (item.category === "scheme") schemeCount += 1;
    }
    return { total: allTargets.length, appCount, updCount, schemeCount };
  }, [allTargets]);

  const filteredTargets = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : searchQuery.trim().toLowerCase();
    return allTargets.filter((target) => {
      const catOk =
        categoryFilter === "all" || target.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      const schemeSlug = target.id.replace("scheme:", "");
      const hiItem =
        target.category === "scheme"
          ? schemesHiBundle?.schemes[schemeSlug]
          : undefined;
      const hiRule =
        target.category !== "scheme" ? rulesHi?.[target.id] : undefined;
      const hiTitle =
        target.category === "scheme" ? hiItem?.name : hiRule?.title;
      const hiSummary =
        target.category === "scheme" ? hiItem?.description : hiRule?.summary;
      return (
        target.title.toLowerCase().includes(q) ||
        target.titleTe.toLowerCase().includes(q) ||
        (hiTitle?.toLowerCase().includes(q) ?? false) ||
        target.summary.toLowerCase().includes(q) ||
        target.summaryTe.toLowerCase().includes(q) ||
        (hiSummary?.toLowerCase().includes(q) ?? false) ||
        target.docSlug.toLowerCase().includes(q)
      );
    });
  }, [
    allTargets,
    categoryFilter,
    searchQuery,
    sensitiveCheck.isSensitive,
    rulesHi,
    schemesHiBundle,
  ]);

  const activeRule = useMemo(
    () => allTargets.find((t) => t.id === selectedTargetId),
    [allTargets, selectedTargetId]
  );

  const activeHiRule = useMemo(() => {
    if (!activeRule) return undefined;
    if (activeRule.category === "scheme") {
      const sSlug = activeRule.id.replace("scheme:", "");
      const scheme = schemes.find((s) => s.slug === sSlug);
      const sHi = schemesHiBundle?.schemes[sSlug];
      if (!scheme) return undefined;
      if (schemeHiBuilder) {
        return schemeHiBuilder(scheme, activeRule.proofGroups, sHi);
      }
      return undefined;
    }
    return rulesHi?.[activeRule.id];
  }, [activeRule, rulesHi, schemes, schemesHiBundle, schemeHiBuilder]);

  const activeAssessment: ReadinessAssessment | null = useMemo(() => {
    if (stage !== "result" || !activeRule) return null;

    const normalizedProofMap = Object.fromEntries(
      Object.entries(proofStates).map(([k, v]) => [
        k,
        v === "original" || v === "digital" ? "have" : v,
      ])
    ) as Record<string, "have" | "missing" | "not-sure">;

    const effectiveHiCatalog =
      activeRule.category === "scheme" && activeHiRule
        ? { ...(rulesHi ?? {}), [activeRule.id]: activeHiRule }
        : rulesHi;

    const baseAssessment = evaluateCitizenReadiness(
      activeRule,
      {
        questionAnswers,
        proofAvailability: normalizedProofMap,
      },
      {
        ruleCatalog: rules,
        hiCatalog: effectiveHiCatalog,
      }
    );

    if (activeRule.category !== "scheme") {
      return baseAssessment;
    }

    // Also evaluate via audited `schemeMatcherCore` to ensure 100% scheme rule alignment
    const sSlug = activeRule.id.replace("scheme:", "");
    const scheme = schemes.find((s) => s.slug === sSlug);
    if (!scheme) return baseAssessment;

    const schemeHi = schemesHiBundle?.schemes[sSlug];
    const resolvedProfileState =
      scheme.governmentLevel === "Central"
        ? selectedState
        : questionAnswers["scheme-state"] === "yes"
          ? scheme.stateName ?? "Andhra Pradesh"
          : questionAnswers["scheme-state"] === "no"
            ? "Other State"
            : "";
    const profile: SchemeProfileInput = {
      state: resolvedProfileState,
      ageBand: (questionAnswers["scheme-age-band"] as SchemeAgeBand) ?? "",
      occupation: (questionAnswers["scheme-occupation"] as SchemeOccupation) ?? "",
      isStudent:
        questionAnswers["scheme-occupation"] === "student" ? "yes" : "unknown",
      incomeBand: (questionAnswers["scheme-income"] as SchemeIncomeBand) ?? "",
    };
    const matcherResult = evaluateSchemeEligibilityWithHi(
      scheme,
      profile,
      schemeHi
    );

    return {
      ...baseAssessment,
      conditionsRequiringConfirmation: Array.from(
        new Set([
          ...baseAssessment.conditionsRequiringConfirmation,
          ...matcherResult.needsConfirmation,
        ])
      ),
      conditionsRequiringConfirmationTe: Array.from(
        new Set([
          ...baseAssessment.conditionsRequiringConfirmationTe,
          ...matcherResult.needsConfirmationTe,
        ])
      ),
      conditionsRequiringConfirmationHi: Array.from(
        new Set([
          ...baseAssessment.conditionsRequiringConfirmationHi,
          ...(matcherResult.needsConfirmationHi ?? []),
        ])
      ),
    };
  }, [
    stage,
    activeRule,
    activeHiRule,
    proofStates,
    questionAnswers,
    selectedState,
    rules,
    rulesHi,
    schemes,
    schemesHiBundle,
  ]);

  const handleSelectTarget = (target: ReadinessRule) => {
    setSelectedTargetId(target.id);
    setStage("questions");
    setQuestionAnswers({});
    setProofStates({});
    setValidationError(null);
  };

  const handleReset = () => {
    setSelectedTargetId(null);
    setStage("select");
    setQuestionAnswers({});
    setProofStates({});
    setValidationError(null);
  };

  const handleNextFromQuestions = () => {
    if (!activeRule) return;
    const missingAnswers = activeRule.questions.some(
      (q) => !questionAnswers[q.id]?.trim()
    );
    if (missingAnswers) {
      setValidationError(
        L(
          "Please select an option for every question (choose 'Not Sure' if uncertain) before continuing.",
          "ముందుకు వెళ్ళే ముందు ప్రతి ప్రశ్నకు ఒక సమాధానం ఎంచుకోండి (తెలియకపోతే 'తెలియదు' ఎంచుకోండి).",
          "आगे बढ़ने से पहले कृपया प्रत्येक प्रश्न के लिए एक विकल्प चुनें (अनिश्चित होने पर 'निश्चित नहीं' चुनें)।"
        )
      );
      return;
    }
    setValidationError(null);
    setStage("proofs");
  };

  const handleNextFromProofs = () => {
    if (!activeRule) return;
    const applicableGroups = activeRule.proofGroups.filter((grp) => {
      if (!grp.conditionalWhen) return true;
      const val = questionAnswers[grp.conditionalWhen.questionId];
      return Boolean(val && grp.conditionalWhen.answerIn.includes(val));
    });
    const anyMissingSelection = applicableGroups.some((grp) =>
      grp.options.every((opt) => !(proofStates[opt.id] ?? proofStates[grp.id]))
    );
    if (anyMissingSelection) {
      setValidationError(
        L(
          "Please select availability for each document group ('Missing' or 'Not Sure' if unavailable).",
          "దయచేసి ప్రతి పత్ర సమూహానికి లభ్యతను ఎంచుకోండి (లేకపోతే 'లేదు' / 'తెలియదు' ఎంచుకోండి).",
          "कृपया प्रत्येक दस्तावेज़ समूह की उपलब्धता चुनें (उपलब्ध न होने पर 'उपलब्ध नहीं' या 'निश्चित नहीं' चुनें)।"
        )
      );
      return;
    }
    setValidationError(null);
    setStage("result");
  };

  const stateTemplate = activeRule
    ? getChecklistTemplateBySlug(activeRule.docSlug)
    : undefined;
  const resolvedStateNote = stateTemplate
    ? language === "te"
      ? stateTemplate.stateNotesTe?.[selectedState] ??
        `${selectedState} రాష్ట్ర రెవెన్యూ / పోర్టల్ నిబంధనలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.`
      : language === "hi"
        ? getChecklistStateNoteHi
          ? getChecklistStateNoteHi(stateTemplate.docSlug, selectedState)
          : `${selectedState} की स्थानीय प्रक्रिया एवं नवीनतम शुल्क आधिकारिक पोर्टल पर सत्यापित करें।`
        : stateTemplate.stateNotes[selectedState] ??
          `Standard ${selectedState} portal/office verification rules apply; confirm exact local circulars directly on the official portal.`
    : L(
        `Verify ${selectedState}-specific procedures on the official government portal.`,
        `${selectedState} ప్రక్రియను అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.`,
        `${selectedState} की स्थानीय प्रक्रिया आधिकारिक पोर्टल पर सत्यापित करें।`
      );

  const activeTargetDisplayTitle = useMemo(() => {
    if (!activeRule) return "";
    if (activeRule.category === "scheme") {
      const sSlug = activeRule.id.replace("scheme:", "");
      const s = schemes.find((item) => item.slug === sSlug);
      if (s) {
        return resolveLocalizedScheme(s, language, schemesHiBundle?.schemes[sSlug]).name;
      }
    }
    return L(
      activeRule.title,
      activeRule.titleTe,
      rulesHi?.[activeRule.id]?.title ?? activeRule.title
    );
  }, [activeRule, schemes, schemesHiBundle, rulesHi, language, L]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]">
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {L(
                  "Citizen Readiness Checker · Client-Side Only",
                  "పౌర సంసిద్ధత తనిఖీ · ప్రైవేట్ బ్రౌజర్ టూల్",
                  "नागरिक तैयारी जांचकर्ता · पूर्णतः निजी"
                )}
              </span>
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {L(
                "Check If You Are Ready Before Applying",
                "దరఖాస్తుకు ముందు మీ అర్హత & పత్రాల సంసిద్ధతను తనిఖీ చేయండి",
                "आवेदन से पहले अपनी पात्रता व दस्तावेज़ तैयारी जांचें"
              )}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {L(
                "Answer simple, non-sensitive eligibility and proof questions to see what you already satisfy, what requires confirmation, and which missing prerequisite documents to obtain first.",
                "సులభమైన అర్హత & పత్రాల ప్రశ్నలకు సమాధానం ఇచ్చి మీరు వెంటనే దరఖాస్తు చేయవచ్చో, లేక ముందుగా ఏ పత్రం సిద్ధం చేసుకోవాలో తెలుసుకోండి.",
                "सरल और गैर-संवेदनशील प्रश्नों के उत्तर देकर जानें कि आप सीधे आवेदन कर सकते हैं या पहले कौन-से आवश्यक दस्तावेज़ बनवाने होंगे।"
              )}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <LanguageSelector compact />
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <label htmlFor="readiness-state-select">
                {L("State:", "రాష్ట్రం:", "राज्य:")}
              </label>
              <select
                id="readiness-state-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0B1F3A]"
              >
                {CHECKLIST_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stage 1: Welcome & Searchable Service Catalog */}
      {stage === "select" && (
        <section
          aria-labelledby="readiness-select-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="readiness-select-heading"
                className="text-lg font-extrabold text-[#0B1F3A] sm:text-xl"
              >
                {L(
                  "Step 1 of 3 · Choose a Document, Update, or Scheme",
                  "దశ 1/3 · పత్రం, అప్‌డేట్ లేదా పథకాన్ని ఎంచుకోండి",
                  "चरण 1/3 · दस्तावेज़, अपडेट या योजना चुनें"
                )}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                {L(
                  "Covers 10 verified/state-aware document guides and all 17 Central & AP welfare schemes.",
                  "10 ప్రధాన పత్రం/అప్‌డేట్ మార్గదర్శకాలు మరియు 17 కేంద్ర/AP సంక్షేమ పథకాలను తనిఖీ చేయండి.",
                  "10 प्रमुख दस्तावेज़/अपडेट और सभी 17 केंद्रीय/AP कल्याणकारी योजनाएं शामिल हैं।"
                )}
              </p>
            </div>

            <div className="w-full md:w-80">
              <label htmlFor="readiness-search-input" className="sr-only">
                {L(
                  "Search document or scheme",
                  "పత్రం లేదా పథకం శోధించండి",
                  "दस्तावेज़ या योजना खोजें"
                )}
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 focus-within:border-[#0B1F3A] focus-within:bg-white">
                <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <input
                  id="readiness-search-input"
                  type="text"
                  maxLength={INPUT_LIMITS.search}
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(clampInput(e.target.value, INPUT_LIMITS.search))
                  }
                  placeholder={L(
                    "Search (e.g. Passport, EWS, Aadhaar, PM-KISAN)...",
                    "శోధించండి (ఉదా. పాస్‌పోర్ట్, EWS, ఆధార్, PM-KISAN)...",
                    "खोजें (जैसे Passport, EWS, Aadhaar, PM-KISAN)..."
                  )}
                  className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:outline-none"
                />
              </div>
              {sensitiveCheck.warningMessage && (
                <div
                  role="alert"
                  className="mt-2 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-900"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{sensitiveCheck.warningMessage}</span>
                </div>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  key: "all" as const,
                  label: `${L("All Services", "అన్నీ", "सभी सेवाएँ")} (${categoryCounts.total})`,
                },
                {
                  key: "document-application" as const,
                  label: `${L("New Documents", "కొత్త పత్రాలు", "नए दस्तावेज़")} (${categoryCounts.appCount})`,
                },
                {
                  key: "document-update" as const,
                  label: `${L("Updates & Corrections", "అప్‌డేట్‌లు", "अपडेट व सुधार")} (${categoryCounts.updCount})`,
                },
                {
                  key: "scheme" as const,
                  label: `${L("Welfare Schemes", "సంక్షేమ పథకాలు", "कल्याणकारी योजनाएँ")} (${categoryCounts.schemeCount})`,
                },
              ] as const
            ).map((tab) => {
              const active = categoryFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#0B1F3A] text-white"
                      : "border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Targets Grid */}
          {filteredTargets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
              {L(
                "No matching document or scheme found.",
                "సరిపోయే సేవ కనుగొనబడలేదు.",
                "कोई मिलती-जुलती सेवा नहीं मिली।"
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTargets.map((target) => {
                const schemeSlug = target.id.replace("scheme:", "");
                const schemeHiItem =
                  target.category === "scheme"
                    ? schemesHiBundle?.schemes[schemeSlug]
                    : undefined;
                const ruleHiItem =
                  target.category !== "scheme"
                    ? rulesHi?.[target.id]
                    : undefined;
                const title = L(
                  target.title,
                  target.titleTe,
                  target.category === "scheme"
                    ? schemeHiItem?.name ?? target.title
                    : ruleHiItem?.title ?? target.title
                );
                const summary = L(
                  target.summary,
                  target.summaryTe,
                  target.category === "scheme"
                    ? schemeHiItem?.description ?? target.summary
                    : ruleHiItem?.summary ?? target.summary
                );

                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => handleSelectTarget(target)}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-left transition-all hover:border-[#0B1F3A] hover:bg-white hover:shadow-md cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-[#0B1F3A]">
                          {target.category === "document-application"
                            ? L("Document", "పత్రం", "दस्तावेज़")
                            : target.category === "document-update"
                              ? L("Update", "అప్‌డేట్", "अपडेट")
                              : L("Scheme", "పథకం", "योजना")}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                            target.verificationStatus === "verified"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                              : target.verificationStatus === "outdated"
                                ? "border-orange-300 bg-orange-50 text-orange-950"
                                : target.verificationStatus === "unavailable"
                                  ? "border-slate-300 bg-slate-100 text-slate-800"
                                  : "border-amber-300 bg-amber-50 text-amber-950"
                          }`}
                        >
                          {target.verificationStatus === "verified"
                            ? L("Verified rule", "ధృవీకరించబడింది", "सत्यापित नियम")
                            : target.verificationStatus === "outdated"
                              ? L(
                                  "May be outdated",
                                  "పాతదిగా ఉండవచ్చు",
                                  "पुरानी हो सकती है"
                                )
                              : target.verificationStatus === "unavailable"
                                ? L(
                                    "Info unavailable",
                                    "వివరాలు లేవు",
                                    "जानकारी अनुपलब्ध"
                                  )
                                : L(
                                    "Confirmation needed",
                                    "నిర్ధారణ అవసరం",
                                    "पुष्टि आवश्यक"
                                  )}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold text-[#0B1F3A] group-hover:underline">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                        {summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-bold text-[#9A3412]">
                      <span>
                        {L(
                          "Start Readiness Check",
                          "తనిఖీ ప్రారంభించండి",
                          "तैयारी जांच शुरू करें"
                        )}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Privacy Pledge Strip */}
          <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#138808]" aria-hidden="true" />
            <span>
              {L(
                "Zero Aadhaar, PAN, OTP, or exact income numbers are collected. 100% browser-side readiness calculation.",
                "ఆధార్, పాన్, OTP లేదా ఖచ్చితమైన ఆదాయ వివరాలు సేకరించబడవు — 100% బ్రౌజర్‌లోనే పనిచేస్తుంది.",
                "कोई आधार, पैन, OTP या सटीक आय विवरण एकत्र नहीं किया जाता — 100% ब्राउज़र में गणना।"
              )}
            </span>
          </p>
        </section>
      )}

      {/* Stage 2 & 3: Questions & Proofs */}
      {(stage === "questions" || stage === "proofs") && activeRule && (
        <ReadinessQuestionStep
          rule={activeRule}
          hiRule={activeHiRule}
          language={language}
          stepPhase={stage}
          questionAnswers={questionAnswers}
          proofStates={proofStates}
          validationError={validationError}
          onAnswerChange={(qId, val) => {
            setValidationError(null);
            setQuestionAnswers((prev) => ({ ...prev, [qId]: val }));
          }}
          onProofChange={(optId, state) => {
            setValidationError(null);
            setProofStates((prev) => ({ ...prev, [optId]: state }));
          }}
          onBack={() => {
            setValidationError(null);
            if (stage === "proofs") {
              setStage("questions");
            } else {
              setStage("select");
            }
          }}
          onNext={() => {
            if (stage === "questions") {
              handleNextFromQuestions();
            } else {
              handleNextFromProofs();
            }
          }}
        />
      )}

      {/* Stage 4: Result */}
      {stage === "result" && activeRule && activeAssessment && (
        <ReadinessVerdictCard
          assessment={activeAssessment}
          targetTitle={activeTargetDisplayTitle}
          selectedState={selectedState}
          stateNote={resolvedStateNote}
          language={language}
          journeyHref={
            activeRule.category === "scheme"
              ? `/journey?scheme=${activeRule.id.replace("scheme:", "")}`
              : `/journey?doc=${activeRule.docSlug}`
          }
          schemeHref={
            activeRule.category === "scheme"
              ? `/schemes?scheme=${activeRule.id.replace("scheme:", "")}`
              : undefined
          }
          onEditAnswers={() => setStage("proofs")}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
