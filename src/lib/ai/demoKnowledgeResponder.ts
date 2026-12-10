import {
  getLocalizedOperationFields,
  getLocalizedUpdateOptionFields,
} from "@/data/documentUpdatesHi";
import { getLocalizedScheme } from "@/data/schemesHi";
import { SaathiAiProvider, SaathiGenerateParams } from "@/lib/ai/provider";
import { pickLocalized } from "@/lib/i18n";
import { Language } from "@/types/portal";

function formatCapabilityReply(language: Language): string {
  if (language === "te") {
    return [
      "నమస్కారం! నేను **Saathi AI** — Sarkaar Saathi యొక్క స్వతంత్ర పౌర సేవల మార్గదర్శిని.",
      "",
      "నేను మీకు క్రింది విషయాలలో సహాయం చేయగలను:",
      "• **18 ప్రభుత్వ పత్రాల గైడ్‌లు:** ఆధార్, పాన్ కార్డ్, ఓటర్ ID, పాస్‌పోర్ట్, డ్రైవింగ్ లైసెన్స్, జనన/మరణ/ఆదాయ/కుల/EWS/నివాస/వివాహ/భూమి పత్రాలు.",
      "• **అప్‌డేట్ నియమాలు:** ఫోటో, చిరునామా, మొబైల్, పుట్టిన తేదీ, పేరు సవరణ అనుమతులు, పరిమితులు & ఫీజులు.",
      "• **17 సంక్షేమ పథకాలు:** PM-KISAN, Ayushman Bharat, NSP స్కాలర్‌షిప్‌లు, PMAY, Annadata Sukhibhava, NTR Bharosa మొదలైనవి.",
      "",
      "దయచేసి ఎప్పుడూ మీ ఆధార్/పాన్ నంబర్లు లేదా OTPలు ఇక్కడ నమోదు చేయవద్దు.",
    ].join("\n");
  }
  if (language === "hi") {
    return [
      "नमस्ते! मैं **Saathi AI** हूँ — Sarkaar Saathi का स्वतंत्र नागरिक-सेवा मार्गदर्शन सहायक।",
      "",
      "मैं इन विषयों में आपकी सहायता कर सकता हूँ:",
      "• **18 दस्तावेज़ गाइड:** आधार, पैन कार्ड, वोटर ID, पासपोर्ट, ड्राइविंग लाइसेंस, जन्म/मृत्यु/आय/जाति/EWS/निवास/विवाह/भूमि रिकॉर्ड।",
      "• **अपडेट नियम:** फोटो, पता, मोबाइल नंबर, जन्मतिथि और नाम सुधार की अनुमति, सीमाएं व शुल्क।",
      "• **17 सरकारी योजनाएं:** PM-KISAN, Ayushman Bharat, NSP छात्रवृत्ति, PMAY, Annadata Sukhibhava, NTR Bharosa आदि।",
      "",
      "कृपया यहां कभी भी आधार/पैन नंबर, पासवर्ड या OTP दर्ज न करें। आवेदन सीधे आधिकारिक .gov.in पोर्टल पर ही करें।",
    ].join("\n");
  }
  return [
    "Namaste! I am **Saathi AI** — Sarkaar Saathi's independent citizen-services guidance assistant.",
    "",
    "I can help you with verified guidance on:",
    "• **18 Document Guides:** Aadhaar, PAN, Voter ID, Passport, Driving Licence, Birth/Death/Income/Caste/EWS/Residence/Marriage/Land Records.",
    "• **Update & Correction Rules:** Permission status, limits, required documents, official portals, and fees.",
    "• **17 Welfare Schemes:** Central & Andhra Pradesh schemes including PM-KISAN, NSP, Ayushman Bharat, PMAY, Annadata Sukhibhava, and NTR Bharosa.",
    "",
    "Reminder: Never share personal IDs, OTPs, or passwords here — Sarkaar Saathi provides guidance only and routes you to official .gov.in portals.",
  ].join("\n");
}

