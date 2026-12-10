import { getChecklistTemplateBySlug } from "@/data/checklists";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { getLifecycleOperationHi, getUpdateOptionHi } from "@/data/documentUpdatesHi";
import { SCHEMES_HI } from "@/data/schemesHi";
import { RetrievedKnowledgeContext } from "@/lib/saathiKnowledge";
import {
  CitizenJourney,
  CitizenJourneyLink,
  CitizenJourneyStep,
  SaathiSourceCitation,
  SaathiVerificationStatus,
} from "@/types/saathiAi";
import { GovernmentScheme } from "@/types/schemes";

function deriveSchemeAvailabilityMode(
  scheme: GovernmentScheme
): CitizenJourney["availabilityMode"] {
  if (scheme.actionPortalRole === "branch-registration") {
    return "Offline";
  }
  if (
    scheme.actionPortalRole === "beneficiary-status" ||
    scheme.eligibilityRules.seccOrListBasedSelection ||
    scheme.slug === "pm-vishwakarma" ||
    scheme.slug === "pmay-urban-2"
  ) {
    return "Partially Online";
  }
  return "Online";
}

function mapSchemeVerificationStatus(
  scheme: GovernmentScheme
): SaathiVerificationStatus {
  if (scheme.verificationStatus === "verified" && scheme.lastVerified !== null) {
    return "verified";
  }
  return "requires-confirmation";
}

