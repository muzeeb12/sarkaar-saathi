import { DocumentSummary } from "@/types/portal";

export const DOCUMENT_SUMMARIES: DocumentSummary[] = [
  {
    slug: "income-certificate",
    name: "Income Certificate",
    nameTe: "ఆదాయ ధృవీకరణ పత్రం",
    nameHi: "आय प्रमाणपत्र (Income Certificate)",
    shortDescription:
      "Official proof of annual family income issued by state revenue authorities for scholarships and welfare schemes.",
    shortDescriptionTe:
      "స్కాలర్‌షిప్‌లు మరియు సంక్షేమ పథకాల కోసం రాష్ట్ర రెవెన్యూ అధికారులు జారీ చేసే వార్షిక కుటుంబ ఆదాయ ధృవీకరణ పత్రం.",
    shortDescriptionHi:
      "छात्रवृत्ति और कल्याणकारी योजनाओं के लिए राज्य राजस्व विभाग द्वारा जारी वार्षिक पारिवारिक आय का आधिकारिक प्रमाण।",
    category: "income-financial",
    categoryLabel: "Income & Financial",
    categoryLabelTe: "ఆదాయం & ఆర్థికం",
    categoryLabelHi: "आय और वित्तीय",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Mandal Revenue Officer (State Revenue Department)",
    issuingAuthorityTe: "తహసీల్దార్ / మండల రెవెన్యూ అధికారి (రాష్ట్ర రెవెన్యూ శాఖ)",
    issuingAuthorityHi: "तहसीलदार / मंडल राजस्व अधिकारी (राज्य राजस्व विभाग)",
  },
  {
    slug: "caste-certificate",
    name: "Caste Certificate",
    nameTe: "కుల ధృవీకరణ పత్రం",
    nameHi: "जाति प्रमाणपत्र (Caste Certificate)",
    shortDescription:
      "Community certificate verifying SC, ST, BC, or OBC status for educational reservations and welfare benefits.",
    shortDescriptionTe:
      "విద్య, ఉద్యోగ రిజర్వేషన్లు మరియు సంక్షేమ ప్రయోజనాల కోసం SC, ST, BC లేదా OBC స్థితిని ధృవీకరించే పత్రం.",
    shortDescriptionHi:
      "शैक्षणिक आरक्षण, नौकरी और कल्याणकारी लाभों के लिए SC, ST, BC या OBC वर्ग की पुष्टि करने वाला सामुदायिक प्रमाणपत्र।",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    categoryLabelTe: "కులం & రిజర్వేషన్",
    categoryLabelHi: "जाति और आरक्षण",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (RDO)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ డివిజనల్ అధికారి (RDO)",
    issuingAuthorityHi: "तहसीलदार / राजस्व संभागीय अधिकारी (RDO)",
  },
  {
    slug: "ews-certificate",
    name: "EWS Certificate",
    nameTe: "EWS ధృవీకరణ పత్రం",
    nameHi: "EWS प्रमाणपत्र (आर्थिक रूप से कमजोर वर्ग)",
    shortDescription:
      "Economically Weaker Section income & asset certificate for 10% reservation in education and central/state jobs.",
    shortDescriptionTe:
      "విద్య మరియు ఉద్యోగాలలో 10% రిజర్వేషన్ కోసం ఆర్థికంగా వెనుకబడిన వర్గాల (EWS) ధృవీకరణ పత్రం.",
    shortDescriptionHi:
      "शिक्षा और केंद्र/राज्य नौकरियों में 10% आरक्षण हेतु आर्थिक रूप से कमजोर वर्ग (EWS) का आय एवं संपत्ति प्रमाणपत्र।",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    categoryLabelTe: "కులం & రిజర్వేషన్",
    categoryLabelHi: "जाति और आरक्षण",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Officer (Not below the rank of Tahsildar)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ అధికారి (తహసీల్దార్ స్థాయికి తగ్గకుండా)",
    issuingAuthorityHi: "तहसीलदार / राजस्व अधिकारी (तहसीलदार से नीचे की रैंक नहीं)",
  },
  {
    slug: "birth-certificate",
    name: "Birth Certificate",
    nameTe: "జనన ధృవీకరణ పత్రం",
    nameHi: "जन्म प्रमाणपत्र (Birth Certificate)",
    shortDescription:
      "Vital civil registration record certifying date, time, and place of birth issued by municipal or panchayat registrars.",
    shortDescriptionTe:
      "పుట్టిన తేదీ, సమయం మరియు స్థలాన్ని ధృవీకరించే మున్సిపల్ లేదా పంచాయతీ జనన ధృవీకరణ పత్రం.",
    shortDescriptionHi:
      "नगर निकाय या ग्राम पंचायत रजिस्ट्रार द्वारा जारी जन्म तिथि, समय और स्थान का आधिकारिक नागरिक पंजीकरण अभिलेख।",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    categoryLabelHi: "जन्म और परिवार",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Registrar of Births & Deaths (Municipal Corporation / Gram Panchayat)",
    issuingAuthorityTe: "జనన & మరణాల రిజిస్ట్రార్ (మున్సిపల్ కార్పొరేషన్ / గ్రామ పంచాయతీ)",
    issuingAuthorityHi: "जन्म एवं मृत्यु रजिस्ट्रार (नगर निगम / ग्राम पंचायत)",
  },
  {
    slug: "aadhaar-card",
    name: "Aadhaar Card",
    nameTe: "ఆధార్ కార్డ్",
    nameHi: "आधार कार्ड (Aadhaar Card)",
    shortDescription:
      "12-digit unique biometric and demographic identity number issued by UIDAI for residents of India.",
    shortDescriptionTe:
      "భారత నివాసితుల కోసం UIDAI జారీ చేసే 12-అంకెల ప్రత్యేక బయోమెట్రిక్ మరియు డెమోగ్రాఫిక్ గుర్తింపు సంఖ్య.",
    shortDescriptionHi:
      "भारत के निवासियों के लिए UIDAI द्वारा जारी 12-अंकों की विशिष्ट बायोमेट्रिक और जनसांख्यिकीय पहचान संख्या।",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    categoryLabelHi: "पहचान और नागरिकता",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Unique Identification Authority of India (UIDAI)",
    issuingAuthorityTe: "భారత విశిష్ట గుర్తింపు ప్రాధికార సంస్థ (UIDAI)",
    issuingAuthorityHi: "भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)",
  },
  {
    slug: "pan-card",
    name: "PAN Card",
    nameTe: "పాన్ కార్డ్",
    nameHi: "पैन कार्ड (PAN Card)",
    shortDescription:
      "10-character alphanumeric Permanent Account Number issued by the Income Tax Department for financial & tax records.",
    shortDescriptionTe:
      "ఆర్థిక మరియు పన్ను లావాదేవీల కోసం ఆదాయపు పన్ను శాఖ జారీ చేసే 10-అక్షరాల శాశ్వత ఖాతా సంఖ్య.",
    shortDescriptionHi:
      "वित्तीय और कर रिकॉर्ड के लिए आयकर विभाग द्वारा जारी 10-अक्षर/अंक का स्थायी खाता संख्या (PAN) कार्ड।",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    categoryLabelHi: "पहचान और नागरिकता",
    mode: "Online",
    popular: true,
    issuingAuthority: "Income Tax Department (via Protean / UTIITSL)",
    issuingAuthorityTe: "ఆదాయపు పన్ను శాఖ (Protean / UTIITSL ద్వారా)",
    issuingAuthorityHi: "आयकर विभाग (Protean / UTIITSL के माध्यम से)",
  },
  {
    slug: "voter-id",
    name: "Voter ID (EPIC)",
    nameTe: "ఓటర్ ఐడి (EPIC)",
    nameHi: "मतदाता पहचान पत्र (Voter ID / EPIC)",
    shortDescription:
      "Electors Photo Identity Card issued by the Election Commission of India for citizens aged 18+.",
    shortDescriptionTe:
      "18 సంవత్సరాలు నిండిన పౌరులకు భారత ఎన్నికల సంఘం జారీ చేసే ఓటర్ ఫోటో గుర్తింపు కార్డు.",
    shortDescriptionHi:
      "18 वर्ष और उससे अधिक आयु के भारतीय नागरिकों के लिए भारत निर्वाचन आयोग (ECI) द्वारा जारी मतदाता फ़ोटो पहचान पत्र।",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    categoryLabelHi: "पहचान और नागरिकता",
    mode: "Online",
    issuingAuthority: "Election Commission of India (ECI)",
    issuingAuthorityTe: "భారత ఎన్నికల సంఘం (ECI)",
    issuingAuthorityHi: "भारत निर्वाचन आयोग (ECI)",
  },
  {
    slug: "death-certificate",
    name: "Death Certificate",
    nameTe: "మరణ ధృవీకరణ పత్రం",
    nameHi: "मृत्यु प्रमाणपत्र (Death Certificate)",
    shortDescription:
      "Official civil record certifying date, place, and cause of death for legal, pension, and property settlement.",
    shortDescriptionTe:
      "చట్టపరమైన, పెన్షన్ మరియు ఆస్తి వారసత్వ అవసరాల కోసం మరణాన్ని ధృవీకరించే అధికారిక పత్రం.",
    shortDescriptionHi:
      "कानूनी, पेंशन और संपत्ति निपटान के लिए मृत्यु की तिथि, स्थान और कारण को प्रमाणित करने वाला आधिकारिक अभिलेख।",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    categoryLabelHi: "जन्म और परिवार",
    mode: "Partially Online",
    issuingAuthority: "Registrar of Births & Deaths (Municipality / Gram Panchayat)",
    issuingAuthorityTe: "జనన & మరణాల రిజిస్ట్రార్ (మున్సిపాలిటీ / గ్రామ పంచాయతీ)",
    issuingAuthorityHi: "जन्म एवं मृत्यु रजिस्ट्रार (नगरपालिका / ग्राम पंचायत)",
  },
  {
    slug: "residence-certificate",
    name: "Residence Certificate",
    nameTe: "నివాస ధృవీకరణ పత్రం",
    nameHi: "निवास प्रमाणपत्र (Residence Certificate)",
    shortDescription:
      "Official proof confirming a citizen's current or local residential address within a mandal or district.",
    shortDescriptionTe:
      "ఒక మండలం లేదా జిల్లాలో పౌరుడి నివాస చిరునామాను ధృవీకరించే అధికారిక పత్రం.",
    shortDescriptionHi:
      "किसी मंडल या जिले में नागरिक के वर्तमान या स्थानीय आवासीय पते की पुष्टि करने वाला आधिकारिक प्रमाण।",
    category: "property-land",
    categoryLabel: "Property & Land",
    categoryLabelTe: "ఆస్తి & భూమి",
    categoryLabelHi: "संपत्ति और भूमि",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Mandal Revenue Officer",
    issuingAuthorityTe: "తహసీల్దార్ / మండల రెవెన్యూ అధికారి",
    issuingAuthorityHi: "तहसीलदार / मंडल राजस्व अधिकारी",
  },
  {
    slug: "domicile-certificate",
    name: "Domicile Certificate",
    nameTe: "డొమిసైల్ (స్థానికత) ధృవీకరణ పత్రం",
    nameHi: "मूल निवास प्रमाणपत्र (Domicile Certificate)",
    shortDescription:
      "Certifies permanent state residency for state-quota university admissions and state government jobs.",
    shortDescriptionTe:
      "రాష్ట్ర కోటా విద్యా ప్రవేశాలు మరియు ప్రభుత్వ ఉద్యోగాల కోసం శాశ్వత నివాస అర్హతను ధృవీకరించే పత్రం.",
    shortDescriptionHi:
      "राज्य-कोटा विश्वविद्यालय प्रवेश और राज्य सरकारी नौकरियों के लिए स्थायी राज्य निवास की पुष्टि करने वाला प्रमाणपत्र।",
    category: "employment",
    categoryLabel: "Employment",
    categoryLabelTe: "ఉపాధి",
    categoryLabelHi: "रोज़गार",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Sub-Divisional Magistrate",
    issuingAuthorityTe: "తహసీల్దార్ / సబ్-డివిజనల్ మేజిస్ట్రేట్",
    issuingAuthorityHi: "तहसीलदार / उप-विभागीय मजिस्ट्रेट (SDM)",
  },
  {
    slug: "marriage-certificate",
    name: "Marriage Certificate",
    nameTe: "వివాహ ధృవీకరణ పత్రం",
    nameHi: "विवाह प्रमाणपत्र (Marriage Certificate)",
    shortDescription:
      "Legal proof of marriage registration required for passports, joint bank accounts, spouse visas, and legal claims.",
    shortDescriptionTe:
      "పాస్‌పోర్ట్, జాయింట్ బ్యాంక్ ఖాతాలు మరియు వీసా అవసరాల కోసం వివాహాన్ని చట్టబద్ధంగా ధృవీకరించే పత్రం.",
    shortDescriptionHi:
      "पासपोर्ट, संयुक्त बैंक खाते, जीवनसाथी वीज़ा और कानूनी दावों के लिए विवाह पंजीकरण का वैध प्रमाण।",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    categoryLabelHi: "जन्म और परिवार",
    mode: "Partially Online",
    issuingAuthority: "Sub-Registrar Office / Municipal Marriage Registrar",
    issuingAuthorityTe: "సబ్-రిజిస్ట్రార్ కార్యాలయం / మున్సిపల్ వివాహ రిజిస్ట్రార్",
    issuingAuthorityHi: "उप-निबंधक कार्यालय / नगर पालिका विवाह रजिस्ट्रार",
  },
  {
    slug: "driving-licence",
    name: "Driving Licence",
    nameTe: "డ్రైవింగ్ లైసెన్స్",
    nameHi: "ड्राइविंग लाइसेंस (Driving Licence)",
    shortDescription:
      "Official permit issued by the Regional Transport Office (RTO) via Sarathi Parivahan to drive motor vehicles.",
    shortDescriptionTe:
      "వాహనాలు నడపడానికి ప్రాంతీయ రవాణా కార్యాలయం (RTO) జారీ చేసే అధికారిక అనుమతి పత్రం.",
    shortDescriptionHi:
      "मोटर वाहन चलाने के लिए Sarathi Parivahan पोर्टल के माध्यम से क्षेत्रीय परिवहन कार्यालय (RTO) द्वारा जारी आधिकारिक अनुमति।",
    category: "transport",
    categoryLabel: "Transport",
    categoryLabelTe: "రవాణా",
    categoryLabelHi: "परिवहन",
    mode: "Partially Online",
    issuingAuthority: "Regional Transport Office (RTO) / Ministry of Road Transport",
    issuingAuthorityTe: "ప్రాంతీయ రవాణా కార్యాలయం (RTO)",
    issuingAuthorityHi: "क्षेत्रीय परिवहन कार्यालय (RTO) / सड़क परिवहन मंत्रालय",
  },
  {
    slug: "passport",
    name: "Indian Passport",
    nameTe: "భారతీయ పాస్‌పోర్ట్",
    nameHi: "भारतीय पासपोर्ट (Indian Passport)",
    shortDescription:
      "Official international travel document and citizenship verification issued by the Ministry of External Affairs.",
    shortDescriptionTe:
      "విదేశీ ప్రయాణం మరియు పౌరసత్వ గుర్తింపు కోసం విదేశాంగ మంత్రిత్వ శాఖ జారీ చేసే అధికారిక పాస్‌పోర్ట్.",
    shortDescriptionHi:
      "विदेश यात्रा और नागरिकता सत्यापन के लिए विदेश मंत्रालय (Passport Seva) द्वारा जारी आधिकारिक दस्तावेज़।",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    categoryLabelTe: "గుర్తింపు & పౌరసత్వం",
    categoryLabelHi: "पहचान और नागरिकता",
    mode: "Partially Online",
    issuingAuthority: "Ministry of External Affairs (Passport Seva)",
    issuingAuthorityTe: "విదేశాంగ మంత్రిత్వ శాఖ (Passport Seva)",
    issuingAuthorityHi: "विदेश मंत्रालय (Passport Seva)",
  },
  {
    slug: "legal-heir-certificate",
    name: "Legal Heir Certificate",
    nameTe: "చట్టపరమైన వారసుల ధృవీకరణ పత్రం",
    nameHi: "कानूनी उत्तराधिकारी प्रमाणपत्र (Legal Heir)",
    shortDescription:
      "Family Member / Legal Heir certificate establishing rightful successors after a family member's demise.",
    shortDescriptionTe:
      "కుటుంబ సభ్యుని మరణానంతరం చట్టపరమైన వారసులను నిర్ధారించే కుటుంబ సభ్యుల ధృవీకరణ పత్రం.",
    shortDescriptionHi:
      "परिवार के किसी सदस्य के निधन के बाद वैध उत्तराधिकारियों को प्रमाणित करने वाला पारिवारिक/उत्तराधिकारी प्रमाणपत्र।",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    categoryLabelTe: "జననం & కుటుంబం",
    categoryLabelHi: "जन्म और परिवार",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (or Civil Court for Succession)",
    issuingAuthorityTe: "తహసీల్దార్ / రెవెన్యూ డివిజనల్ అధికారి",
    issuingAuthorityHi: "तहसीलदार / राजस्व संभागीय अधिकारी (या उत्तराधिकार हेतु दीवानी न्यायालय)",
  },
  {
    slug: "disability-certificate",
    name: "Disability Certificate (UDID)",
    nameTe: "దివ్యాంగుల గుర్తింపు పత్రం (UDID)",
    nameHi: "दिव्यांग प्रमाणपत्र (UDID)",
    shortDescription:
      "Unique Disability ID and medical disability assessment certificate for pensions, concessions, and reservations.",
    shortDescriptionTe:
      "పెన్షన్లు, రాయితీలు మరియు రిజర్వేషన్ల కోసం ప్రత్యేక దివ్యాంగుల గుర్తింపు (UDID) ధృవీకరణ పత్రం.",
    shortDescriptionHi:
      "पेंशन, रियायतों और आरक्षण के लिए विशिष्ट दिव्यांग पहचान (UDID) और चिकित्सा मूल्यांकन प्रमाणपत्र।",
    category: "senior-citizens",
    categoryLabel: "Senior Citizens",
    categoryLabelTe: "సీనియర్ సిటిజన్లు",
    categoryLabelHi: "वरिष्ठ नागरिक",
    mode: "Partially Online",
    issuingAuthority: "Chief Medical Officer / District Medical Board (Swavlamban)",
    issuingAuthorityTe: "చీఫ్ మెడికల్ ఆఫీసర్ / జిల్లా మెడికల్ బోర్డు (Swavlamban)",
    issuingAuthorityHi: "मुख्य चिकित्सा अधिकारी / जिला मेडिकल बोर्ड (Swavlamban)",
  },
  {
    slug: "study-certificate",
    name: "Study Certificate",
    nameTe: "స్టడీ (విద్యార్థి) ధృవీకరణ పత్రం",
    nameHi: "अध्ययन प्रमाणपत्र (Study Certificate)",
    shortDescription:
      "School or college certificate verifying academic years studied in a particular district or local area.",
    shortDescriptionTe:
      "ఒక జిల్లా లేదా ప్రాంతంలో చదివిన విద్యా సంవత్సరాలను ధృవీకరించే పాఠశాల/కళాశాల పత్రం.",
    shortDescriptionHi:
      "किसी विशेष जिले या स्थानीय क्षेत्र में पढ़े गए शैक्षणिक वर्षों को प्रमाणित करने वाला स्कूल या कॉलेज प्रमाणपत्र।",
    category: "education",
    categoryLabel: "Education",
    categoryLabelTe: "విద్య",
    categoryLabelHi: "शिक्षा",
    mode: "Offline",
    issuingAuthority: "Headmaster / Principal of Recognized School or College",
    issuingAuthorityTe: "గుర్తింపు పొందిన పాఠశాల ప్రధానోపాధ్యాయుడు / కళాశాల ప్రిన్సిపాల్",
    issuingAuthorityHi: "मान्यता प्राप्त स्कूल के प्रधानाध्यापक / कॉलेज के प्राचार्य",
  },
  {
    slug: "bonafide-certificate",
    name: "Bonafide Certificate",
    nameTe: "బోనఫైడ్ ధృవీకరణ పత్రం",
    nameHi: "बोनाफाइड प्रमाणपत्र (Bonafide Certificate)",
    shortDescription:
      "Official letter proving current active enrollment as a genuine student or employee of an institution.",
    shortDescriptionTe:
      "విద్యార్థి ప్రస్తుతం విద్యాసంస్థలో చదువుతున్నట్లు ధృవీకరించే అధికారిక బోనఫైడ్ పత్రం.",
    shortDescriptionHi:
      "किसी संस्थान में वर्तमान नियमित छात्र या कर्मचारी होने का प्रमाण देने वाला आधिकारिक पत्र।",
    category: "education",
    categoryLabel: "Education",
    categoryLabelTe: "విద్య",
    categoryLabelHi: "शिक्षा",
    mode: "Partially Online",
    issuingAuthority: "School, College, or University Registrar / Principal",
    issuingAuthorityTe: "పాఠశాల, కళాశాల లేదా విశ్వవిద్యాలయ ప్రిన్సిపాల్ / రిజిస్ట్రార్",
    issuingAuthorityHi: "स्कूल, कॉलेज या विश्वविद्यालय रजिस्ट्रार / प्राचार्य",
  },
  {
    slug: "land-records",
    name: "Land Records (Adangal / 1B / ROR)",
    nameTe: "భూమి రికార్డులు (అడంగల్ / 1B / ROR)",
    nameHi: "भूमि अभिलेख (Adangal / 1B / ROR)",
    shortDescription:
      "Official agricultural and land ownership extracts (Adangal, Pahani, 1B ROR) maintained by Revenue Departments.",
    shortDescriptionTe:
      "రెవెన్యూ శాఖ నిర్వహించే భూమి యాజమాన్య మరియు సాగు రికార్డులు (అడంగల్ / 1B).",
    shortDescriptionHi:
      "राजस्व विभाग द्वारा संधारित आधिकारिक कृषि एवं भूमि स्वामित्व अभिलेख (Adangal, Pahani, 1B ROR)।",
    category: "property-land",
    categoryLabel: "Property & Land",
    categoryLabelTe: "ఆస్తి & భూమి",
    categoryLabelHi: "संपत्ति और भूमि",
    mode: "Online",
    issuingAuthority: "State Revenue Department (MRO / Tahsildar)",
    issuingAuthorityTe: "రాష్ట్ర రెవెన్యూ శాఖ (MRO / తహసీల్దార్)",
    issuingAuthorityHi: "राज्य राजस्व विभाग (MRO / तहसीलदार)",
  },
];

export const QUICK_ACCESS_SLUGS = [
  "aadhaar-card",
  "pan-card",
  "income-certificate",
  "caste-certificate",
  "ews-certificate",
  "birth-certificate",
];

export function getDocumentSummaryBySlug(slug: string): DocumentSummary | undefined {
  return DOCUMENT_SUMMARIES.find((doc) => doc.slug === slug);
}