function formatUnsupportedReply(language: Language): string {
  if (language === "te") {
    return [
      "క్షమించండి — నేను ప్రస్తుతం Sarkaar Saathi యొక్క 18 ధృవీకరించబడిన భారత ప్రభుత్వ పత్రాల గైడ్‌లు మరియు అప్‌డేట్ నియమాలకు సంబంధించిన ప్రశ్నలకు మాత్రమే సమాధానం ఇవ్వగలను.",
      "",
      "మీరు ఆధార్, పాన్ కార్డ్, ఓటర్ ఐడి, డ్రైవింగ్ లైసెన్స్, పాస్‌పోర్ట్, జనన/మరణ పత్రాలు, ఆదాయ/కుల/EWS/నివాస/డొమిసైల్/వివాహ/వారసత్వ/UDID/స్టడీ/బోనఫైడ్ లేదా భూమి రికార్డుల గురించి అడగవచ్చు.",
      "",
      "ఇతర ప్రభుత్వ సేవలు లేదా పథకాల కోసం దయచేసి అధికారిక భారత ప్రభుత్వ సేవల పోర్టల్ (https://services.india.gov.in/) లేదా సంబంధిత శాఖను సంప్రదించండి.",
    ].join("\n");
  }

  if (language === "hi") {
    return [
      "मैं इस विशिष्ट प्रश्न पर सत्यापित जानकारी नहीं दे सकता क्योंकि यह Sarkaar Saathi के 18 सत्यापित दस्तावेज़ गाइड और सत्यापित केंद्रीय/आंध्र प्रदेश योजना डेटाबेस से बाहर है।",
      "",
      "आप मुझसे आधार कार्ड, पैन कार्ड, वोटर ID, ड्राइविंग लाइसेंस, पासपोर्ट, जन्म/मृत्यु/आय/जाति/EWS/निवास/डोमिसाइल/विवाह/कानूनी उत्तराधिकारी/दिव्यांग/भूमि रिकॉर्ड, या सरकारी योजनाओं (PM-KISAN, NSP, PMAY, Ayushman Bharat, Annadata Sukhibhava, NTR Bharosa, Thalliki Vandanam) के बारे में पूछ सकते हैं।",
      "",
      "अन्य सरकारी सेवाओं या योजनाओं के लिए कृपया सीधे National Government Services Portal (https://services.india.gov.in/) या myScheme (https://www.myscheme.gov.in/) पर सत्यापित करें।",
    ].join("\n");
  }

  return [
    "I cannot provide verified details on that specific query because it falls outside Sarkaar Saathi's 18 verified document guides and verified Central/Andhra Pradesh scheme database.",
    "",
    "You can ask me about Aadhaar Card, PAN Card, Voter ID, Driving Licence, Passport, Birth/Death/Income/Caste/EWS/Land Records, or government schemes (PM-KISAN, NSP, PMAY, Ayushman Bharat, Annadata Sukhibhava, NTR Bharosa, Thalliki Vandanam).",
    "",
    "For other government departments or welfare schemes, please verify directly on the National Government Services Portal (https://services.india.gov.in/) or myScheme (https://www.myscheme.gov.in/).",
  ].join("\n");
}

/**
 * Deterministic Demo Mode responder backed strictly by verified knowledge retrieval.
 * Clearly identifies itself as Demo Mode (no live LLM API calls) and distinguishes
 * verified government rules from prototype/state estimates requiring confirmation.
 */
export class DemoKnowledgeResponder implements SaathiAiProvider {
  readonly name = "Saathi Demo Mode (Verified Knowledge Base)";
  readonly mode = "demo-verified-kb" as const;