function buildSchemeCitizenJourney(
  knowledge: RetrievedKnowledgeContext,
  objective: string
): CitizenJourney {
  const matched = knowledge.matchedSchemes!;
  const scheme = matched[0];
  const hi = SCHEMES_HI[scheme.slug];
  const schemeNameHi = hi?.name ?? scheme.name;
  const deptHi = hi?.department ?? scheme.department;
  const stateNameHi = hi?.stateName ?? scheme.stateName;
  const actionLabelHi = hi?.actionPortalLabel ?? scheme.actionPortalLabel;
  const infoLabelHi = hi?.infoPortalLabel ?? scheme.infoPortalLabel;
  const benefitList = scheme.benefits.length > 0 ? scheme.benefits : ["Benefit details listed on official portal"];
  const benefitListTe = scheme.benefitsTe.length > 0 ? scheme.benefitsTe : benefitList;
  const benefitListHi = hi?.benefits && hi.benefits.length > 0 ? hi.benefits : benefitList;

  const availabilityMode = deriveSchemeAvailabilityMode(scheme);
  const verificationStatus = mapSchemeVerificationStatus(scheme);
  const requiresConfirmation =
    scheme.verificationStatus !== "verified" ||
    scheme.lastVerified === null ||
    Boolean(scheme.eligibilityRules.seccOrListBasedSelection) ||
    Boolean(scheme.eligibilityRules.aggregateSubSchemes) ||
    Boolean(scheme.eligibilityRules.taxpayerExclusionApplies);

  const primarySource: SaathiSourceCitation = {
    title: `${scheme.officialPortalName} (${scheme.actionPortalLabel})`,
    department: scheme.department,
    url: scheme.officialApplicationUrl,
    lastVerified: scheme.lastVerified,
    verifiedStatus: scheme.verificationStatus,
  };

  const infoSource: SaathiSourceCitation =
    scheme.officialInformationUrl !== scheme.officialApplicationUrl
      ? {
          title: `${scheme.infoPortalLabel} (${scheme.officialPortalName})`,
          department: scheme.department,
          url: scheme.officialInformationUrl,
          lastVerified: scheme.lastVerified,
          verifiedStatus: scheme.verificationStatus,
        }
      : primarySource;

  const checklistDocSlugs = scheme.requiredDocuments
    .map((req) => req.docSlug)
    .filter((slug): slug is string => Boolean(slug && getChecklistTemplateBySlug(slug)));
  const uniqueChecklistSlugs = Array.from(new Set(checklistDocSlugs)).slice(0, 2);
  const primaryChecklistSlug = uniqueChecklistSlugs[0];
  const secondaryChecklistLinks: CitizenJourneyLink[] = uniqueChecklistSlugs
    .slice(1)
    .map((slug) => {
      const docSummary = getDocumentSummaryBySlug(slug);
      return {
        label: `Open Second Checklist: ${docSummary?.name ?? slug}`,
        labelTe: `రెండవ చెక్‌లిస్ట్: ${docSummary?.nameTe ?? slug}`,
        labelHi: `दूसरी चेकलिस्ट: ${docSummary?.nameHi ?? docSummary?.name ?? slug}`,
        href: `/checklist?doc=${slug}`,
      };
    });

  const docSlugForRoute = primaryChecklistSlug ?? scheme.slug;
  const schemeDetailsHref = `/schemes?scheme=${scheme.slug}`;
  const checklistHref = primaryChecklistSlug
    ? `/checklist?doc=${primaryChecklistSlug}`
    : "/documents";

  const levelEn =
    scheme.governmentLevel === "Central"
      ? "Central Government Scheme"
      : `${scheme.stateName ?? "State"} Government Scheme`;
  const levelTe =
    scheme.governmentLevel === "Central"
      ? "కేంద్ర ప్రభుత్వ పథకం"
      : `${scheme.stateNameTe ?? scheme.stateName ?? "రాష్ట్ర"} ప్రభుత్వ పథకం`;
  const levelHi =
    scheme.governmentLevel === "Central"
      ? "केंद्रीय सरकारी योजना"
      : `${stateNameHi ?? "राज्य"} सरकारी योजना`;

  const actionLabel = `${scheme.actionPortalLabel} (${levelEn})`;
  const actionLabelTe = `${scheme.actionPortalLabelTe} (${levelTe})`;
  const actionLabelHiText = `${actionLabelHi} (${levelHi})`;

  const otherMatched = matched.slice(1).map((s) => s.name);
  const otherMatchedTe = matched.slice(1).map((s) => s.nameTe);
  const otherMatchedHi = matched
    .slice(1)
    .map((s) => SCHEMES_HI[s.slug]?.name ?? s.name);

  const statusDisclosureEn =
    scheme.verificationStatus === "outdated"
      ? scheme.outdatedWarning ??
        "Outdated alert: Official scheme circulars may have changed — confirm latest rules before applying."
      : scheme.verificationStatus === "unavailable"
        ? "Official details currently unavailable or under revision — verify directly with the issuing department."
        : scheme.lastVerified === null
          ? "Verification date unavailable: Latest Government Order date has not been independently confirmed."
          : `Verified status: ${scheme.verificationNote} (Last checked: ${scheme.lastVerified})`;

  const statusDisclosureTe =
    scheme.verificationStatus === "outdated"
      ? scheme.outdatedWarningTe ??
        "గమనిక: ఈ పథకం నియమాలు మారి ఉండవచ్చు — దరఖాస్తుకు ముందు తాజా ప్రభుత్వ ఉత్తర్వులను తనిఖీ చేయండి."
      : scheme.verificationStatus === "unavailable"
        ? "ప్రస్తుతం అధికారిక వివరాలు అందుబాటులో లేవు లేదా నవీకరణలో ఉన్నాయి — సంబంధిత శాఖ పోర్టల్‌లో తనిఖీ చేయండి."
        : scheme.lastVerified === null
          ? "ధృవీకరణ తేదీ నిర్ధారించబడలేదు — తాజా ప్రభుత్వ ఉత్తర్వులను పోర్టల్‌లో నేరుగా తనిఖీ చేయండి."
          : `${scheme.verificationNoteTe} (చివరి తనిఖీ: ${scheme.lastVerified})`;

  const statusDisclosureHi =
    scheme.verificationStatus === "outdated"
      ? hi?.outdatedWarning ??
        "चेतावनी: इस योजना के परिपत्र पुराने हो सकते हैं — आवेदन से पहले नवीनतम सरकारी आदेश जांचें।"
      : scheme.verificationStatus === "unavailable"
        ? "आधिकारिक विवरण वर्तमान में अनुपलब्ध हैं या संशोधित हो रहे हैं — संबंधित विभाग पोर्टल पर सत्यापित करें।"
        : scheme.lastVerified === null
          ? "सत्यापन तिथि उपलब्ध नहीं: नवीनतम सरकारी आदेश तिथि की स्वतंत्र पुष्टि नहीं हुई है — आधिकारिक पोर्टल पर सीधे जांचें।"
          : `${hi?.verificationNote ?? scheme.verificationNote} (अंतिम जांच: ${scheme.lastVerified})`;

  const step1Details = [
    `Scheme Scope: ${scheme.name} — ${levelEn} (${scheme.department})`,
    `Key Benefit: ${benefitList[0]}`,
    statusDisclosureEn,
    ...(otherMatched.length > 0
      ? [`Other relevant schemes for your query: ${otherMatched.join(", ")} (compare in Scheme Finder)`]
      : []),
  ];
  const step1DetailsTe = [
    `పథకం పరిధి: ${scheme.nameTe} — ${levelTe} (${scheme.departmentTe})`,
    `ప్రధాన ప్రయోజనం: ${benefitListTe[0]}`,
    statusDisclosureTe,
    ...(otherMatchedTe.length > 0
      ? [`మీ ప్రశ్నకు సరిపోలే ఇతర పథకాలు: ${otherMatchedTe.join(", ")} (Scheme Finder లో చూడండి)`]
      : []),
  ];
  const step1DetailsHi = [
    `योजना दायरा: ${schemeNameHi} — ${levelHi} (${deptHi})`,
    `मुख्य लाभ: ${benefitListHi[0]}`,
    statusDisclosureHi,
    ...(otherMatchedHi.length > 0
      ? [`आपके प्रश्न से जुड़ी अन्य संबंधित योजनाएं: ${otherMatchedHi.join(", ")} (Scheme Finder में तुलना करें)`]
      : []),
  ];

  const eligList =
    scheme.eligibilityCriteria.length > 0
      ? [...scheme.eligibilityCriteria]
      : ["Check official scheme guidelines on the department portal."];
  const eligListTe =
    scheme.eligibilityCriteriaTe.length > 0
      ? [...scheme.eligibilityCriteriaTe]
      : eligList;
  const eligListHi =
    hi?.eligibilityCriteria && hi.eligibilityCriteria.length > 0
      ? [...hi.eligibilityCriteria]
      : eligList;

  if (scheme.eligibilityRules.seccOrListBasedSelection) {
    eligList.push(
      "Important: Eligibility relies on official SECC-2011, Awaas+, Gram Sabha, or PM-JAY beneficiary lists rather than open registration."
    );
    eligListTe.push(
      "ముఖ్యమైనది: SECC-2011 / Awaas+ / గ్రామసభ / PM-JAY అధికారిక జాబితాల ద్వారా మాత్రమే అర్హత నిర్ధారించబడుతుంది."
    );
    eligListHi.push(
      "महत्वपूर्ण: पात्रता खुले पंजीकरण के बजाय आधिकारिक SECC-2011, Awaas+, ग्राम सभा या PM-JAY लाभार्थी सूचियों से तय होती है।"
    );
  }
  if (scheme.eligibilityRules.aggregateSubSchemes) {
    eligList.push(
      "Important: NSP hosts multiple separate scholarship sub-schemes, each with distinct income ceilings, marks cutoffs, and deadlines."
    );
    eligListTe.push(
      "ముఖ్యమైనది: NSP లో వేర్వేరు ఆదాయ పరిమితులు, మార్కులు మరియు గడువులతో పలు స్కాలర్‌షిప్‌లు ఉంటాయి — మీ పథకం నిబంధనలు విడిగా తనిఖీ చేయండి."
    );
    eligListHi.push(
      "महत्वपूर्ण: NSP में अलग-अलग आय सीमा, अंक कटऑफ और अंतिम तिथियों वाली कई छात्रवृत्ति उप-योजनाएं हैं — अपनी विशिष्ट योजना की अधिसूचना जांचें।"
    );
  }
  if (scheme.eligibilityRules.taxpayerExclusionApplies) {
    eligList.push(
      "Exclusion check: Confirm applicant/family landholders are not subject to Income Tax payer or statutory institutional exclusions."
    );
    eligListTe.push(
      "మినహాయింపు పరిశీలన: దరఖాస్తుదారు/కుటుంబం ఆదాయపు పన్ను చెల్లింపుదారుల మినహాయింపులో లేరని నిర్ధారించుకోండి."
    );
    eligListHi.push(
      "बहिष्करण जांच: पुष्टि करें कि आवेदक/परिवार आयकरदाता या अन्य वैधानिक अपात्रता श्रेणियों में नहीं आते हैं।"
    );
  }

  const reqDocsList = scheme.requiredDocuments.map((d) =>
    d.docSlug && getChecklistTemplateBySlug(d.docSlug)
      ? `${d.name} (Readiness checklist available)`
      : d.name
  );
  const reqDocsListTe = scheme.requiredDocuments.map((d) =>
    d.docSlug && getChecklistTemplateBySlug(d.docSlug)
      ? `${d.nameTe} (చెక్‌లిస్ట్ అందుబాటులో ఉంది)`
      : d.nameTe
  );
  const reqDocsListHi = scheme.requiredDocuments.map((d, idx) => {
    const label = hi?.requiredDocuments[idx] ?? d.name;
    return d.docSlug && getChecklistTemplateBySlug(d.docSlug)
      ? `${label} (चेकलिस्ट उपलब्ध)`
      : label;
  });

  const channelDescriptionEn = (() => {
    switch (scheme.actionPortalRole) {
      case "online-application":
        return "Supports direct online citizen/institutional submission on the official scheme portal (or via CSC/MeeSeva).";
      case "branch-registration":
        return "Account opening takes place in person at an authorised bank branch or India Post Office — information portals do not accept online submissions.";
      case "beneficiary-status":
        return "Linked portal primarily serves beneficiary/payment status checking and e-KYC; enrolments follow state/departmental field drives (such as Grama/Ward Sachivalayam).";
      case "eligibility-and-application":
        return "First confirm inclusion in official beneficiary eligibility lists/databases on the portal before submitting or seeking benefits.";
    }
  })();
  const channelDescriptionTe = (() => {
    switch (scheme.actionPortalRole) {
      case "online-application":
        return "అధికారిక పథకం పోర్టల్ (లేదా CSC/MeeSeva) ద్వారా నేరుగా ఆన్‌లైన్ దరఖాస్తు చేసుకోవచ్చు.";
      case "branch-registration":
        return "అధీకృత పోస్టాఫీసు లేదా బ్యాంకు శాఖలో వ్యక్తిగతంగా ఖాతా తెరవాలి — సమాచార పోర్టల్‌లో ఆన్‌లైన్ దరఖాస్తు ఉండదు.";
      case "beneficiary-status":
        return "ఈ పోర్టల్ ప్రధానంగా లబ్ధిదారుల స్థితి/చెల్లింపు తనిఖీ కోసం; కొత్త నమోదు గ్రామ/వార్డు సచివాలయం లేదా శాఖా డ్రైవ్‌ల ద్వారా జరుగుతుంది.";
      case "eligibility-and-application":
        return "దరఖాస్తు లేదా ప్రయోజనం కోసం వెళ్ళే ముందు అధికారిక జాబితాలో మీ పేరు ఉందో లేదో తనిఖీ చేయండి.";
    }
  })();
  const channelDescriptionHi = (() => {
    switch (scheme.actionPortalRole) {
      case "online-application":
        return "अधिकृत योजना पोर्टल (या CSC/मीसेवा केंद्र) पर सीधे ऑनलाइन आवेदन समर्थित है।";
      case "branch-registration":
        return "पंजीकरण/खाता खोलना अधिकृत बैंक शाखा या डाकघर में व्यक्तिगत रूप से होता है — सूचना पोर्टल पर ऑनलाइन आवेदन नहीं होता।";
      case "beneficiary-status":
        return "यह पोर्टल मुख्य रूप से लाभार्थी स्थिति/भुगतान जांच के लिए है; पंजीकरण राज्य/विभागीय अभियान या ग्राम/वार्ड सचिवालय से होता है।";
      case "eligibility-and-application":
        return "आवेदन या लाभ लेने से पहले पोर्टल पर आधिकारिक पात्रता सूची में नाम की पुष्टि करें।";
    }
  })();

  const procedureSteps =
    scheme.applicationProcedure.length > 0
      ? scheme.applicationProcedure
      : ["Follow instructions on the official government portal."];
  const procedureStepsTe =
    scheme.applicationProcedureTe.length > 0
      ? scheme.applicationProcedureTe
      : procedureSteps;
  const procedureStepsHi =
    hi?.applicationProcedure && hi.applicationProcedure.length > 0
      ? hi.applicationProcedure
      : procedureSteps;

  const portalDetails = [
    `${scheme.actionPortalLabel}: ${scheme.officialPortalName} (${scheme.officialApplicationUrl})`,
    `${scheme.infoPortalLabel}: ${scheme.officialInformationUrl}`,
    `Issuing Authority: ${scheme.department}`,
  ];
  const portalDetailsTe = [
    `${scheme.actionPortalLabelTe}: ${scheme.officialPortalName} (${scheme.officialApplicationUrl})`,
    `${scheme.infoPortalLabelTe}: ${scheme.officialInformationUrl}`,
    `నిర్వహణ శాఖ: ${scheme.departmentTe}`,
  ];
  const portalDetailsHi = [
    `${actionLabelHi}: ${scheme.officialPortalName} (${scheme.officialApplicationUrl})`,
    `${infoLabelHi}: ${scheme.officialInformationUrl}`,
    `जारीकर्ता विभाग: ${deptHi}`,
  ];

  const extraLinks = scheme.additionalOfficialLinks ?? [];
  for (let i = 0; i < extraLinks.length; i++) {
    const extra = extraLinks[i];
    portalDetails.push(`${extra.label}: ${extra.url}`);
    portalDetailsTe.push(`${extra.labelTe}: ${extra.url}`);
    portalDetailsHi.push(
      `${hi?.additionalOfficialLinks?.[i] ?? extra.label}: ${extra.url}`
    );
  }

  const nextStepsEn = [
    `Record your registration / reference number safely upon submission or enrolment.`,
    `Track beneficiary verification, e-KYC, and disbursement updates strictly on ${scheme.officialApplicationUrl}.`,
    statusDisclosureEn,
    "Reminder: Sarkaar Saathi cannot guarantee scheme eligibility or sanction benefits; final approval rests solely with the responsible government authority.",
  ];
  const nextStepsTe = [
    `నమోదు లేదా దరఖాస్తు తర్వాత రసీదు / రిఫరెన్స్ నంబర్‌ను భద్రపరచండి.`,
    `లబ్ధిదారుల స్థితి, e-KYC మరియు చెల్లింపు వివరాలను కేవలం ${scheme.officialApplicationUrl} లోనే తనిఖీ చేయండి.`,
    statusDisclosureTe,
    "గమనిక: Sarkaar Saathi అర్హతను హామీ ఇవ్వదు లేదా మంజూరు చేయదు; తుది నిర్ణయం ప్రభుత్వ శాఖది మాత్రమే.",
  ];
  const nextStepsHi = [
    `आवेदन या नामांकन के बाद पंजीकरण / संदर्भ संख्या सुरक्षित रखें।`,
    `लाभार्थी स्थिति, e-KYC और भुगतान अपडेट केवल ${scheme.officialApplicationUrl} पर ट्रैक करें।`,
    statusDisclosureHi,
    "अस्वीकरण: Sarkaar Saathi पात्रता या लाभ की गारंटी नहीं देता; अंतिम निर्णय केवल संबंधित सरकारी विभाग द्वारा किया जाता है।",
  ];

  const feesSummary = `Direct portal fee is not charged by Sarkaar Saathi; verify any CSC/branch rules officially (Key Benefit: ${benefitList[0]})`;
  const feesSummaryTe = `Sarkaar Saathi ద్వారా రుసుము వసూలు ఉండదు; అధికారిక పోర్టల్/CSC నిబంధనలు చూడండి (ప్రయోజనం: ${benefitListTe[0]})`;
  const feesSummaryHi = `Sarkaar Saathi द्वारा कोई शुल्क नहीं लिया जाता; आधिकारिक पोर्टल/बैंक/CSC नियम जांचें (मुख्य लाभ: ${benefitListHi[0]})`;

  const processingSummary = `Determined by ${scheme.department} verification, e-KYC, and release schedule (no fixed SLA in public data)`;
  const processingSummaryTe = `${scheme.departmentTe} పరిశీలన, e-KYC మరియు విడుదల షెడ్యూల్ పై ఆధారపడుతుంది (స్థిర గడువు లేదు)`;
  const processingSummaryHi = `${deptHi} के सत्यापन, e-KYC और किस्त/स्वीकृति चक्र पर निर्भर (कोई निश्चित SLA दर्ज नहीं)`;

  const steps: CitizenJourneyStep[] = [
    {
      id: "step-1-requirement",
      stepNumber: 1,
      stageCategory: "requirement",
      title: "Review Scheme Scope & Verification Status",
      titleTe: "పథకం వివరాలు & ధృవీకరణ స్థితిని తెలుసుకోండి",
      titleHi: "योजना का दायरा और सत्यापन स्थिति समझें",
      explanation: `${scheme.description} Sarkaar Saathi provides independent guidance only and does not process applications.`,
      explanationTe: `${scheme.descriptionTe} Sarkaar Saathi స్వతంత్ర మార్గదర్శి మాత్రమే, దరఖాస్తులను సమర్పించదు.`,
      explanationHi: `${hi?.description ?? scheme.description} Sarkaar Saathi केवल स्वतंत्र मार्गदर्शन प्रदान करता है और आवेदन जमा नहीं करता।`,
      details: step1Details,
      detailsTe: step1DetailsTe,
      detailsHi: step1DetailsHi,
      officialSource: infoSource,
      internalGuideLink: {
        label: `Open ${scheme.name} in Scheme Finder`,
        labelTe: `${scheme.nameTe} వివరాలు చూడండి`,
        labelHi: `Scheme Finder में ${schemeNameHi} देखें`,
        href: schemeDetailsHref,
      },
      requiresConfirmation: verificationStatus !== "verified",
    },
    {
      id: "step-2-eligibility",
      stepNumber: 2,
      stageCategory: "eligibility",
      title: "Check Eligibility Criteria & Exclusions",
      titleTe: "అర్హత నిబంధనలు & మినహాయింపులను తనిఖీ చేయండి",
      titleHi: "पात्रता मानदंड और बहिष्करण नियम जांचें",
      explanation: `Carefully verify all qualifying norms, exclusions, and beneficiary category rules before applying.`,
      explanationTe: `దరఖాస్తు చేయడానికి ముందు అన్ని అర్హత షరతులు మరియు మినహాయింపు నియమాలను సరిచూసుకోండి.`,
      explanationHi: `आवेदन से पहले सभी पात्रता शर्तों, अपात्रता नियमों और लाभार्थी श्रेणी मानदंडों की सावधानीपूर्वक जांच करें।`,
      details: eligList,
      detailsTe: eligListTe,
      detailsHi: eligListHi,
      officialSource: infoSource,
      internalGuideLink: {
        label: "Check Eligibility Matcher",
        labelTe: "అర్హత మ్యాచర్‌లో తనిఖీ చేయండి",
        labelHi: "पात्रता मिलानकर्ता में जांचें",
        href: schemeDetailsHref,
      },
      requiresConfirmation,
    },
    {
      id: "step-3-documents",
      stepNumber: 3,
      stageCategory: "documents",
      title: "Prepare Required Documents & Linked Proofs",
      titleTe: "అవసరమైన పత్రాలు & ఆధారాలను సిద్ధం చేయండి",
      titleHi: "आवश्यक दस्तावेज़ और संबंधित प्रमाण तैयार करें",
      explanation: `Ensure required identity, residence, income, caste, or land records are updated and linked with Aadhaar/bank e-KYC where required.`,
      explanationTe: `అవసరమైన గుర్తింపు, నివాస, ఆదాయ, కుల లేదా భూమి రికార్డులు సరిగా ఉండి Aadhaar/బ్యాంక్ e-KYC పూర్తిగా ఉన్నాయో చూడండి.`,
      explanationHi: `सुनिश्चित करें कि आवश्यक पहचान, निवास, आय, जाति या भूमि रिकॉर्ड अद्यतन हैं और जहां आवश्यक हो वहां आधार/बैंक e-KYC से जुड़े हैं।`,
      details: reqDocsList,
      detailsTe: reqDocsListTe,
      detailsHi: reqDocsListHi,
      officialSource: primarySource,
      internalGuideLink: {
        label: primaryChecklistSlug
          ? `Open Checklist: ${getDocumentSummaryBySlug(primaryChecklistSlug)?.name ?? primaryChecklistSlug}`
          : "Browse Document Guides",
        labelTe: primaryChecklistSlug
          ? `చెక్‌లిస్ట్ తెరవండి: ${getDocumentSummaryBySlug(primaryChecklistSlug)?.nameTe ?? primaryChecklistSlug}`
          : "పత్రాల గైడ్‌లు చూడండి",
        labelHi: primaryChecklistSlug
          ? `चेकलिस्ट खोलें: ${getDocumentSummaryBySlug(primaryChecklistSlug)?.nameHi ?? primaryChecklistSlug}`
          : "दस्तावेज़ गाइड देखें",
        href: checklistHref,
      },
      secondaryGuideLinks:
        secondaryChecklistLinks.length > 0 ? secondaryChecklistLinks : undefined,
    },
    {
      id: "step-4-availability",
      stepNumber: 4,
      stageCategory: "availability",
      title: `Confirm Portal Role & Enrollment Channel (${availabilityMode})`,
      titleTe: `పోర్టల్ విధానం & నమోదు మార్గాన్ని నిర్ధారించండి (${availabilityMode})`,
      titleHi: `पोर्टल भूमिका और पंजीकरण माध्यम जांचें (${availabilityMode})`,
      explanation: channelDescriptionEn,
      explanationTe: channelDescriptionTe,
      explanationHi: channelDescriptionHi,
      details: [
        `Portal Purpose: ${scheme.actionPortalLabel}`,
        `Application / Action Channel: ${scheme.officialPortalName}`,
        `Official Guidelines Source: ${scheme.officialInformationUrl}`,
      ],
      detailsTe: [
        `పోర్టల్ పాత్ర: ${scheme.actionPortalLabelTe}`,
        `దరఖాస్తు / సేవా కేంద్రం: ${scheme.officialPortalName}`,
        `అధికారిక సమాచార లింక్: ${scheme.officialInformationUrl}`,
      ],
      detailsHi: [
        `पोर्टल उद्देश्य: ${actionLabelHi}`,
        `आवेदन / सेवा चैनल: ${scheme.officialPortalName}`,
        `आधिकारिक दिशानिर्देश स्रोत: ${scheme.officialInformationUrl}`,
      ],
      officialSource: primarySource,
      internalGuideLink: {
        label: "Verify Scheme Links & Status",
        labelTe: "పథకం పోర్టల్ లింక్‌లను చూడండి",
        labelHi: "योजना लिंक और स्थिति सत्यापित करें",
        href: schemeDetailsHref,
      },
    },
    {
      id: "step-5-procedure",
      stepNumber: 5,
      stageCategory: "procedure",
      title: "Follow Official Scheme Application / Verification Steps",
      titleTe: "అధికారిక పథకం దరఖాస్తు / పరిశీలన దశలను అనుసరించండి",
      titleHi: "आधिकारिक योजना आवेदन / सत्यापन चरणों का पालन करें",
      explanation: `Follow the official sequence carefully on ${scheme.officialPortalName} or through your authorized local office.`,
      explanationTe: `${scheme.officialPortalName} లేదా అధీకృత స్థానిక కేంద్రం ద్వారా క్రింది అధికారిక దశలను అనుసరించండి.`,
      explanationHi: `${scheme.officialPortalName} या अपने अधिकृत स्थानीय कार्यालय के माध्यम से नीचे दिए गए आधिकारिक चरणों का सावधानी से पालन करें।`,
      details: procedureSteps,
      detailsTe: procedureStepsTe,
      detailsHi: procedureStepsHi,
      officialSource: primarySource,
      internalGuideLink: {
        label: "Ask Saathi AI About This Scheme",
        labelTe: "ఈ పథకంపై Saathi AI ని అడగండి",
        labelHi: "इस योजना के बारे में साथी AI से पूछें",
        href: `/assistant?scheme=${scheme.slug}`,
      },
      requiresConfirmation,
    },
    {
      id: "step-6-portal-office",
      stepNumber: 6,
      stageCategory: "portal-office",
      title: "Use Verified Government Portals or Authorized Counters",
      titleTe: "ధృవీకరించబడిన ప్రభుత్వ పోర్టల్స్ లేదా కేంద్రాలను ఉపయోగించండి",
      titleHi: "सत्यापित सरकारी पोर्टल या अधिकृत केंद्रों का उपयोग करें",
      explanation: `Access official forms, beneficiary verification, or bank/CSC enrollment only through the authentic URLs below.`,
      explanationTe: `అధికారిక ఫారాలు, లబ్ధిదారుల పరిశీలన లేదా బ్యాంకు/CSC నమోదు కోసం క్రింది అసలు పోర్టల్స్ మాత్రమే వాడండి.`,
      explanationHi: `आधिकारिक फॉर्म, लाभार्थी सत्यापन या बैंक/CSC पंजीकरण के लिए केवल नीचे दिए गए प्रमाणित सरकारी URL का उपयोग करें।`,
      details: portalDetails,
      detailsTe: portalDetailsTe,
      detailsHi: portalDetailsHi,
      officialSource: primarySource,
      internalGuideLink: {
        label: "Find Nearby Seva Centres (Demo Locator)",
        labelTe: "సమీప సేవా కేంద్రాలు చూడండి",
        labelHi: "नजदीकी सेवा केंद्र देखें (डेमो)",
        href: "/offices",
      },
    },
    {
      id: "step-7-next-steps",
      stepNumber: 7,
      stageCategory: "next-steps",
      title: "Track Status & Verify Official Updates",
      titleTe: "దరఖాస్తు స్థితిని ట్రాక్ చేయండి & తాజా ఆదేశాలు చూడండి",
      titleHi: "स्थिति ट्रैक करें और आधिकारिक अपडेट जांचें",
      explanation: `Confirm approvals, DBT Aadhaar bank seeding, and circular changes directly through official government notices.`,
      explanationTe: `ఆమోదం, బ్యాంక్ DBT సీడింగ్ మరియు తాజా ఉత్తర్వులను ప్రభుత్వ అధికారిక పోర్టల్‌లో నేరుగా నిర్ధారించుకోండి.`,
      explanationHi: `स्वीकृति, बैंक DBT सीडिंग और परिपत्र परिवर्तनों की पुष्टि सीधे आधिकारिक सरकारी सूचनाओं से करें।`,
      details: nextStepsEn,
      detailsTe: nextStepsTe,
      detailsHi: nextStepsHi,
      officialSource: primarySource,
      internalGuideLink: {
        label: "Explore Document Update Rules",
        labelTe: "పత్రాల అప్‌డేట్ నియమాలు చూడండి",
        labelHi: "दस्तावेज़ अपडेट नियम देखें",
        href: "/updates",
      },
      requiresConfirmation,
    },
  ];

  const verificationNote =
    verificationStatus === "verified"
      ? `Scheme guidance matches official sources (checked ${scheme.lastVerified}). Final approval rests solely with ${scheme.department}.`
      : statusDisclosureEn;
  const verificationNoteTe =
    verificationStatus === "verified"
      ? `పథకం మార్గదర్శనం అధికారిక వివరాలకు అనుగుణంగా ఉంది (తనిఖీ: ${scheme.lastVerified}). తుది ఆమోదం ${scheme.departmentTe} పరిధిలో ఉంటుంది.`
      : statusDisclosureTe;
  const verificationNoteHi =
    verificationStatus === "verified"
      ? `योजना मार्गदर्शन आधिकारिक स्रोतों के अनुरूप है (जांच: ${scheme.lastVerified})। अंतिम स्वीकृति केवल ${deptHi} द्वारा तय होती है।`
      : statusDisclosureHi;

  return {
    journeyId: `scheme__${scheme.slug}`,
    objective,
    serviceTitle: scheme.name,
    serviceTitleTe: scheme.nameTe,
    serviceTitleHi: schemeNameHi,
    actionLabel,
    actionLabelTe,
    actionLabelHi: actionLabelHiText,
    docSlug: docSlugForRoute,
    schemeSlug: scheme.slug,
    docName: scheme.name,
    docNameTe: scheme.nameTe,
    docNameHi: schemeNameHi,
    availabilityMode,
    verificationStatus,
    verificationNote,
    verificationNoteTe,
    verificationNoteHi,
    feesSummary,
    feesSummaryTe,
    feesSummaryHi,
    processingSummary,
    processingSummaryTe,
    processingSummaryHi,
    steps,
    sources: knowledge.sources,
    officialPortalUrl: scheme.officialApplicationUrl,
    officialPortalName: scheme.officialPortalName,
  };
}