  async generateReply(params: SaathiGenerateParams): Promise<string> {
    const { knowledge, language } = params;
    const L = <T,>(en: T, te: T, hi?: T) => pickLocalized(language, en, te, hi);

    // Scheme Knowledge Response Mode
    if (knowledge.matchedSchemes && knowledge.matchedSchemes.length > 0) {
      const schemeLines: string[] = [];
      for (const scheme of knowledge.matchedSchemes) {
        const loc = getLocalizedScheme(scheme, language);
        const levelLabel =
          scheme.governmentLevel === "Central"
            ? L("Central", "కేంద్ర", "केंद्रीय")
            : L("State", "రాష్ట్ర", "राज्य");
        const checkedNote = scheme.lastVerified
          ? L(
              `Checked: ${scheme.lastVerified}`,
              `తనిఖీ తేదీ: ${scheme.lastVerified}`,
              `जांच तिथि: ${scheme.lastVerified}`
            )
          : L(
              "Verification date not independently confirmed — check official portal",
              "తాజా GO / ధృవీకరణ తేదీ నిర్ధారించబడలేదు",
              "सत्यापन तिथि स्वतंत्र रूप से पुष्ट नहीं — आधिकारिक पोर्टल जांचें"
            );

        schemeLines.push(
          `**${loc.name}** (${levelLabel}${loc.stateName ? ` · ${loc.stateName}` : ""})`,
          loc.description
        );

        if (knowledge.focus !== "documents") {
          schemeLines.push(
            "",
            L("**Key Benefits:**", "**ప్రయోజనాలు:**", "**मुख्य लाभ:**"),
            ...loc.benefits.map((b) => `• ${b}`),
            "",
            L("**Eligibility Criteria:**", "**అర్హత నిబంధనలు:**", "**पात्रता मानदंड:**"),
            ...loc.eligibilityCriteria.map((e) => `• ${e}`)
          );
        }

        schemeLines.push(
          "",
          L("**Required Documents:**", "**అవసరమైన పత్రాలు:**", "**आवश्यक दस्तावेज़:**"),
          ...loc.requiredDocuments.map((d) => `• ${d.localizedName}`)
        );

        if (knowledge.focus !== "documents" && knowledge.focus !== "eligibility") {
          schemeLines.push(
            "",
            L("**How to Apply:**", "**దరఖాస్తు విధానం:**", "**आवेदन कैसे करें:**"),
            ...loc.applicationProcedure.map((st, idx) => `${idx + 1}. ${st}`)
          );
        }

        schemeLines.push(
          "",
          `**${loc.actionPortalLabel}:** ${scheme.officialPortalName} (${scheme.officialApplicationUrl})`,
          ...(scheme.officialInformationUrl !== scheme.officialApplicationUrl
            ? [`**${loc.infoPortalLabel}:** ${scheme.officialInformationUrl}`]
            : []),
          `**${L("Verification", "ధృవీకరణ స్థితి", "सत्यापन स्थिति")}:** ${loc.verificationNote} (${checkedNote})`,
          ...(loc.outdatedWarning
            ? [`**${L("Notice", "గమనిక", "सूचना")}:** ${loc.outdatedWarning}`]
            : []),
          ""
        );
      }

      schemeLines.push(
        L(
          "Disclaimer: Sarkaar Saathi cannot guarantee eligibility or submit scheme applications. Final sanction is determined solely by the responsible government authority.",
          "గమనిక: Sarkaar Saathi అర్హతను హామీ ఇవ్వదు లేదా దరఖాస్తులను సమర్పించదు. తుది అర్హతను సంబంధిత ప్రభుత్వ శాఖ నిర్ణయిస్తుంది.",
          "अस्वीकरण: Sarkaar Saathi पात्रता की गारंटी नहीं दे सकता और न ही योजना आवेदन जमा कर सकता है। अंतिम स्वीकृति केवल संबंधित सरकारी प्राधिकरण द्वारा तय की जाती है।"
        )
      );
      return schemeLines.join("\n");
    }

    if (knowledge.capabilityHelp) {
      return formatCapabilityReply(language);
    }

    if (knowledge.clarificationNeeded) {
      return pickLocalized(
        language,
        [
          "Which **specific certificate** are you referring to?",
          "",
          "Rules, portals, and correction procedures differ significantly across certificate types:",
          "• **Birth Certificate** (CRS / Municipal Section 15 corrections)",
          "• **Income Certificate** or **EWS Certificate** (Revenue / MeeSeva / Tehsildar)",
          "• **Caste Certificate** (Integrated Community Certificate via Revenue Dept)",
          "• **Residence / Domicile Certificate**, **Marriage Certificate**, **Death Certificate**, or **UDID / Disability Certificate**",
          "",
          "Please reply with the exact certificate name (for example: *'Correct name in Birth Certificate'* or *'Documents for Caste Certificate'*).",
        ].join("\n"),
        [
          "మీరు ఏ **నిర్దిష్ట ధృవీకరణ పత్రం (Certificate)** గురించి అడుగుతున్నారో స్పష్టంగా పేర్కొనండి?",
          "",
          "వివిధ పత్రాలకు నిబంధనలు, పోర్టల్స్ వేరువేరుగా ఉంటాయి:",
          "• **జనన ధృవీకరణ పత్రం (Birth Certificate)**",
          "• **ఆదాయ (Income)** లేదా **EWS సర్టిఫికెట్**",
          "• **కుల ధృవీకరణ పత్రం (Caste)**, **నివాస (Residence)** లేదా **వివాహ (Marriage)** పత్రం",
          "",
          "దయచేసి ఉదాహరణకు *'జనన పత్రంలో పేరు సవరణ'* లేదా *'ఆదాయ పత్రం కోసం పత్రాలు'* అని అడగండి.",
        ].join("\n"),
        [
          "कृपया स्पष्ट करें कि आप किस **विशिष्ट प्रमाणपत्र (Certificate)** की बात कर रहे हैं?",
          "",
          "प्रत्येक प्रमाणपत्र के नियम, पोर्टल और सुधार प्रक्रिया अलग होती है:",
          "• **जन्म प्रमाणपत्र (Birth Certificate)** — CRS / नगर निकाय नियम",
          "• **आय प्रमाणपत्र (Income)** या **EWS प्रमाणपत्र** — तहसीलदार / मीसेवा",
          "• **जाति प्रमाणपत्र (Caste)**, **निवास (Residence)**, **विवाह**, **मृत्यु** या **दिव्यांग (UDID)** प्रमाणपत्र",
          "",
          "कृपया सटीक नाम लिखकर पूछें (जैसे: *'जन्म प्रमाणपत्र में नाम सुधार'* या *'जाति प्रमाणपत्र दस्तावेज़'*)।",
        ].join("\n")
      );
    }

    if (!knowledge.supported || !knowledge.document) {
      return formatUnsupportedReply(language);
    }

    const doc = knowledge.document;
    const te = doc.te;
    const hi = doc.hi;
    const docTitle = L(doc.name, doc.nameTe, doc.nameHi);
    const update = knowledge.updateOption;
    const op = knowledge.lifecycleOperation;
    const lines: string[] = [];

    // 1. Specific Document Update Option matched
    if (update) {
      const upd = getLocalizedUpdateOptionFields(doc.slug, update, language);
      const headerLabel = L(
        `Status: ${update.permitted} | Mode: ${update.mode}`,
        `అనుమతి స్థితి: ${update.permitted} | విధానం: ${update.mode}`,
        `अनुमति स्थिति: ${update.permitted} | माध्यम: ${update.mode}`
      );

      lines.push(`**${docTitle} — ${upd.title}**\n${headerLabel}`);
      lines.push("", upd.availabilityNote);

      if (
        knowledge.focus === "eligibility" ||
        knowledge.focus === "update" ||
        knowledge.focus === "lost-damaged"
      ) {
        lines.push(
          "",
          L("**Eligibility:**", "**అర్హత నిబంధనలు:**", "**पात्रता नियम:**"),
          ...upd.eligibility.map((item) => `• ${item}`)
        );
      }

      if (
        knowledge.focus === "documents" ||
        knowledge.focus === "update" ||
        knowledge.focus === "lost-damaged" ||
        knowledge.focus === "overview"
      ) {
        lines.push(
          "",
          L("**Required Documents:**", "**అవసరమైన పత్రాలు:**", "**आवश्यक दस्तावेज़:**"),
          ...upd.requiredDocuments.map((d) => `• ${d}`)
        );
      }

      if (knowledge.focus !== "fees-timeline" && knowledge.focus !== "limits") {
        lines.push(
          "",
          L("**Step-by-Step Procedure:**", "**దశలవారీ విధానం:**", "**चरण-दर-चरण प्रक्रिया:**"),
          ...upd.steps.map((s, idx) => `${idx + 1}. ${s}`)
        );
      }

      const feeBadge = update.feeVerified
        ? L("[Verified]", "[ధృవీకరించబడింది]", "[सत्यापित]")
        : L(
            "[Verify on State Portal]",
            "[పోర్టల్‌లో తనిఖీ అవసరం]",
            "[राज्य पोर्टल पर जांचें]"
          );

      lines.push(
        "",
        L(
          `**Fees & Timeline:** ${upd.fees} ${feeBadge} | Expected processing: ${upd.processingTime}`,
          `**రుసుము & సమయం:** ${upd.fees} ${feeBadge} | అంచనా సమయం: ${upd.processingTime}`,
          `**शुल्क व समय:** ${upd.fees} ${feeBadge} | अनुमानित समय: ${upd.processingTime}`
        ),
        L(
          `**Limits & Restrictions:** Max updates — ${upd.maxPermittedUpdates}. ${upd.lifetimeOrTimeRestrictions}`,
          `**పరిమితులు:** గరిష్ట మార్పులు — ${upd.maxPermittedUpdates}. నిబంధనలు — ${upd.lifetimeOrTimeRestrictions}`,
          `**सीमाएं व प्रतिबंध:** अधिकतम अपडेट — ${upd.maxPermittedUpdates}। नियम — ${upd.lifetimeOrTimeRestrictions}`
        )
      );

      if (knowledge.focus === "limits" || knowledge.focus === "update") {
        lines.push(
          L(
            `**Exceptions / Special Conditions:** ${upd.exceptionsAndSpecialConditions}`,
            `**ప్రత్యేక షరతులు:** ${upd.exceptionsAndSpecialConditions}`,
            `**अपवाद / विशेष शर्तें:** ${upd.exceptionsAndSpecialConditions}`
          )
        );
      }

      lines.push(
        "",
        `**${L("Official Portal", "అధికారిక పోర్టల్", "आधिकारिक पोर्टल")}:** ${update.officialPortalName} (${update.officialPortalUrl})`
      );
      return lines.join("\n");
    }

    // 2. Specific Lifecycle Operation matched
    if (op && (knowledge.focus === "status" || knowledge.focus === "download")) {
      const opLoc = getLocalizedOperationFields(doc.slug, op, language);
      lines.push(
        `**${docTitle} — ${opLoc.title}** (${op.mode})`,
        "",
        opLoc.summary,
        "",
        L(
          `• **Fee:** ${opLoc.feeNote}\n• **Expected Time:** ${opLoc.timelineNote}\n• **Official Portal:** ${op.portalName} (${op.portalUrl})`,
          `• **రుసుము:** ${opLoc.feeNote}\n• **సమయం:** ${opLoc.timelineNote}\n• **అధికారిక పోర్టల్:** ${op.portalName} (${op.portalUrl})`,
          `• **शुल्क:** ${opLoc.feeNote}\n• **अनुमानित समय:** ${opLoc.timelineNote}\n• **आधिकारिक पोर्टल:** ${op.portalName} (${op.portalUrl})`
        )
      );

      const steps = pickLocalized(
        language,
        doc.applicationProcedure,
        te?.applicationProcedure,
        hi?.applicationProcedure
      ).slice(0, 4);
      if (steps.length > 0) {
        lines.push(
          "",
          L("**Key Steps:**", "**సంబంధిత దశలు:**", "**मुख्य चरण:**"),
          ...steps.map((s, idx) => `${idx + 1}. **${s.stepTitle}:** ${s.description}`)
        );
      }
      return lines.join("\n");
    }

    // 3. Document-level Question
    const eligibility = L(
      doc.whoIsEligible,
      te?.whoIsEligible ?? doc.whoIsEligible,
      hi?.whoIsEligible
    );
    const reqDocs = L(
      doc.requiredDocuments,
      te?.requiredDocuments ?? doc.requiredDocuments,
      hi?.requiredDocuments
    );
    const steps = L(
      doc.applicationProcedure,
      te?.applicationProcedure ?? doc.applicationProcedure,
      hi?.applicationProcedure
    );
    const whereToApply = L(
      doc.whereToApply,
      te?.whereToApply ?? doc.whereToApply,
      hi?.whereToApply
    );
    const homeStatus = L(
      doc.canApplyFromHome.explanation,
      te?.canApplyFromHomeExplanation ?? doc.canApplyFromHome.explanation,
      hi?.canApplyFromHomeExplanation
    );
    const feeAmt = L(
      doc.applicationFees.amount,
      te?.applicationFees.amount ?? doc.applicationFees.amount,
      hi?.applicationFees.amount
    );
    const feeNote = L(
      doc.applicationFees.note,
      te?.applicationFees.note ?? doc.applicationFees.note,
      hi?.applicationFees.note
    );
    const procTime = L(
      doc.processingTime.duration,
      te?.processingTime.duration ?? doc.processingTime.duration,
      hi?.processingTime.duration
    );

    lines.push(
      `**${docTitle}** (${doc.mode})`,
      "",
      L(doc.whatIsIt, te?.whatIsIt ?? doc.whatIsIt, hi?.whatIsIt)
    );

    if (knowledge.focus === "eligibility") {
      lines.push(
        "",
        L("**Eligibility Requirements:**", "**అర్హత నిబంధనలు:**", "**पात्रता आवश्यकताएं:**"),
        ...eligibility.map((e) => `• ${e}`)
      );
    }

    if (
      knowledge.focus === "documents" ||
      knowledge.focus === "overview" ||
      knowledge.focus === "steps"
    ) {
      lines.push(
        "",
        L("**Required Documents:**", "**అవసరమైన పత్రాలు:**", "**आवश्यक दस्तावेज़:**"),
        ...reqDocs.map((d) => (d.note ? `• ${d.name} (${d.note})` : `• ${d.name}`))
      );
    }

    if (knowledge.focus === "steps" || knowledge.focus === "overview") {
      lines.push(
        "",
        L(
          "**Online / Offline Procedure:**",
          "**దరఖాస్తు విధానం:**",
          "**ऑनलाइन / ऑफलाइन प्रक्रिया:**"
        ),
        homeStatus,
        ...whereToApply.slice(0, 2).map((w) => `• ${w}`),
        "",
        L("**Step-by-Step Process:**", "**దశలవారీ ప్రక్రియ:**", "**चरण-दर-चरण प्रक्रिया:**"),
        ...steps.map((s, idx) => `${idx + 1}. **${s.stepTitle}:** ${s.description}`)
      );
    }

    const estimateTag =
      doc.applicationFees.isDemo || doc.processingTime.isDemo
        ? L(
            " [Prototype Estimate — Confirm on Official Portal]",
            " [నమూనా అంచనా — అధికారిక పోర్టల్‌లో నిర్ధారించండి]",
            " [सांकेतिक अनुमान — आधिकारिक पोर्टल पर पुष्टि करें]"
          )
        : "";

    lines.push(
      "",
      L(
        `**Fees & Timeline${estimateTag}:** ${feeAmt} (${feeNote}) | Processing time: ${procTime}`,
        `**రుసుము & సమయం${estimateTag}:** ${feeAmt} (${feeNote}) | ప్రాసెసింగ్ సమయం: ${procTime}`,
        `**शुल्क व समय${estimateTag}:** ${feeAmt} (${feeNote}) | प्रोसेसिंग समय: ${procTime}`
      ),
      "",
      `**${L("Official Portal", "అధికారిక పోర్టల్", "आधिकारिक पोर्टल")}:** ${doc.officialPortalName} (${doc.officialUrl})`
    );

    return lines.join("\n");
  }
}