/**
 * Generates an interactive, multilingual 7-step Citizen Journey strictly from
 * verified document or welfare scheme knowledge retrieved by `retrieveVerifiedKnowledge`.
 * Never invents eligibility criteria, fees, processing durations, or portal URLs.
 */
export function buildCitizenJourney(
  knowledge: RetrievedKnowledgeContext,
  objective: string
): CitizenJourney | undefined {
  if (!knowledge.supported || knowledge.clarificationNeeded) {
    return undefined;
  }

  if (
    !knowledge.document &&
    knowledge.matchedSchemes &&
    knowledge.matchedSchemes.length > 0
  ) {
    return buildSchemeCitizenJourney(knowledge, objective);
  }

  if (!knowledge.document) {
    return undefined;
  }

  const doc = knowledge.document;
  const te = doc.te;
  const hi = doc.hi;
  const docNameHi = doc.nameHi ?? doc.name;
  const issuingAuthorityHi = doc.issuingAuthorityHi ?? doc.issuingAuthority;
  const update = knowledge.updateOption;
  const updateHi = update ? getUpdateOptionHi(doc.slug, update.id) : undefined;
  const lifecycle = knowledge.lifecycle;
  const op = knowledge.lifecycleOperation;
  const opHi = op ? getLifecycleOperationHi(doc.slug, op.id) : undefined;
  const primarySource: SaathiSourceCitation = knowledge.sources[0] ?? {
    title: doc.officialPortalName,
    department: doc.issuingAuthority,
    url: doc.officialUrl,
    lastVerified: lifecycle?.lastVerified ?? null,
    verifiedStatus: doc.officialUrlVerified
      ? "verified"
      : "requires-confirmation",
    docSlug: doc.slug,
  };

  const updateSource: SaathiSourceCitation =
    update && update.officialPortalUrl
      ? {
          title: update.officialPortalName,
          department: update.officialSourceName,
          url: update.officialPortalUrl,
          lastVerified: update.lastVerified,
          verifiedStatus:
            update.feeVerified && update.processingVerified
              ? "verified"
              : "requires-confirmation",
          docSlug: doc.slug,
        }
      : primarySource;

  const isGenericCertificateQuery =
    (/\bcertificate\b/i.test(objective) || /प्रमाणपत्र|सर्टिफिकेट/.test(objective)) &&
    !/\b(birth|caste|income|ews|death|residence|domicile|marriage|legal heir|disability|study|bonafide)\b/i.test(
      objective
    ) &&
    !/(जन्म|जाति|आय|ईडब्ल्यूएस|मृत्यु|निवास|डोमिसाइल|विवाह|उत्तराधिकारी|दिव्यांग|अध्ययन|बोनाफाइड)/.test(
      objective
    );

  const actionLabel = update
    ? update.title
    : op
      ? op.title
      : `Apply for ${doc.name}`;
  const actionLabelTe = update
    ? update.titleTe
    : op
      ? op.titleTe
      : `${doc.nameTe} కోసం దరఖాస్తు`;
  const actionLabelHi = update
    ? (updateHi?.title ?? update.title)
    : op
      ? (opHi?.title ?? op.title)
      : `${docNameHi} के लिए आवेदन`;

  const serviceTitle = `${doc.name} — ${actionLabel}`;
  const serviceTitleTe = `${doc.nameTe} — ${actionLabelTe}`;
  const serviceTitleHi = `${docNameHi} — ${actionLabelHi}`;
  const journeyId = `${doc.slug}__${update?.id ?? op?.id ?? "apply"}`;

  const availabilityMode = update?.mode ?? op?.mode ?? doc.mode;

  const feesSummary = update
    ? `${update.fees}${update.feeVerified ? "" : " (Confirmation recommended on official portal)"}`
    : `${doc.applicationFees.amount}${doc.applicationFees.isDemo ? " (Prototype estimate — verify on official portal)" : ""}`;
  const feesSummaryTe = update
    ? `${update.feesTe}${update.feeVerified ? "" : " (అధికారిక పోర్టల్‌లో తనిఖీ చేయండి)"}`
    : `${te?.applicationFees.amount ?? doc.applicationFees.amount}${doc.applicationFees.isDemo ? " (నమూనా అంచనా — అధికారిక పోర్టల్‌లో నిర్ధారించండి)" : ""}`;
  const feesSummaryHi = update
    ? `${updateHi?.fees ?? update.fees}${update.feeVerified ? "" : " (आधिकारिक पोर्टल पर पुष्टि अनुशंसित)"}`
    : `${hi?.applicationFees.amount ?? doc.applicationFees.amount}${doc.applicationFees.isDemo ? " (सांकेतिक अनुमान — आधिकारिक पोर्टल पर जांचें)" : ""}`;

  const processingSummary = update
    ? `${update.processingTime}${update.processingVerified ? "" : " (Confirmation recommended on official portal)"}`
    : `${doc.processingTime.duration}${doc.processingTime.isDemo ? " (Prototype estimate — verify SLA locally)" : ""}`;
  const processingSummaryTe = update
    ? `${update.processingTimeTe}${update.processingVerified ? "" : " (అధికారిక పోర్టల్‌లో తనిఖీ చేయండి)"}`
    : `${te?.processingTime.duration ?? doc.processingTime.duration}${doc.processingTime.isDemo ? " (నమూనా అంచనా — స్థానికంగా నిర్ధారించండి)" : ""}`;
  const processingSummaryHi = update
    ? `${updateHi?.processingTime ?? update.processingTime}${update.processingVerified ? "" : " (आधिकारिक पोर्टल पर पुष्टि अनुशंसित)"}`
    : `${hi?.processingTime.duration ?? doc.processingTime.duration}${doc.processingTime.isDemo ? " (सांकेतिक अनुमान — स्थानीय स्तर पर पुष्टि करें)" : ""}`;

  const docGuideLink = `/documents/${doc.slug}`;
  const updateExplorerLink = update
    ? `/documents/${doc.slug}?update=${update.id}#update-explorer`
    : lifecycle && lifecycle.updateOptions.length > 0
      ? `/documents/${doc.slug}#update-explorer`
      : docGuideLink;
  const checklistLink = knowledge.hasChecklist
    ? `/checklist?doc=${doc.slug}`
    : docGuideLink;

  // Step 1: Requirement Understanding
  const step1Details = [
    `Identified Document: ${doc.name} (${doc.issuingAuthority})`,
    `Identified Action: ${actionLabel}`,
    update
      ? `Permission Rule: ${update.permitted}`
      : `Application Channel: ${doc.mode}`,
  ];
  const step1DetailsTe = [
    `గుర్తించిన పత్రం: ${doc.nameTe} (${doc.issuingAuthorityTe})`,
    `గుర్తించిన సేవ: ${actionLabelTe}`,
    update
      ? `అనుమతి నిబంధన: ${update.permitted}`
      : `దరఖాస్తు విధానం: ${doc.mode}`,
  ];
  const step1DetailsHi = [
    `पहचाना गया दस्तावेज़: ${docNameHi} (${issuingAuthorityHi})`,
    `पहचानी गई सेवा: ${actionLabelHi}`,
    update
      ? `अनुमति नियम: ${update.permitted}`
      : `आवेदन माध्यम: ${doc.mode}`,
  ];
  if (isGenericCertificateQuery) {
    step1Details.push(
      "Note: You asked about correcting a name on a certificate in general. This journey starts with Birth Certificate (Section 15 RBD Act); if your request is for Caste, Income, Marriage, or PAN, use the Directory link to open that exact guide."
    );
    step1DetailsTe.push(
      "గమనిక: మీరు సాధారణంగా 'సర్టిఫికెట్‌లో పేరు సవరణ' గురించి అడిగారు. ఇది జనన ధృవీకరణ పత్రం సవరణ విధానాన్ని చూపిస్తుంది; కుల, ఆదాయ లేదా వివాహ పత్రాల కోసం డైరెక్టరీని ఉపయోగించండి."
    );
    step1DetailsHi.push(
      "नोट: आपने सामान्य रूप से 'प्रमाणपत्र पर नाम सुधार' के बारे में पूछा है। यह यात्रा जन्म प्रमाणपत्र (धारा 15 RBD अधिनियम) से शुरू होती है; यदि आपका अनुरोध जाति, आय, विवाह या पैन के लिए है, तो सही गाइड खोलने के लिए डायरेक्टरी का उपयोग करें।"
    );
  }

  // Step 2: Eligibility
  const eligList = update ? update.eligibility : doc.whoIsEligible;
  const eligListTe = update
    ? update.eligibilityTe
    : (te?.whoIsEligible ?? doc.whoIsEligible);
  const eligListHi = update
    ? (updateHi?.eligibility ?? update.eligibility)
    : (hi?.whoIsEligible ?? doc.whoIsEligible);

  // Step 3: Required Documents
  const reqDocsList = update
    ? update.requiredDocuments
    : doc.requiredDocuments.map((d) =>
        d.note ? `${d.name} (${d.note})` : d.name
      );
  const reqDocsListTe = update
    ? update.requiredDocumentsTe
    : (te?.requiredDocuments ?? doc.requiredDocuments).map((d) =>
        d.note ? `${d.name} (${d.note})` : d.name
      );
  const reqDocsListHi = update
    ? (updateHi?.requiredDocuments ?? update.requiredDocuments)
    : (hi?.requiredDocuments ?? doc.requiredDocuments).map((d) =>
        d.note ? `${d.name} (${d.note})` : d.name
      );

  // Step 4: Online / Offline Availability
  const availabilityExplanation = update
    ? `${update.mode}: ${update.availabilityNote}`
    : `${doc.canApplyFromHome.status}: ${doc.canApplyFromHome.explanation}`;
  const availabilityExplanationTe = update
    ? `${update.mode}: ${update.availabilityNoteTe}`
    : `${doc.canApplyFromHome.status}: ${te?.canApplyFromHomeExplanation ?? doc.canApplyFromHome.explanation}`;
  const availabilityExplanationHi = update
    ? `${update.mode}: ${updateHi?.availabilityNote ?? update.availabilityNote}`
    : `${doc.canApplyFromHome.status}: ${hi?.canApplyFromHomeExplanation ?? doc.canApplyFromHome.explanation}`;

  // Step 5: Procedure
  const procedureSteps = update
    ? update.steps
    : doc.applicationProcedure.map((s) => `${s.stepTitle}: ${s.description}`);
  const procedureStepsTe = update
    ? update.stepsTe
    : (te?.applicationProcedure ?? doc.applicationProcedure).map(
        (s) => `${s.stepTitle}: ${s.description}`
      );
  const procedureStepsHi = update
    ? (updateHi?.steps ?? update.steps)
    : (hi?.applicationProcedure ?? doc.applicationProcedure).map(
        (s) => `${s.stepTitle}: ${s.description}`
      );

  // Step 6: Official Portal or Relevant Office
  const officeDetails = [
    `Official Portal: ${updateSource.title} (${updateSource.url})`,
    ...doc.whereToApply.slice(0, 3),
    `Expected Fees: ${feesSummary}`,
  ];
  const officeDetailsTe = [
    `అధికారిక పోర్టల్: ${updateSource.title} (${updateSource.url})`,
    ...(te?.whereToApply ?? doc.whereToApply).slice(0, 3),
    `అంచనా రుసుము: ${feesSummaryTe}`,
  ];
  const officeDetailsHi = [
    `आधिकारिक पोर्टल: ${updateSource.title} (${updateSource.url})`,
    ...(hi?.whereToApply ?? doc.whereToApply).slice(0, 3),
    `अनुमानित शुल्क: ${feesSummaryHi}`,
  ];

  // Step 7: Expected Next Steps After Application
  const statusOp = lifecycle?.operations.find(
    (item) => item.id === "check-status" || item.id === "verify-authenticity"
  );
  const statusOpHi = statusOp ? getLifecycleOperationHi(doc.slug, statusOp.id) : undefined;
  const nextStepsEn = [
    `Save your acknowledgement / URN / Application Reference Number immediately after submission.`,
    statusOp
      ? `${statusOp.title}: ${statusOp.summary} (${statusOp.portalName})`
      : `Track progress online on ${primarySource.title} or at your submission counter.`,
    `Expected Processing Time: ${processingSummary}`,
    update
      ? `Update Limits & Conditions: ${update.maxPermittedUpdates}. ${update.lifetimeOrTimeRestrictions}`
      : "Download or collect the digitally signed document once approved and store a backup copy in DigiLocker where supported.",
  ];
  const nextStepsTe = [
    `దరఖాస్తు తర్వాత రసీదు / URN / రిఫరెన్స్ నంబర్‌ను భద్రపరచుకోండి.`,
    statusOp
      ? `${statusOp.titleTe}: ${statusOp.summaryTe} (${statusOp.portalName})`
      : `${primarySource.title} లేదా సేవా కేంద్రం ద్వారా స్థితిని ట్రాక్ చేయండి.`,
    `అంచనా ప్రాసెసింగ్ సమయం: ${processingSummaryTe}`,
    update
      ? `పరిమితులు & షరతులు: ${update.maxPermittedUpdatesTe}. ${update.lifetimeOrTimeRestrictionsTe}`
      : "ఆమోదం తర్వాత డిజిటల్ సంతకంతో ఉన్న పత్రాన్ని డౌన్‌లోడ్ చేసుకోండి లేదా DigiLocker లో సేవ్ చేసుకోండి.",
  ];
  const nextStepsHi = [
    `आवेदन जमा करने के तुरंत बाद पावती / URN / आवेदन संदर्भ संख्या सुरक्षित रखें।`,
    statusOp
      ? `${statusOpHi?.title ?? statusOp.title}: ${statusOpHi?.summary ?? statusOp.summary} (${statusOp.portalName})`
      : `${primarySource.title} या अपने आवेदन केंद्र पर प्रगति ऑनलाइन ट्रैक करें।`,
    `अनुमानित प्रोसेसिंग समय: ${processingSummaryHi}`,
    update
      ? `अपडेट सीमा एवं शर्तें: ${updateHi?.maxPermittedUpdates ?? update.maxPermittedUpdates}। ${updateHi?.lifetimeOrTimeRestrictions ?? update.lifetimeOrTimeRestrictions}`
      : "स्वीकृत होने पर डिजिटल हस्ताक्षरित दस्तावेज़ डाउनलोड या प्राप्त करें और जहां समर्थित हो वहां DigiLocker में सुरक्षित प्रति रखें।",
  ];

  const hasUnverifiedFeeOrTime = Boolean(
    (update && (!update.feeVerified || !update.processingVerified)) ||
      (!update && (doc.applicationFees.isDemo || doc.processingTime.isDemo))
  );

  const steps: CitizenJourneyStep[] = [
    {
      id: "step-1-requirement",
      stepNumber: 1,
      stageCategory: "requirement",
      title: "Understand Your Requirement & Service",
      titleTe: "మీ అవసరం & సంబంధిత సేవను అర్థం చేసుకోండి",
      titleHi: "अपनी आवश्यकता और संबंधित सेवा को समझें",
      explanation: `This personalized journey guides you through "${actionLabel}" for ${doc.name}. Sarkaar Saathi is an independent guide and does not submit applications on your behalf.`,
      explanationTe: `ఈ వ్యక్తిగత ప్రయాణం మీకు ${doc.nameTe} కు సంబంధించిన "${actionLabelTe}" ప్రక్రియలో మార్గదర్శనం చేస్తుంది. Sarkaar Saathi స్వతంత్ర మార్గదర్శి మాత్రమే.`,
      explanationHi: `यह व्यक्तिगत मार्गदर्शन यात्रा आपको ${docNameHi} के लिए "${actionLabelHi}" की प्रक्रिया में सहायता करती है। Sarkaar Saathi एक स्वतंत्र मार्गदर्शक मंच है और आपकी ओर से आवेदन जमा नहीं करता।`,
      details: step1Details,
      detailsTe: step1DetailsTe,
      detailsHi: step1DetailsHi,
      officialSource: updateSource,
      internalGuideLink: {
        label: `Read Full ${doc.name} Overview`,
        labelTe: `${doc.nameTe} పూర్తి వివరాలు చూడండి`,
        labelHi: `${docNameHi} का पूरा विवरण पढ़ें`,
        href: docGuideLink,
      },
    },
    {
      id: "step-2-eligibility",
      stepNumber: 2,
      stageCategory: "eligibility",
      title: "Confirm Eligibility Criteria",
      titleTe: "అర్హత నిబంధనలను నిర్ధారించుకోండి",
      titleHi: "पात्रता मानदंडों की पुष्टि करें",
      explanation: `Verify that you meet all official eligibility rules before preparing proofs or visiting a service centre.`,
      explanationTe: `పత్రాలు సిద్ధం చేసే ముందు లేదా కేంద్రానికి వెళ్ళే ముందు అన్ని అధికారిక అర్హత షరతులను సరిచూసుకోండి.`,
      explanationHi: `दस्तावेज़ तैयार करने या सेवा केंद्र जाने से पहले जांच लें कि आप सभी आधिकारिक पात्रता नियमों को पूरा करते हैं।`,
      details: eligList,
      detailsTe: eligListTe,
      detailsHi: eligListHi,
      officialSource: updateSource,
      internalGuideLink: {
        label: update
          ? `View ${update.shortTag} Rules`
          : `Check ${doc.name} Eligibility Guide`,
        labelTe: update ? "అప్‌డేట్ అర్హత నియమాలు" : `${doc.nameTe} అర్హత గైడ్`,
        labelHi: update ? "अपडेट पात्रता नियम देखें" : `${docNameHi} पात्रता गाइड जांचें`,
        href: updateExplorerLink,
      },
    },
    {
      id: "step-3-documents",
      stepNumber: 3,
      stageCategory: "documents",
      title: "Gather Required Supporting Documents",
      titleTe: "అవసరమైన ఆధార పత్రాలను సిద్ధం చేయండి",
      titleHi: "आवश्यक सहायक दस्तावेज़ एकत्र करें",
      explanation: `Keep valid originals ready for verification alongside clear self-attested copies/scans where required.`,
      explanationTe: `ధృవీకరణ కోసం అసలు పత్రాలు మరియు అవసరమైన చోట స్పష్టమైన స్కాన్‌లు/నకళ్ళను సిద్ధంగా ఉంచుకోండి.`,
      explanationHi: `सत्यापन के लिए वैध मूल दस्तावेज़ और जहां आवश्यक हो वहां स्पष्ट स्व-सत्यापित प्रतियां/स्कैन तैयार रखें।`,
      details: reqDocsList,
      detailsTe: reqDocsListTe,
      detailsHi: reqDocsListHi,
      officialSource: updateSource,
      internalGuideLink: {
        label: knowledge.hasChecklist
          ? `Open ${doc.name} Smart Checklist`
          : `View Required Proofs in Guide`,
        labelTe: knowledge.hasChecklist
          ? `${doc.nameTe} స్మార్ట్ చెక్‌లిస్ట్ తెరవండి`
          : "అవసరమైన పత్రాల జాబితా చూడండి",
        labelHi: knowledge.hasChecklist
          ? `${docNameHi} स्मार्ट चेकलिस्ट खोलें`
          : "गाइड में आवश्यक दस्तावेज़ देखें",
        href: checklistLink,
      },
    },
    {
      id: "step-4-availability",
      stepNumber: 4,
      stageCategory: "availability",
      title: `Check Online / Offline Availability (${availabilityMode})`,
      titleTe: `ఆన్‌లైన్ / ఆఫ్‌లైన్ లభ్యతను తనిఖీ చేయండి (${availabilityMode})`,
      titleHi: `ऑनलाइन / ऑफलाइन उपलब्धता जांचें (${availabilityMode})`,
      explanation: availabilityExplanation,
      explanationTe: availabilityExplanationTe,
      explanationHi: availabilityExplanationHi,
      details: update
        ? [
            `Service Channel: ${update.mode}`,
            `Waiting Period / Window: ${update.waitingPeriod}`,
            `Exceptions / Notes: ${update.exceptionsAndSpecialConditions}`,
          ]
        : [
            `Service Channel: ${doc.canApplyFromHome.status}`,
            doc.canApplyFromHome.explanation,
          ],
      detailsTe: update
        ? [
            `సేవా మాధ్యమం: ${update.mode}`,
            `వేచి ఉండే కాలం: ${update.waitingPeriodTe}`,
            `ప్రత్యేక షరతులు: ${update.exceptionsAndSpecialConditionsTe}`,
          ]
        : [
            `సేవా మాధ్యమం: ${doc.canApplyFromHome.status}`,
            te?.canApplyFromHomeExplanation ?? doc.canApplyFromHome.explanation,
          ],
      detailsHi: update
        ? [
            `सेवा माध्यम: ${update.mode}`,
            `प्रतीक्षा अवधि: ${updateHi?.waitingPeriod ?? update.waitingPeriod}`,
            `विशेष शर्तें / नोट: ${updateHi?.exceptionsAndSpecialConditions ?? update.exceptionsAndSpecialConditions}`,
          ]
        : [
            `सेवा माध्यम: ${doc.canApplyFromHome.status}`,
            hi?.canApplyFromHomeExplanation ?? doc.canApplyFromHome.explanation,
          ],
      officialSource: updateSource,
      internalGuideLink: {
        label: "Inspect Full Update & Mode Rules",
        labelTe: "అప్‌డేట్ & లభ్యత నియమాలు చూడండి",
        labelHi: "पूरे अपडेट और माध्यम नियम देखें",
        href: updateExplorerLink,
      },
    },
    {
      id: "step-5-procedure",
      stepNumber: 5,
      stageCategory: "procedure",
      title: "Follow Step-by-Step Submission Procedure",
      titleTe: "దశలవారీ దరఖాస్తు ప్రక్రియను అనుసరించండి",
      titleHi: "चरण-दर-चरण आवेदन प्रक्रिया का पालन करें",
      explanation: `Complete each action carefully on the authorized portal or Seva Kendra, paying only official prescribed charges.`,
      explanationTe: `అధికారిక పోర్టల్ లేదా సేవా కేంద్రంలో ప్రతి దశను జాగ్రత్తగా పూర్తి చేసి, అధికారిక రుసుము మాత్రమే చెల్లించండి.`,
      explanationHi: `अधिकृत पोर्टल या सेवा केंद्र पर प्रत्येक चरण को सावधानी से पूरा करें और केवल निर्धारित आधिकारिक शुल्क ही भुगतान करें।`,
      details: procedureSteps,
      detailsTe: procedureStepsTe,
      detailsHi: procedureStepsHi,
      officialSource: updateSource,
      internalGuideLink: {
        label: update ? "Open Step-by-Step Update Explorer" : `Read ${doc.name} Steps`,
        labelTe: update ? "అప్‌డేట్ దశల గైడ్ తెరవండి" : "దరఖాస్తు దశలు చూడండి",
        labelHi: update ? "चरण-दर-चरण अपडेट एक्सप्लोरर खोलें" : `${docNameHi} के चरण पढ़ें`,
        href: updateExplorerLink,
      },
      requiresConfirmation: hasUnverifiedFeeOrTime,
    },
    {
      id: "step-6-portal-office",
      stepNumber: 6,
      stageCategory: "portal-office",
      title: "Use Official Government Portal or Authorized Office",
      titleTe: "అధికారిక ప్రభుత్వ పోర్టల్ లేదా కార్యాలయాన్ని సంప్రదించండి",
      titleHi: "आधिकारिक सरकारी पोर्टल या अधिकृत कार्यालय का उपयोग करें",
      explanation: `Submit applications and pay statutory fees strictly through ${updateSource.title} or an authorized Citizen Service Centre.`,
      explanationTe: `దరఖాస్తులు మరియు రుసుములను కేవలం ${updateSource.title} లేదా అధీకృత పౌర సేవా కేంద్రం ద్వారానే సమర్పించండి.`,
      explanationHi: `आवेदन और सांविधिक शुल्क केवल ${updateSource.title} या अधिकृत नागरिक सेवा केंद्र के माध्यम से ही जमा करें।`,
      details: officeDetails,
      detailsTe: officeDetailsTe,
      detailsHi: officeDetailsHi,
      officialSource: updateSource,
      internalGuideLink: {
        label: "Find Nearby Seva Kendra / Offices",
        labelTe: "సమీప ప్రభుత్వ కార్యాలయాలను కనుగొనండి",
        labelHi: "नजदीकी सेवा केंद्र / सरकारी कार्यालय खोजें",
        href: "/offices",
      },
      requiresConfirmation: hasUnverifiedFeeOrTime,
    },
    {
      id: "step-7-next-steps",
      stepNumber: 7,
      stageCategory: "next-steps",
      title: "Track Status & Complete Post-Submission Steps",
      titleTe: "దరఖాస్తు స్థితిని ట్రాక్ చేయండి & తదుపరి దశలు",
      titleHi: "स्थिति ट्रैक करें और आवेदन के बाद के चरण पूरे करें",
      explanation: `Keep your reference receipt safely until the updated record or certificate is approved and verified.`,
      explanationTe: `మీ పత్రం ఆమోదించబడి ధృవీకరించబడే వరకు రసీదు/URN నంబర్‌ను జాగ్రత్తగా ఉంచుకోండి.`,
      explanationHi: `अद्यतन रिकॉर्ड या प्रमाणपत्र स्वीकृत और सत्यापित होने तक अपनी संदर्भ रसीद सुरक्षित रखें।`,
      details: nextStepsEn,
      detailsTe: nextStepsTe,
      detailsHi: nextStepsHi,
      officialSource: primarySource,
      internalGuideLink: {
        label: `View Full Lifecycle & FAQs for ${doc.name}`,
        labelTe: `${doc.nameTe} జీవితచక్రం & సందేహాలు`,
        labelHi: `${docNameHi} का पूरा जीवनचक्र और प्रश्न देखें`,
        href: `${docGuideLink}#lifecycle-overview`,
      },
      requiresConfirmation: hasUnverifiedFeeOrTime,
    },
  ];

  const verificationNote =
    knowledge.verificationStatus === "verified"
      ? "Steps and rules match verified official guidelines. Always re-confirm before paying."
      : "Procedure matches official rules; exact fees or processing SLAs require confirmation on your state/issuing portal.";
  const verificationNoteTe =
    knowledge.verificationStatus === "verified"
      ? "దశలు మరియు నియమాలు అధికారిక మార్గదర్శకాలతో సరిపోలుతున్నాయి. చెల్లింపుకు ముందు మరోసారి పోర్టల్‌లో తనిఖీ చేయండి."
      : "విధానం అధికారిక నియమాలపై ఆధారపడి ఉంది; ఖచ్చితమైన రుసుము లేదా సమయం మీ రాష్ట్ర/జారీ పోర్టల్‌లో తనిఖీ చేయండి.";
  const verificationNoteHi =
    knowledge.verificationStatus === "verified"
      ? "चरण और नियम सत्यापित आधिकारिक दिशानिर्देशों के अनुरूप हैं। भुगतान से पहले हमेशा पुनः पुष्टि करें।"
      : "प्रक्रिया आधिकारिक नियमों के अनुसार है; सटीक शुल्क या प्रोसेसिंग समय की पुष्टि अपने राज्य/जारीकर्ता पोर्टल पर करें।";

  return {
    journeyId,
    objective,
    serviceTitle,
    serviceTitleTe,
    serviceTitleHi,
    actionLabel,
    actionLabelTe,
    actionLabelHi,
    docSlug: doc.slug,
    docName: doc.name,
    docNameTe: doc.nameTe,
    docNameHi,
    updateId: update?.id,
    availabilityMode,
    verificationStatus: knowledge.verificationStatus,
    verificationNote,
    verificationNoteTe,
    verificationNoteHi,
    feesSummary,
    feesSummaryTe,
    feesSummaryHi,
    processingSummary,
    processingSummaryTe,
    processingSummaryHi,
    steps,
    sources: knowledge.sources,
    officialPortalUrl: updateSource.url,
    officialPortalName: updateSource.title,
  };
}
