import { SCHEME_CATEGORIES } from "@/data/schemeCategories";
import { GovernmentScheme } from "@/types/schemes";

export { SCHEME_CATEGORIES };

export const SCHEMES: GovernmentScheme[] = [
  {
    slug: "nsp-scholarships",
    name: "National Scholarship Portal (NSP) Programmes",
    nameTe: "నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP) పథకాలు",
    description:
      "Unified Government of India portal hosting multiple distinct scholarships (Central Sector CSSS, SC/ST/OBC Pre & Post-Matric, Minority, UGC & AICTE schemes) — each with its own income, marks, and benefit rules.",
    descriptionTe:
      "విభిన్న అర్హతలు మరియు ఆదాయ పరిమితులతో అనేక కేంద్ర, UGC, AICTE స్కాలర్‌షిప్ కార్యక్రమాలను అందించే ఏకీకృత భారత ప్రభుత్వ పోర్టల్.",
    governmentLevel: "Central",
    department: "Multiple Central Ministries & UGC/AICTE (Hosted on NSP)",
    departmentTe: "కేంద్ర మంత్రిత్వ శాఖలు & UGC/AICTE (NSP పోర్టల్)",
    categories: ["student", "education", "financial-assistance"],
    targetBeneficiaries: [
      "School, undergraduate, postgraduate, and technical students — eligibility depends strictly on which specific scholarship scheme you select inside NSP",
    ],
    targetBeneficiariesTe: [
      "పాఠశాల, డిగ్రీ, పీజీ మరియు సాంకేతిక విద్యార్థులు — ఎంచుకున్న నిర్దిష్ట NSP పథకాన్ని బట్టి అర్హత మారుతుంది",
    ],
    eligibilityCriteria: [
      "Mandatory One Time Registration (OTR) 14-digit ID via Aadhaar/APAAR and enrollment in an NSP-listed institution.",
      "No single uniform rule applies to all NSP scholarships: e.g., PM-USP Central Sector Scheme (CSSS) applies up to ₹4.5 lakh family income & 80th percentile Class 12 merit, whereas SC/ST/OBC Post-Matric & AICTE/UGC schemes carry their own distinct income ceilings, caste/category rules, and marks criteria.",
    ],
    eligibilityCriteriaTe: [
      "ఆధార్/APAAR తో 14-అంకెల OTR నమోదు మరియు NSP జాబితాలోని విద్యా సంస్థలో చదువుతూ ఉండాలి.",
      "అన్ని NSP పథకాలకు ఒకే నియమం ఉండదు: ఉదాహరణకు CSSS కు ₹4.5 లక్షల ఆదాయ పరిమితి & 80 పర్సంటైల్ మార్కులు ఉండగా, ఇతర SC/ST/OBC/AICTE పథకాలకు వేర్వేరు ఆదాయ మరియు మార్కుల నియమాలు వర్తిస్తాయి.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["under-18", "18-25"],
      occupations: ["student"],
      requiresStudent: true,
      incomeBands: ["low-under-3l", "ews-under-8l"],
      aggregateSubSchemes: true,
    },
    benefits: [
      "Benefit amounts vary widely by individual scheme (for example, CSSS rates or Post-Matric tuition + maintenance allowances). Confirm exact rate in the chosen scheme PDF on scholarships.gov.in.",
    ],
    benefitsTe: [
      "ప్రతి పథకానికి ఆర్ధిక సహాయం మొత్తం వేర్వేరుగా ఉంటుంది. ఖచ్చితమైన మొత్తం కోసం scholarships.gov.in లో సంబంధిత పథకం మార్గదర్శకాలు చూడండి.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card / APAAR for 14-digit OTR", nameTe: "OTR కోసం ఆధార్ / APAAR", docSlug: "aadhaar-card" },
      { name: "Valid Income Certificate (matching specific sub-scheme cap)", nameTe: "చెల్లుబాటు అయ్యే ఆదాయ ధృవీకరణ పత్రం", docSlug: "income-certificate" },
      { name: "Caste / Community Certificate (where applicable)", nameTe: "కుల ధృవీకరణ పత్రం (అవసరమైతే)", docSlug: "caste-certificate" },
      { name: "Bonafide Student Certificate & Previous Marksheet", nameTe: "బోనఫైడ్ సర్టిఫికెట్ & గత మార్కుల జాబితా", docSlug: "bonafide-certificate" },
    ],
    applicationProcedure: [
      "Complete 14-digit One Time Registration (OTR) on scholarships.gov.in.",
      "Check the individual ministry scheme guidelines on NSP before applying (income, merit %, and renewal deadlines differ per programme).",
      "Upload proofs and obtain online verification from your School/College Nodal Officer.",
    ],
    applicationProcedureTe: [
      "scholarships.gov.in లో 14-అంకెల OTR పూర్తి చేయండి.",
      "దరఖాస్తు చేసే ముందు సంబంధిత మంత్రిత్వ శాఖ పథకం నియమాలు (ఆదాయం, మార్కులు) తప్పనిసరిగా తనిఖీ చేయండి.",
      "పత్రాలను అప్‌లోడ్ చేసి మీ కళాశాల నోడల్ ఆఫీసర్ ద్వారా ఆన్‌లైన్ ధృవీకరణ పొందండి.",
    ],
    officialApplicationUrl: "https://scholarships.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "OTR & Scholarship Application Portal",
    actionPortalLabelTe: "OTR & స్కాలర్‌షిప్ దరఖాస్తు పోర్టల్",
    officialInformationUrl: "https://scholarships.gov.in/",
    infoPortalLabel: "NSP Official Scheme Guidelines",
    infoPortalLabelTe: "NSP అధికారిక మార్గదర్శకాలు",
    officialPortalName: "National Scholarship Portal (NSP)",
    lastVerified: "2026-12-10",
    verificationStatus: "requires-confirmation",
    verificationNote:
      "NSP portal OTR mechanism & CSSS ₹4.5L income cap verified; because NSP aggregates dozens of distinct Central/UGC/AICTE scholarships with differing rules, sub-scheme income/marks/benefit limits require confirmation per selected scheme.",
    verificationNoteTe:
      "NSP OTR విధానం ధృవీకరించబడింది; కానీ NSP లో అనేక భిన్న పథకాలు ఉన్నందున ఆదాయ, మార్కుల & మొత్తాల వివరాలను మీరు ఎంచుకున్న పథకం గైడ్‌లైన్స్‌లో నిర్ధారించుకోవాలి.",
    keywords: ["scholarship", "student", "education", "nsp", "central sector", "post matric", "tuition"],
  },
  {
    slug: "ap-jnanabhumi-scholarship",
    name: "AP Jnanabhumi Post-Matric & Fee Reimbursement Scholarships",
    nameTe: "AP జ్ఞానభూమి పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ & ఫీజు రీయింబర్స్‌మెంట్",
    description:
      "Government of Andhra Pradesh scholarship portal processing Post-Matric tuition reimbursement and maintenance support for eligible AP domiciled students.",
    descriptionTe:
      "ఆంధ్రప్రదేశ్‌లో అర్హులైన విద్యార్థులకు పోస్ట్-మెట్రిక్ ఫీజు రీయింబర్స్‌మెంట్ మరియు నిర్వహణ సహాయం అందించే రాష్ట్ర ప్రభుత్వ పోర్టల్.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "Social Welfare & Higher Education Departments, Govt of AP",
    departmentTe: "సాంఘిక సంక్షేమ & ఉన్నత విద్యా శాఖలు, ఆంధ్రప్రదేశ్",
    categories: ["student", "education", "financial-assistance"],
    targetBeneficiaries: [
      "Students permanently domiciled in Andhra Pradesh pursuing Post-Matric courses (Intermediate, ITI, Polytechnic, Degree, PG, Professional)",
    ],
    targetBeneficiariesTe: [
      "ఆంధ్రప్రదేశ్‌లో పోస్ట్-మెట్రిక్ కోర్సులు చదువుతున్న స్థానిక విద్యార్థులు",
    ],
    eligibilityCriteria: [
      "Student enrolled in a recognized college in Andhra Pradesh under convenor/state admission norms.",
      "State income, landholding, attendance (commonly 75%), and category criteria depend on active annual AP Government Orders.",
    ],
    eligibilityCriteriaTe: [
      "ఆంధ్రప్రదేశ్‌లో గుర్తింపు పొందిన కళాశాలలో కన్వీనర్/రాష్ట్ర నిబంధనల ప్రకారం చదువుతూ ఉండాలి.",
      "ఆదాయ, భూమి, హాజరు (సాధారణంగా 75%) నిబంధనలు ప్రస్తుత AP ప్రభుత్వ ఉత్తర్వుల ప్రకారం వర్తిస్తాయి.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      ageBands: ["under-18", "18-25"],
      occupations: ["student"],
      requiresStudent: true,
      incomeBands: ["low-under-3l"],
    },
    benefits: [
      "Tuition Fee reimbursement and student maintenance charges as prescribed by active Andhra Pradesh Government Orders.",
    ],
    benefitsTe: [
      "ప్రస్తుత ఆంధ్రప్రదేశ్ ప్రభుత్వ ఉత్తర్వుల ప్రకారం ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ మరియు నిర్వహణ సహాయం.",
    ],
    requiredDocuments: [
      { name: "Income Certificate / Rice Card", nameTe: "ఆదాయ ధృవీకరణ పత్రం / రైస్ కార్డ్", docSlug: "income-certificate" },
      { name: "Integrated Caste Certificate", nameTe: "కుల ధృవీకరణ పత్రం", docSlug: "caste-certificate" },
      { name: "Aadhaar Card & Mother's Bank Details", nameTe: "ఆధార్ కార్డ్ & తల్లి బ్యాంక్ వివరాలు", docSlug: "aadhaar-card" },
      { name: "Study Certificates (Last 7 Years)", nameTe: "గత 7 సంవత్సరాల స్టడీ సర్టిఫికెట్లు", docSlug: "study-certificate" },
    ],
    applicationProcedure: [
      "Complete institutional admission registration through your college on jnanabhumi.ap.gov.in.",
      "Complete biometric/e-KYC authentication at College or Grama/Ward Sachivalayam.",
      "Track approval and sanction status on Jnanabhumi portal.",
    ],
    applicationProcedureTe: [
      "మీ కళాశాల ద్వారా jnanabhumi.ap.gov.in లో నమోదు పూర్తి చేయండి.",
      "కళాశాల లేదా గ్రామ/వార్డు సచివాలయంలో బయోమెట్రిక్ e-KYC పూర్తి చేయండి.",
      "Jnanabhumi పోర్టల్‌లో ఆమోద స్థితిని తనిఖీ చేయండి.",
    ],
    officialApplicationUrl: "https://jnanabhumi.ap.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "Jnanabhumi Student & College Portal",
    actionPortalLabelTe: "జ్ఞానభూమి విద్యార్థి & కళాశాల పోర్టల్",
    officialInformationUrl: "https://jnanabhumi.ap.gov.in/",
    infoPortalLabel: "Jnanabhumi Official Portal",
    infoPortalLabelTe: "జ్ఞానభూమి అధికారిక పోర్టల్",
    officialPortalName: "Jnanabhumi Portal (Govt of AP)",
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "Official portal URL (jnanabhumi.ap.gov.in) confirmed; annual tuition caps, income limits, and release schedule require confirmation against the current academic year AP Government Order.",
    verificationNoteTe:
      "అధికారిక జ్ఞానభూమి పోర్టల్ ధృవీకరించబడింది; ప్రస్తుత విద్యా సంవత్సర ఫీజు పరిమితులు మరియు ఆదాయ నియమాలను తాజా AP GO లో నిర్ధారించండి.",
    keywords: ["jnanabhumi", "andhra pradesh", "scholarship", "fee reimbursement", "student", "post matric"],
  },
  {
    slug: "ap-thalliki-vandanam",
    name: "AP Thalliki Vandanam (School Education Aid)",
    nameTe: "AP తల్లికి వందనం (పాఠశాల విద్యా సహాయం)",
    description:
      "Andhra Pradesh educational assistance scheme for mothers/guardians of school-going students (Class 1 to Class 12); beneficiary lists and status are managed via Grama/Ward Sachivalayam GSWS systems.",
    descriptionTe:
      "ఆంధ్రప్రదేశ్‌లో 1 నుండి 12వ తరగతి చదువుతున్న విద్యార్థుల తల్లులకు విద్యా సహాయం; అర్హత జాబితాలు గ్రామ/వార్డు సచివాలయ GSWS ద్వారా పరిశీలించబడతాయి.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "School Education & GSWS Dept, Govt of AP",
    departmentTe: "పాఠశాల విద్యా & GSWS శాఖ, ఆంధ్రప్రదేశ్",
    categories: ["education", "student", "women", "financial-assistance"],
    targetBeneficiaries: [
      "Mothers or recognized guardians of students studying Class 1 to Class 12 in Andhra Pradesh meeting state GO household rules",
    ],
    targetBeneficiariesTe: [
      "ఆంధ్రప్రదేశ్‌లో 1 నుండి 12వ తరగతి చదువుతున్న విద్యార్థుల తల్లులు లేదా సంరక్షకులు",
    ],
    eligibilityCriteria: [
      "Student enrolled in Class 1 to Class 12 in AP; attendance, Rice Card, income, and six-step household exclusion rules are governed by notified AP Government Orders.",
      "Direct standalone online citizen registration is NOT open globally; beneficiary identification runs through school UDISE/Child Info and Grama/Ward Sachivalayam verification.",
    ],
    eligibilityCriteriaTe: [
      "AP లో 1 నుండి 12వ తరగతి వరకు చదువుతూ ఉండాలి; హాజరు, రైస్ కార్డ్ మరియు కుటుంబ ఆదాయ మినహాయింపులు AP ప్రభుత్వ ఉత్తర్వుల ప్రకారం వర్తిస్తాయి.",
      "దీనికి ప్రత్యేక స్వయంప్రతిపత్తి ఆన్‌లైన్ దరఖాస్తు ఉండదు — పాఠశాల Child Info మరియు గ్రామ/వార్డు సచివాలయ డేటా ద్వారా గుర్తింపు జరుగుతుంది.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      ageBands: ["under-18", "26-40", "41-59"],
      incomeBands: ["low-under-3l"],
    },
    benefits: [
      "State-announced ₹15,000/year annual assistance per eligible child via DBT to mother's account (portions subject to final notified AP GO guidelines).",
    ],
    benefitsTe: [
      "అర్హులైన విద్యార్థికి సంవత్సరానికి ₹15,000 వరకు ఆర్థిక సహాయం (తుది AP GO మార్గదర్శకాలకు లోబడి).",
    ],
    requiredDocuments: [
      { name: "Child's School Enrolment / Study Record", nameTe: "విద్యార్థి పాఠశాల నమోదు / స్టడీ రికార్డు", docSlug: "study-certificate" },
      { name: "Aadhaar Cards of Mother & Child", nameTe: "తల్లి మరియు విద్యార్థి ఆధార్ కార్డులు", docSlug: "aadhaar-card" },
      { name: "Income Certificate / White Rice Card", nameTe: "ఆదాయ ధృవీకరణ పత్రం / రైస్ కార్డ్", docSlug: "income-certificate" },
      { name: "AP Residence Proof", nameTe: "ఆంధ్రప్రదేశ్ నివాస ఆధారం", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Confirm child's school UDISE enrolment and mother's Aadhaar-bank NPCI seeding.",
      "Verify beneficiary inclusion & household six-step status at your local Grama/Ward Sachivalayam or check status on bm-sgsw.ap.gov.in.",
    ],
    applicationProcedureTe: [
      "పాఠశాలలో విద్యార్థి నమోదు మరియు తల్లి బ్యాంక్ NPCI లింకింగ్ నిర్ధారించండి.",
      "గ్రామ/వార్డు సచివాలయం లేదా bm-sgsw.ap.gov.in పోర్టల్ ద్వారా లబ్ధిదారు స్థితిని తనిఖీ చేయండి.",
    ],
    officialApplicationUrl: "https://bm-sgsw.ap.gov.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "Beneficiary Verification & Status Portal (GSWS)",
    actionPortalLabelTe: "లబ్ధిదారుల ధృవీకరణ & స్థితి పోర్టల్ (GSWS)",
    officialInformationUrl: "https://ap.gov.in/",
    infoPortalLabel: "Govt of Andhra Pradesh Portal (Check Active GOs)",
    infoPortalLabelTe: "ఆంధ్రప్రదేశ్ ప్రభుత్వ పోర్టల్ (తాజా GOలు)",
    officialPortalName: "GSWS Beneficiary Management (Govt of AP)",
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "GSWS beneficiary status portal (bm-sgsw.ap.gov.in) confirmed, but primary scheme GO document containing exact income/electricity/attendance exemptions could not be independently downloaded here — verify active AP GO terms at Sachivalayam.",
    verificationNoteTe:
      "GSWS స్థితి పోర్టల్ (bm-sgsw.ap.gov.in) నిర్ధారించబడింది; ఖచ్చితమైన ఆదాయ, విద్యుత్ మరియు హాజరు నిబంధనలను మీ సచివాలయం లేదా తాజా AP GO లో నిర్ధారించుకోండి.",
    keywords: ["thalliki vandanam", "school education", "andhra pradesh", "mother", "15000", "student aid"],
  },
  {
    slug: "pm-kisan",
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    nameTe: "పీఎం-కిసాన్ (PM-KISAN సమ్మాన్ నిధి)",
    description:
      "Central sector income-support scheme providing ₹6,000 per year in three installments to eligible landholding farmer families nationwide.",
    descriptionTe:
      "దేశవ్యాప్తంగా అర్హులైన భూమి కలిగిన రైతు కుటుంబాలకు ఏటా ₹6,000 మూడు విడతల్లో అందించే కేంద్ర ప్రభుత్వ పథకం.",
    governmentLevel: "Central",
    department: "Ministry of Agriculture & Farmers Welfare, Govt of India",
    departmentTe: "వ్యవసాయ & రైతు సంక్షేమ మంత్రిత్వ శాఖ (భారత ప్రభుత్వం)",
    categories: ["farmer", "financial-assistance"],
    targetBeneficiaries: [
      "Cultivable landholding farmer families (husband, wife, and minor children) not covered by statutory exclusion categories",
    ],
    targetBeneficiariesTe: [
      "చట్టపరమైన మినహాయింపుల పరిధిలోకి రాని సాగు భూమి కలిగిన రైతు కుటుంబాలు",
    ],
    eligibilityCriteria: [
      "Must own cultivable land in state/UT land records with Aadhaar e-KYC and land seeding completed.",
      "No general ₹8 lakh income cap on tax-exempt agricultural income — statutory exclusions depend on **Income Tax payer status** and specified posts/professions (institutional holders, constitutional posts, govt officers/MPs/MLAs, ≥ ₹10,000/month pensioners, registered doctors/engineers/lawyers/CAs).",
    ],
    eligibilityCriteriaTe: [
      "రాష్ట్ర భూమి రికార్డుల ప్రకారం సాగు భూమి కలిగి ఉండి, ఆధార్ e-KYC మరియు ల్యాండ్ సీడింగ్ పూర్తయి ఉండాలి.",
      "వ్యవసాయ ఆదాయంపై సాధారణ ₹8 లక్షల పరిమితి లేదు — **ఆదాయపు పన్ను చెల్లింపుదారులు (Income Tax payers)**, ప్రభుత్వ ఉద్యోగులు (Group D మినహా), ₹10,000+ పెన్షనర్లు మరియు నమోదిత నిపుణులు మాత్రమే మినహాయించబడ్డారు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      occupations: ["farmer"],
      requiresStudent: false,
      taxpayerExclusionApplies: true,
    },
    benefits: [
      "₹6,000 per year in three equal installments of ₹2,000 via DBT to Aadhaar-seeded bank account.",
    ],
    benefitsTe: [
      "ప్రతి నాలుగు నెలలకు ₹2,000 చొప్పున ఏటా ₹6,000 నేరుగా బ్యాంక్ ఖాతాలో జమ.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card (e-KYC & NPCI bank seeding mandatory)", nameTe: "ఆధార్ కార్డ్ (e-KYC కోసం)", docSlug: "aadhaar-card" },
      { name: "Land Records / RoR / 1B / Khatauni", nameTe: "భూమి రికార్డులు / 1B / పాస్‌బుక్", docSlug: "land-records" },
      { name: "Aadhaar-seeded Bank Account", nameTe: "ఆధార్ సీడెడ్ బ్యాంక్ ఖాతా" },
    ],
    applicationProcedure: [
      "Apply online via pmkisan.gov.in ('New Farmer Registration') or nearest CSC / Gram Sachivalayam.",
      "State Revenue nodal officer verifies landholding ownership & statutory exclusion criteria.",
      "Complete mandatory PM-KISAN e-KYC prior to installment credit.",
    ],
    applicationProcedureTe: [
      "pmkisan.gov.in లో 'New Farmer Registration' లేదా సమీప CSC/సచివాలయం ద్వారా నమోదు చేయండి.",
      "రాష్ట్ర రెవెన్యూ అధికారి భూమి హక్కులు మరియు మినహాయింపు నియమాలను పరిశీలిస్తారు.",
      "విడతల నిధుల కోసం PM-KISAN e-KYC పూర్తి చేయండి.",
    ],
    officialApplicationUrl: "https://pmkisan.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "PM-KISAN Farmer Registration & e-KYC Portal",
    actionPortalLabelTe: "PM-KISAN రైతు నమోదు & e-KYC పోర్టల్",
    officialInformationUrl: "https://pmkisan.gov.in/",
    infoPortalLabel: "Official PM-KISAN Guidelines Portal",
    infoPortalLabelTe: "PM-KISAN అధికారిక నిబంధనలు",
    officialPortalName: "PM-KISAN Portal",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "₹6,000/yr installments, exclusion of Income Tax payers / constitutional posts (with no general ₹8L farm-income ceiling), and pmkisan.gov.in registration confirmed; individual eligibility depends on tax-payer & exclusion status.",
    verificationNoteTe:
      "₹6,000/సంవత్సరం మరియు ఆదాయపు పన్ను చెల్లింపుదారుల మినహాయింపు నియమాలు ధృవీకరించబడ్డాయి (వ్యవసాయ ఆదాయంపై ₹8 లక్షల పరిమితి లేదు).",
    keywords: ["pm kisan", "farmer", "agriculture", "6000", "kisan", "landholding"],
  },
  {
    slug: "ap-annadata-sukhibhava",
    name: "AP Annadata Sukhibhava (Farmers Investment Support)",
    nameTe: "AP అన్నదాత సుఖీభవ (రైతు పెట్టుబడి సహాయం)",
    description:
      "Andhra Pradesh state farmer investment assistance scheme integrating state funds with Central PM-KISAN support; payment and beneficiary status checks run on the dedicated Annadata Sukhibhava portal.",
    descriptionTe:
      "కేంద్ర PM-KISAN వాటాతో కలిపి రైతులకు ఏటా ₹20,000 సహాయం అందించే ఆంధ్రప్రదేశ్ పథకం; లబ్ధిదారు & చెల్లింపు స్థితి ప్రత్యేక పోర్టల్ ద్వారా చూడవచ్చు.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "Department of Agriculture, Govt of Andhra Pradesh",
    departmentTe: "వ్యవసాయ శాఖ, ఆంధ్రప్రదేశ్",
    categories: ["farmer", "financial-assistance"],
    targetBeneficiaries: [
      "Landholding resident farmer families in Andhra Pradesh and eligible tenant farmers meeting state Agriculture Dept guidelines",
    ],
    targetBeneficiariesTe: [
      "ఆంధ్రప్రదేశ్‌లో సాగు భూమి కలిగిన రైతు కుటుంబాలు మరియు అర్హులైన కౌలు రైతులు",
    ],
    eligibilityCriteria: [
      "Resident farmer household in Andhra Pradesh with Webland/1B land mapping, e-Crop booking, and Aadhaar e-KYC.",
      "Note: Separate from online status checking (`annadathasukhibhava.ap.gov.in`), new farmer enrolment/e-Crop verification and tenant CCRC card linkage take place via Rythu Seva Kendra / Grama Sachivalayam & PM-KISAN registration.",
    ],
    eligibilityCriteriaTe: [
      "వెబ్‌ల్యాండ్/1B భూమి రికార్డు, e-Crop నమోదు మరియు ఆధార్ e-KYC కలిగి ఉండాలి.",
      "ఆన్‌లైన్ పోర్టల్ (annadathasukhibhava.ap.gov.in) ప్రధానంగా స్థితి తనిఖీ కోసం ఉపయోగపడుతుంది; కొత్త నమోదు / కౌలు రైతు CCRC కార్డు ప్రక్రియ గ్రామ సచివాలయం / రైతు సేవా కేంద్రంలో జరుగుతుంది.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      occupations: ["farmer"],
      requiresStudent: false,
      taxpayerExclusionApplies: true,
    },
    benefits: [
      "Total ₹20,000/year policy target per eligible farmer family (integrating ₹6,000 Central PM-KISAN + ₹14,000 state share).",
    ],
    benefitsTe: [
      "అర్హులైన రైతు కుటుంబానికి ఏటా మొత్తం ₹20,000 (₹6,000 PM-KISAN + ₹14,000 రాష్ట్ర వాటా).",
    ],
    requiredDocuments: [
      { name: "Land Records (1B / Adangal / Passbook)", nameTe: "భూమి రికార్డులు (1B / అడంగల్)", docSlug: "land-records" },
      { name: "Aadhaar Card with Mobile Link", nameTe: "మొబైల్ లింక్ ఉన్న ఆధార్ కార్డ్", docSlug: "aadhaar-card" },
      { name: "AP Residence Proof / CCRC Card (if tenant)", nameTe: "నివాస ఆధారం / కౌలు కార్డు (అవసరమైతే)", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Registration & Land Mapping: Complete 1B / e-Crop / CCRC (for tenants) verification in person at your Village Secretariat / Rythu Seva Kendra (and register on pmkisan.gov.in if eligible).",
      "Status Check: Check installment & eligibility status online on annadathasukhibhava.ap.gov.in or bm-sgsw.ap.gov.in.",
    ],
    applicationProcedureTe: [
      "నమోదు & భూమి లింకింగ్: మీ గ్రామ సచివాలయం / రైతు సేవా కేంద్రంలో 1B / e-Crop / కౌలు CCRC ధృవీకరణ పూర్తి చేయండి.",
      "స్థితి తనిఖీ: annadathasukhibhava.ap.gov.in లేదా bm-sgsw.ap.gov.in లో చెల్లింపు స్థితిని తనిఖీ చేయండి.",
    ],
    officialApplicationUrl: "https://annadathasukhibhava.ap.gov.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "Beneficiary Payment & Status Check Portal",
    actionPortalLabelTe: "లబ్ధిదారు చెల్లింపు & స్థితి తనిఖీ పోర్టల్",
    officialInformationUrl: "https://bm-sgsw.ap.gov.in/",
    infoPortalLabel: "AP GSWS Beneficiary Management Portal",
    infoPortalLabelTe: "AP GSWS సంక్షేమ స్థితి పోర్టల్",
    officialPortalName: "Annadata Sukhibhava Portal (Govt of AP)",
    additionalOfficialLinks: [
      { label: "PM-KISAN Central Registration", labelTe: "PM-KISAN కేంద్ర నమోదు పోర్టల్", url: "https://pmkisan.gov.in/" },
    ],
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "Status portal (annadathasukhibhava.ap.gov.in) confirmed; exact tenant farmer CCRC cutoffs, tax-payer exclusions, and tranche schedule require verification against active AP Agriculture GOs / Sachivalayam.",
    verificationNoteTe:
      "స్థితి పోర్టల్ (annadathasukhibhava.ap.gov.in) నిర్ధారించబడింది; కౌలు రైతు నియమాలు మరియు విడతల తేదీలను గ్రామ సచివాలయం/రాష్ట్ర ఉత్తర్వుల్లో నిర్ధారించుకోండి.",
    keywords: ["annadata sukhibhava", "andhra pradesh", "farmer", "20000", "rythu", "agriculture"],
  },
  {
    slug: "ap-ntr-bharosa",
    name: "NTR Bharosa Social Security Pension Scheme (Andhra Pradesh)",
    nameTe: "ఎన్టీఆర్ భరోసా సామాజిక భద్రత పెన్షన్ (ఆంధ్రప్రదేశ్)",
    description:
      "Monthly Andhra Pradesh social security pension covering distinct sub-categories: Old Age (60+), Widow, Persons with Disabilities (40%+ SADAREM), and Occupational artisans/fishermen/weavers (50+).",
    descriptionTe:
      "వృద్ధులు (60+), వితంతువులు, దివ్యాంగులు (40%+), మరియు చేనేత/మత్స్యకారులు/చేతివృత్తిదారులకు (50+) వేర్వేరు అర్హతలతో నెలవారీ పెన్షన్ అందించే ఆంధ్రప్రదేశ్ పథకం.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "SERP / PR&RD & GSWS Dept, Govt of Andhra Pradesh",
    departmentTe: "SERP / పంచాయతీరాజ్ & సచివాలయ శాఖ, ఆంధ్రప్రదేశ్",
    categories: ["senior-citizen", "general-welfare", "financial-assistance", "women"],
    targetBeneficiaries: [
      "Old Age Pension (OAP): Senior citizens aged 60+ years",
      "Widow Pension: Widows aged 18+ upon spouse demise (no 60+ age restriction)",
      "Persons with Disabilities: Valid SADAREM / UDID certificate (40%+ benchmark, all eligible ages)",
      "Occupational Pensions (Weavers, Toddy Tappers, Fishermen, Cobblers): Generally aged 50+ with occupational proof",
    ],
    targetBeneficiariesTe: [
      "వృద్ధాప్య పెన్షన్: 60+ సంవత్సరాల వృద్ధులు",
      "వితంతు పెన్షన్: 18+ వయస్సు వితంతువులు (60 ఏళ్ళ నిబంధన లేదు)",
      "దివ్యాంగుల పెన్షన్: 40%+ SADAREM / UDID సర్టిఫికెట్ ఉన్నవారు",
      "వృత్తిపరమైన పెన్షన్లు (చేనేత, గీత, మత్స్యకారులు): సాధారణంగా 50+ వయస్సు వారు",
    ],
    eligibilityCriteria: [
      "Permanent resident of AP belonging to a BPL / White Rice Card household.",
      "No single age rule applies across all pension types: Old Age requires 60+, Occupational generally 50+, while Widow & Disability categories apply to younger adults (18+ / 40%+ disability).",
      "Subject to SERP income ceilings (commonly Rural ~₹1–1.5L / Urban ~₹2L), landholding caps (wet < 2.5–3 acres / dry < 5–7.5 acres), and govt-employee / 4-wheeler / tax-payer exclusions verified via local field audit.",
    ],
    eligibilityCriteriaTe: [
      "AP నివాసి అయి ఉండి, అర్హమైన BPL / తెల్ల రైస్ కార్డ్ కుటుంబంలో ఉండాలి.",
      "అన్ని పెన్షన్లకు ఒకే వయోపరిమితి లేదు: వృద్ధాప్య పెన్షన్ 60+, వృత్తి పెన్షన్లు 50+, వితంతు/దివ్యాంగుల పెన్షన్లు 18+ వయస్సు వారికి వర్తిస్తాయి.",
      "ఆదాయ, భూమి (మాగాణి < 2.5–3 ఎకరాలు / మెట్ట < 5–7.5 ఎకరాలు), వాహన మరియు పన్ను చెల్లింపుదారుల మినహాయింపులను స్థానిక సచివాలయ తనిఖీ నిర్ధారిస్తుంది.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      ageBands: ["under-18", "18-25", "26-40", "41-59", "60-69", "70-plus"],
      pensionCategoryRules: true,
    },
    benefits: [
      "₹4,000/month for Old Age, Widows, Weavers, Fishermen, Toddy Tappers, and Single Women.",
      "₹6,000/month for Persons with Disabilities (PWD) & Multi-Deformity Leprosy; ₹10,000–₹15,000/month for severely disabled / CKD dialysis cases.",
    ],
    benefitsTe: [
      "వృద్ధులు, వితంతువులు, చేనేత, మత్స్యకారులు, ఒంటరి మహిళలకు నెలకు ₹4,000.",
      "దివ్యాంగులకు ₹6,000/నెల; పూర్తి అశక్తులు & డయాలసిస్ రోగులకు నెలకు ₹10,000–₹15,000.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card & Age Proof", nameTe: "ఆధార్ కార్డ్ & వయస్సు ఆధారం", docSlug: "aadhaar-card" },
      { name: "Rice Card / Income Certificate", nameTe: "రైస్ కార్డ్ / ఆదాయ ధృవీకరణ పత్రం", docSlug: "income-certificate" },
      { name: "Disability / SADAREM / UDID Card (for PWD category)", nameTe: "వైకల్య / UDID సర్టిఫికెట్ (దివ్యాంగులకు)", docSlug: "disability-certificate" },
      { name: "Death Certificate of Spouse (for Widow category)", nameTe: "భర్త మరణ ధృవీకరణ పత్రం (వితంతు పెన్షన్‌కు)", docSlug: "death-certificate" },
    ],
    applicationProcedure: [
      "New Application: Apply offline through your Village/Ward Sachivalayam Welfare Assistant (no open self-service web form).",
      "Status Check: Track sanction & pensioner payment list on sspensions.ap.gov.in.",
    ],
    applicationProcedureTe: [
      "కొత్త దరఖాస్తు: మీ గ్రామ/వార్డు సచివాలయ వెల్ఫేర్ అసిస్టెంట్ ద్వారా ఆఫ్‌లైన్‌లో సమర్పించండి.",
      "స్థితి తనిఖీ: sspensions.ap.gov.in లో ఆమోదం మరియు పెన్షన్ స్థితిని చూడండి.",
    ],
    officialApplicationUrl: "https://sspensions.ap.gov.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "Pension Status & Search Portal (SERP AP)",
    actionPortalLabelTe: "పెన్షన్ స్థితి & జాబితా పోర్టల్ (SERP AP)",
    officialInformationUrl: "https://sspensions.ap.gov.in/",
    infoPortalLabel: "SERP NTR Bharosa Official Portal",
    infoPortalLabelTe: "SERP ఎన్టీఆర్ భరోసా పోర్టల్",
    officialPortalName: "NTR Bharosa Pensions Portal (sspensions.ap.gov.in)",
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "Pension slabs (₹4,000–₹15,000) and sspensions.ap.gov.in portal confirmed; BPL rural/urban income ceilings, land caps, and category-specific eligibility depend on SERP GOs & Sachivalayam field audit.",
    verificationNoteTe:
      "పెన్షన్ స్లాబ్‌లు మరియు sspensions.ap.gov.in ధృవీకరించబడ్డాయి; ఆదాయ, భూమి పరిమితులు మరియు అర్హతను గ్రామ సచివాలయం తనిఖీ నిర్ధారిస్తుంది.",
    keywords: ["ntr bharosa", "pension", "old age", "widow", "senior citizen", "disability", "andhra pradesh", "4000"],
  },
  {
    slug: "ayushman-bharat-pmjay",
    name: "Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)",
    nameTe: "ఆయుష్మాన్ భారత్ — పీఎం జన్ ఆరోగ్య యోజన (PM-JAY)",
    description:
      "Central health assurance scheme offering up to ₹5 lakh/year cashless hospitalisation cover for SECC/state-listed families, plus universal ₹5L cover for all senior citizens aged 70+.",
    descriptionTe:
      "అర్హులైన కుటుంబాలకు ఏటా ₹5 లక్షల వరకు నగదు రహిత ఆసుపత్రి చికిత్స అందించే కేంద్ర ఆరోగ్య బీమా పథకం (70+ వృద్ధులందరికీ వర్తిస్తుంది).",
    governmentLevel: "Central",
    department: "National Health Authority (NHA), Ministry of Health & Family Welfare",
    departmentTe: "నేషనల్ హెల్త్ అథారిటీ (NHA), ఆరోగ్య మంత్రిత్వ శాఖ",
    categories: ["health", "senior-citizen", "general-welfare"],
    targetBeneficiaries: [
      "All Indian senior citizens aged 70+ (Ayushman Vaya Vandana Card, regardless of income)",
      "Deprived rural & occupational urban households listed in SECC 2011 / state convergence databases",
    ],
    targetBeneficiariesTe: [
      "70+ వయస్సు గల భారతీయ వృద్ధులందరూ (ఆదాయంతో సంబంధం లేకుండా)",
      "SECC 2011 / రాష్ట్ర డేటాబేస్‌లో ఉన్న గ్రామీణ & పట్టణ కుటుంబాలు",
    ],
    eligibilityCriteria: [
      "Aged 70+: Universal coverage regardless of income — enroll using Aadhaar.",
      "Below age 70: Not an open general scheme — household must already appear in the official SECC 2011 or converged state Ration/welfare list.",
    ],
    eligibilityCriteriaTe: [
      "70+ వృద్ధులకు: ఆదాయ పరిమితి లేకుండా ఆధార్ ద్వారా అర్హత ఉంటుంది.",
      "70 లోపు వారికి: SECC 2011 లేదా అనుసంధాన రాష్ట్ర జాబితాలో కుటుంబ పేరు ఉంటేనే వర్తిస్తుంది.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["70-plus", "60-69", "41-59", "26-40", "18-25", "under-18"],
      incomeBands: ["low-under-3l", "ews-under-8l", "above-8l"],
      seccOrListBasedSelection: true,
    },
    benefits: [
      "Up to ₹5,00,000 per family per year cashless secondary/tertiary hospitalisation (separate ₹5L top-up cover for 70+ seniors).",
    ],
    benefitsTe: [
      "ఎంపానెల్డ్ ఆసుపత్రుల్లో ఏటా ₹5,00,000 వరకు నగదు రహిత చికిత్స (70+ వృద్ధులకు ప్రత్యేక ₹5 లక్షల కవర్).",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card (Mandatory for e-KYC)", nameTe: "ఆధార్ కార్డ్ (e-KYC కోసం)", docSlug: "aadhaar-card" },
      { name: "Ration Card / Family ID (for database check)", nameTe: "రేషన్ కార్డ్ / కుటుంబ ID", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Check family eligibility or enroll for 70+ Senior Citizen Vaya Vandana Card at beneficiary.nha.gov.in.",
      "Verify Aadhaar e-KYC and download Ayushman Card.",
    ],
    applicationProcedureTe: [
      "beneficiary.nha.gov.in లో మీ కుటుంబ పేరు ఉందో తనిఖీ చేయండి లేదా 70+ వయ వందన కార్డుకు నమోదు చేయండి.",
      "ఆధార్ e-KYC పూర్తి చేసి ఆయుష్మాన్ కార్డు డౌన్‌లోడ్ చేయండి.",
    ],
    officialApplicationUrl: "https://beneficiary.nha.gov.in/",
    actionPortalRole: "eligibility-and-application",
    actionPortalLabel: "Beneficiary Check & 70+ Enrollment Portal",
    actionPortalLabelTe: "లబ్ధిదారు తనిఖీ & 70+ నమోదు పోర్టల్",
    officialInformationUrl: "https://pmjay.gov.in/",
    infoPortalLabel: "Official AB PM-JAY Information Portal",
    infoPortalLabelTe: "PM-JAY అధికారిక సమాచార పోర్టల్",
    officialPortalName: "NHA Beneficiary Portal (PM-JAY)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "₹5 lakh cover, 70+ universal senior extension, and NHA beneficiary portal verified; households under 70 must confirm inclusion in SECC/state list.",
    verificationNoteTe:
      "₹5 లక్షల కవర్ మరియు 70+ వృద్ధుల సార్వత్రిక కవర్ ధృవీకరించబడ్డాయి; 70 ఏళ్ళ లోపు వారు SECC/రాష్ట్ర జాబితాలో పేరు ఉందో తనిఖీ చేయాలి.",
    keywords: ["ayushman bharat", "pmjay", "health insurance", "5 lakh", "senior citizen 70+", "hospital"],
  },
  {
    slug: "ap-ntr-vaidya-seva",
    name: "Dr. NTR Vaidya Seva (Andhra Pradesh Health Assurance)",
    nameTe: "డాక్టర్ ఎన్టీఆర్ వైద్య సేవ (ఆంధ్రప్రదేశ్ ఆరోగ్య భద్రత)",
    description:
      "State health assurance programme administered by the Dr. NTR Vaidya Seva Trust offering cashless hospitalisation cover up to ₹25 lakh/year for eligible AP families at empanelled hospitals.",
    descriptionTe:
      "డాక్టర్ ఎన్టీఆర్ వైద్య సేవ ట్రస్ట్ ద్వారా అర్హులైన ఆంధ్రప్రదేశ్ కుటుంబాలకు ఎంపానెల్డ్ ఆసుపత్రుల్లో ఏటా ₹25 లక్షల వరకు నగదు రహిత వైద్య సేవలు అందించే పథకం.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "Dr. NTR Vaidya Seva Trust, Govt of Andhra Pradesh",
    departmentTe: "డాక్టర్ ఎన్టీఆర్ వైద్య సేవ ట్రస్ట్, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    categories: ["health", "general-welfare"],
    targetBeneficiaries: [
      "Permanent AP residents holding valid White Rice Card / Aarogyasri / Vaidya Seva Health Card within state thresholds",
    ],
    targetBeneficiariesTe: [
      "చెల్లుబాటు అయ్యే తెల్ల రైస్ కార్డ్ లేదా వైద్య సేవ హెల్త్ కార్డ్ కలిగిన ఆంధ్రప్రదేశ్ కుటుంబాలు",
    ],
    eligibilityCriteria: [
      "Permanent AP resident holding a White Rice Card or Vaidya Seva Health Card.",
      "Published state thresholds include annual family income below ₹5 lakh, wet land < 12 acres / dry land < 35 acres (combined < 35 acres), and municipal property area < 3,000 sft / vehicle limits.",
    ],
    eligibilityCriteriaTe: [
      "ఆంధ్రప్రదేశ్ నివాసి అయి ఉండి తెల్ల రైస్ కార్డ్ లేదా వైద్య సేవ కార్డు కలిగి ఉండాలి.",
      "రాష్ట్ర నిబంధనలు: వార్షిక ఆదాయం ₹5 లక్షల లోపు, మాగాణి < 12 ఎకరాలు / మెట్ట < 35 ఎకరాలు, మరియు ఇంటి విస్తీర్ణం/వాహన పరిమితులు వర్తిస్తాయి.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      incomeBands: ["low-under-3l", "ews-under-8l"],
    },
    benefits: [
      "Cashless medical & surgical treatment up to ₹25,00,000 per family per year across network hospitals (listed 3,257+ procedures).",
    ],
    benefitsTe: [
      "నెట్‌వర్క్ ఆసుపత్రుల్లో ఏటా కుటుంబానికి ₹25,00,000 వరకు నగదు రహిత వైద్య చికిత్స.",
    ],
    requiredDocuments: [
      { name: "White Rice Card / Vaidya Seva Health Card", nameTe: "తెల్ల రైస్ కార్డ్ / వైద్య సేవ కార్డ్" },
      { name: "Aadhaar Card of Patient & Family", nameTe: "రోగి & కుటుంబ సభ్యుల ఆధార్ కార్డులు", docSlug: "aadhaar-card" },
      { name: "Income Certificate (for new health card verification)", nameTe: "ఆదాయ ధృవీకరణ పత్రం", docSlug: "income-certificate" },
    ],
    applicationProcedure: [
      "Health Card Enrollment/Correction: Apply or verify Rice Card link at your Grama/Ward Sachivalayam.",
      "Hospital Care & Network Check: View empanelled hospitals & UHID guidelines on drntrvaidyaseva.ap.gov.in and contact Vaidya Mitra at the hospital desk.",
      "Beneficiary Status Check: Verify welfare card status via bm-sgsw.ap.gov.in.",
    ],
    applicationProcedureTe: [
      "హెల్త్ కార్డు నమోదు: గ్రామ/వార్డు సచివాలయం ద్వారా రైస్ కార్డు లింక్ & దరఖాస్తు చేయండి.",
      "ఆసుపత్రి సేవలు: drntrvaidyaseva.ap.gov.in లో నెట్‌వర్క్ ఆసుపత్రులను చూసి వైద్య మిత్రను సంప్రదించండి.",
      "లబ్ధిదారు స్థితి: bm-sgsw.ap.gov.in ద్వారా కార్డు స్థితి తనిఖీ చేయండి.",
    ],
    officialApplicationUrl: "https://bm-sgsw.ap.gov.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "Beneficiary & Rice Card Status Portal (GSWS)",
    actionPortalLabelTe: "లబ్ధిదారు & రైస్ కార్డ్ స్థితి పోర్టల్ (GSWS)",
    officialInformationUrl: "https://drntrvaidyaseva.ap.gov.in/",
    infoPortalLabel: "Dr. NTR Vaidya Seva Official Trust Portal",
    infoPortalLabelTe: "డాక్టర్ ఎన్టీఆర్ వైద్య సేవ అధికారిక ట్రస్ట్ పోర్టల్",
    officialPortalName: "Dr. NTR Vaidya Seva Trust (drntrvaidyaseva.ap.gov.in)",
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "Official Trust portal (drntrvaidyaseva.ap.gov.in) replaces earlier questionable URL; verify active health card status, exact covered procedures, and land/income exemptions at Sachivalayam or Vaidya Mitra.",
    verificationNoteTe:
      "అధికారిక ట్రస్ట్ పోర్టల్ (drntrvaidyaseva.ap.gov.in) చేర్చబడింది; యాక్టివ్ కార్డు స్థితి మరియు చికిత్స ప్యాకేజీలను సచివాలయం లేదా వైద్య మిత్ర వద్ద నిర్ధారించుకోండి.",
    keywords: ["ntr vaidya seva", "aarogyasri", "health", "25 lakh", "andhra pradesh", "hospital"],
  },
  {
    slug: "pmay-urban-2",
    name: "Pradhan Mantri Awas Yojana — Urban 2.0 (PMAY-U 2.0)",
    nameTe: "ప్రధానమంత్రి ఆవాస్ యోజన — పట్టణ 2.0 (PMAY-U 2.0)",
    description:
      "Ministry of Housing & Urban Affairs scheme supporting urban EWS, LIG, and MIG families (income up to ₹9 lakh) who do not own a pucca house via BLC, AHP, ARH, or Interest Subsidy (ISS).",
    descriptionTe:
      "పట్టణ ప్రాంతాల్లో పక్కా ఇల్లు లేని EWS, LIG మరియు MIG (₹9 లక్షల వరకు ఆదాయం) కుటుంబాలకు BLC/AHP/వడ్డీ రాయితీ (ISS) అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Ministry of Housing & Urban Affairs (MoHUA), Govt of India",
    departmentTe: "గృహ నిర్మాణ & పట్టణ వ్యవహారాల మంత్రిత్వ శాఖ (MoHUA)",
    categories: ["housing", "financial-assistance", "general-welfare"],
    targetBeneficiaries: [
      "Urban families in EWS (≤ ₹3L), LIG (₹3L–₹6L), and MIG (₹6L–₹9L) brackets who do not own a pucca house anywhere in India",
    ],
    targetBeneficiariesTe: [
      "పక్కా ఇల్లు లేని పట్టణ EWS (₹3L వరకు), LIG (₹3–₹6L), MIG (₹9L వరకు) కుటుంబాలు",
    ],
    eligibilityCriteria: [
      "Beneficiary family (husband, wife, unmarried children) must NOT own a pucca house anywhere in India.",
      "Income limits under PMAY-U 2.0: EWS up to ₹3 lakh; LIG ₹3 lakh–₹6 lakh; MIG up to ₹9 lakh (for ISS home loan subsidy). Note: Families earning ₹8L–₹9L qualify under MIG up to the ₹9L cap.",
      "No upper-age disqualification applies to adult household applicants; prior central housing subsidy recipients in the past 20 years are excluded.",
    ],
    eligibilityCriteriaTe: [
      "కుటుంబానికి దేశంలో ఎక్కడా పక్కా ఇల్లు ఉండకూడదు.",
      "ఆదాయ పరిమితులు: EWS ₹3 లక్షల వరకు, LIG ₹3–₹6 లక్షలు, MIG ₹9 లక్షల వరకు (ISS వడ్డీ రాయితీ కోసం).",
      "వయోజన దరఖాస్తుదారులకు గరిష్ట వయోపరిమితి లేదు; గత 20 ఏళ్ళలో ఇతర గృహ సబ్సిడీ పొంది ఉండకూడదు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      incomeBands: ["low-under-3l", "ews-under-8l", "above-8l"],
      migUpperCapNineLakh: true,
    },
    benefits: [
      "Financial assistance for Beneficiary-Led Construction (BLC), Affordable Housing in Partnership (AHP), or Affordable Rental Housing (ARH).",
      "Interest Subsidy Scheme (ISS): 4% interest subsidy on first ₹8 lakh loan (loan ≤ ₹25L, property ≤ ₹35L) up to ₹1.80 lakh DBT over 5 yearly installments.",
    ],
    benefitsTe: [
      "సొంత స్థలంలో నిర్మాణం (BLC), AHP మరియు అద్దె ఇళ్ళ (ARH) సహాయం.",
      "ISS వడ్డీ రాయితీ: మొదటి ₹8 లక్షల రుణంపై 4% వడ్డీ సబ్సిడీ (గరిష్టంగా ₹1.80 లక్షలు).",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card of Applicant & Family Members", nameTe: "దరఖాస్తుదారు & కుటుంబ ఆధార్ కార్డులు", docSlug: "aadhaar-card" },
      { name: "Income Certificate / EWS Certificate (EWS/LIG/MIG)", nameTe: "ఆదాయ / EWS ధృవీకరణ పత్రం", docSlug: "income-certificate" },
      { name: "Plot / Land Record (for BLC vertical)", nameTe: "స్థలం యాజమాన్య పత్రం (BLC కోసం)", docSlug: "land-records" },
      { name: "Urban Residence Proof", nameTe: "పట్టణ నివాస ఆధారం", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Visit pmaymis.gov.in -> PMAY-U 2.0 Unified Web Portal ('Apply for PMAY-U 2.0').",
      "Verify eligibility bracket (EWS/LIG/MIG), select vertical (BLC/AHP/ARH/ISS), and upload Aadhaar, income & land/loan records.",
      "Municipal ULB / Lending Institution verifies no-pucca-house status and approves sanction.",
    ],
    applicationProcedureTe: [
      "pmaymis.gov.in -> PMAY-U 2.0 పోర్టల్‌లో దరఖాస్తు చేయండి.",
      "మీ ఆదాయ వర్గం మరియు విభాగాన్ని (BLC/AHP/ARH/ISS) ఎంచుకుని ఆధార్ & ఆదాయ ఆధారాలు అప్‌లోడ్ చేయండి.",
      "మున్సిపల్ ULB / బ్యాంక్ ధృవీకరణ తర్వాత సహాయం మంజూరు అవుతుంది.",
    ],
    officialApplicationUrl: "https://pmaymis.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "PMAY-U 2.0 Online Application Portal",
    actionPortalLabelTe: "PMAY-U 2.0 ఆన్‌లైన్ దరఖాస్తు పోర్టల్",
    officialInformationUrl: "https://pmay-urban.gov.in/",
    infoPortalLabel: "Official PMAY-U Information Portal (MoHUA)",
    infoPortalLabelTe: "PMAY-U అధికారిక సమాచార పోర్టల్ (MoHUA)",
    officialPortalName: "PMAY-Urban Portal (MoHUA)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "EWS (≤ ₹3L), LIG (₹3–₹6L), MIG (≤ ₹9L), ISS 4% / ₹1.80L cap, and pmaymis.gov.in verified; if your income is in the ₹8L–₹9L band, verify exact ₹9L household ceiling directly on portal.",
    verificationNoteTe:
      "EWS/LIG/MIG (₹9 లక్షల వరకు) మరియు ₹1.80 లక్షల ISS వడ్డీ రాయితీ నిబంధనలు ధృవీకరించబడ్డాయి (₹8L–₹9L ఆదాయం గలవారు ₹9L గరిష్ట పరిమితిని సరిచూసుకోండి).",
    keywords: ["pmay urban", "pmay-u", "housing", "awas yojana", "iss", "mig", "ews", "lig"],
  },
  {
    slug: "pmay-gramin",
    name: "Pradhan Mantri Awaas Yojana — Gramin (PMAY-G)",
    nameTe: "ప్రధానమంత్రి ఆవాస్ యోజన — గ్రామీణ (PMAY-G)",
    description:
      "Ministry of Rural Development rural housing programme providing pucca house grants to rural houseless and kutcha-house households identified via SECC 2011 / Awaas+ and Gram Sabha vetting.",
    descriptionTe:
      "SECC 2011 / Awaas+ మరియు గ్రామసభ ద్వారా గుర్తించబడిన గ్రామీణ ఇల్లు లేని / కచ్చా ఇళ్ళ కుటుంబాలకు పక్కా ఇళ్ళ నిర్మాణ సహాయం అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Ministry of Rural Development (MoRD), Govt of India",
    departmentTe: "గ్రామీణాభివృద్ధి మంత్రిత్వ శాఖ (MoRD)",
    categories: ["housing", "financial-assistance", "general-welfare"],
    targetBeneficiaries: [
      "Rural houseless families and households living in zero/one/two-room kutcha houses included in SECC 2011 / Awaas+ waitlist & approved by Gram Sabha",
    ],
    targetBeneficiariesTe: [
      "SECC 2011 / Awaas+ జాబితాలో ఉండి గ్రామసభ ఆమోదించిన గ్రామీణ ఇల్లు లేని / కచ్చా ఇళ్ళ కుటుంబాలు",
    ],
    eligibilityCriteria: [
      "Important Selection Process: Beneficiaries are NOT chosen via open self-service online applications — households are identified through **SECC 2011 / Awaas+ housing deprivation surveys** and verified by the **Gram Sabha**.",
      "Automatic exclusions apply for motorised 2/3/4-wheelers, mechanized agri equipment, Kisan Credit Card ≥ ₹50,000, government employees, or higher-income rural earners per Awaas+ rules.",
    ],
    eligibilityCriteriaTe: [
      "ముఖ్య గమనిక: ఇది సాధారణ ఆన్‌లైన్ దరఖాస్తు పథకం కాదు — **SECC 2011 / Awaas+ సర్వే** ద్వారా గుర్తించబడి **గ్రామసభ** ఆమోదించిన కుటుంబాలకు మాత్రమే వర్తిస్తుంది.",
      "మోటారు వాహనాలు, ప్రభుత్వ ఉద్యోగం లేదా మినహాయింపు ఆస్తులు ఉన్న కుటుంబాలు అర్హులు కారు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      incomeBands: ["low-under-3l"],
      seccOrListBasedSelection: true,
    },
    benefits: [
      "Unit assistance of ₹1,20,000 in plain areas (or ₹1,30,000 in hilly/difficult/NE states) to build a minimum 25 sq. metre pucca house.",
      "Additional ₹12,000 toilet construction aid under Swachh Bharat Mission-Gramin + 90–95 days unskilled wage employment under MGNREGS.",
    ],
    benefitsTe: [
      "మైదాన ప్రాంతాల్లో ₹1,20,000 (కొండ/ఈశాన్య ప్రాంతాల్లో ₹1,30,000) గృహ నిర్మాణ సహాయం.",
      "అదనంగా మరుగుదొడ్డి కోసం ₹12,000 (SBM-G) మరియు 90–95 రోజుల MGNREGS ఉపాధి వేతనాలు.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card & Consent", nameTe: "ఆధార్ కార్డ్", docSlug: "aadhaar-card" },
      { name: "MGNREGS Job Card Number", nameTe: "ఉపాధి హామీ (MGNREGS) జాబ్ కార్డ్" },
      { name: "SECC / Awaas+ Family ID & Bank Passbook", nameTe: "Awaas+ జాబితా వివరాలు & బ్యాంక్ ఖాతా" },
    ],
    applicationProcedure: [
      "Not an open public online form: Approach your Gram Panchayat / Village Secretariat to check whether your household is listed in SECC 2011 / Awaas+ permanent waitlist.",
      "Track sanctioned waitlist, installment releases, and AwaasSoft inspection photos on pmayg.nic.in.",
    ],
    applicationProcedureTe: [
      "బహిరంగ ఆన్‌లైన్ దరఖాస్తు కాదు: SECC / Awaas+ జాబితాలో మీ కుటుంబ పేరు ఉందో మీ గ్రామ పంచాయతీ / సచివాలయంలో తనిఖీ చేయండి.",
      "pmayg.nic.in లో మంజూరు జాబితా మరియు విడతల స్థితిని చూడండి.",
    ],
    officialApplicationUrl: "https://pmayg.nic.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "AwaasSoft Beneficiary List & Status Portal",
    actionPortalLabelTe: "AwaasSoft లబ్ధిదారుల జాబితా & స్థితి పోర్టల్",
    officialInformationUrl: "https://pmayg.nic.in/",
    infoPortalLabel: "Official PMAY-G Information Portal (MoRD)",
    infoPortalLabelTe: "PMAY-G అధికారిక సమాచార పోర్టల్ (MoRD)",
    officialPortalName: "PMAY-Gramin AwaasSoft Portal (pmayg.nic.in)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "₹1.20L / ₹1.30L grants, ₹12,000 SBM-G convergence, SECC/Awaas+ waitlist identification, and pmayg.nic.in confirmed; individual allotment requires Gram Sabha inclusion.",
    verificationNoteTe:
      "₹1.20L/₹1.30L సహాయం, ₹12,000 మరుగుదొడ్డి సహాయం మరియు SECC/Awaas+ ఎంపిక విధానం ధృవీకరించబడ్డాయి; గ్రామసభ జాబితాలో పేరు తప్పనిసరి.",
    keywords: ["pmay gramin", "pmay-g", "rural housing", "awaasoft", "kutcha house", "gram sabha"],
  },
  {
    slug: "pm-surya-ghar",
    name: "PM Surya Ghar: Muft Bijli Yojana (Rooftop Solar)",
    nameTe: "పీఎం సూర్య ఘర్: ముఫ్త్ బిజిలీ యోజన (రూఫ్‌టాప్ సోలార్)",
    description:
      "Central Government subsidy scheme helping residential households install rooftop solar panels for up to 300 free electricity units per month.",
    descriptionTe:
      "గృహ వినియోగదారులకు నెలకు 300 యూనిట్ల వరకు ఉచిత విద్యుత్ మరియు రూఫ్‌టాప్ సోలార్ సబ్సిడీ అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Ministry of New and Renewable Energy (MNRE), Govt of India",
    departmentTe: "నూతన & పునరుత్పాదక ఇంధన మంత్రిత్వ శాఖ (MNRE)",
    categories: ["housing", "financial-assistance", "general-welfare"],
    targetBeneficiaries: [
      "Indian residential homeowners with a suitable roof and an active grid-connected domestic electricity meter",
    ],
    targetBeneficiariesTe: [
      "సొంత పైకప్పు మరియు గృహ విద్యుత్ కనెక్షన్ కలిగిన భారతీయ గృహ యజమానులు",
    ],
    eligibilityCriteria: [
      "Must be an Indian citizen owning a residential house with suitable unshaded roof area.",
      "Must hold an active residential electricity connection with local DISCOM and not have availed prior central rooftop solar subsidy.",
    ],
    eligibilityCriteriaTe: [
      "సొంత ఇల్లు మరియు సరైన పైకప్పు స్థలం ఉన్న భారతీయ పౌరులై ఉండాలి.",
      "స్థానిక డిస్కమ్ గృహ విద్యుత్ కనెక్షన్ ఉండి, గతంలో సోలార్ సబ్సిడీ పొంది ఉండకూడదు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      incomeBands: ["low-under-3l", "ews-under-8l", "above-8l"],
    },
    benefits: [
      "Central subsidy: ₹30,000 (1 kW), ₹60,000 (2 kW), and ₹78,000 (3 kW or above, capped at 3 kW).",
      "Up to 300 free electricity units monthly + net-metering income from surplus power.",
    ],
    benefitsTe: [
      "కేంద్ర సబ్సిడీ: 1 kW కు ₹30,000; 2 kW కు ₹60,000; 3 kW లేదా అంతకంటే ఎక్కువకు ₹78,000.",
      "నెలకు 300 యూనిట్ల వరకు ఉచిత విద్యుత్ మరియు నెట్-మీటరింగ్ ప్రయోజనం.",
    ],
    requiredDocuments: [
      { name: "Electricity Consumer Bill (Latest)", nameTe: "తాజా కరెంట్ బిల్లు" },
      { name: "Aadhaar Card & Bank Account Details", nameTe: "ఆధార్ కార్డ్ & బ్యాంక్ ఖాతా", docSlug: "aadhaar-card" },
      { name: "Property Ownership / House Proof", nameTe: "ఇంటి యాజమాన్య ఆధారం", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Register on pmsuryaghar.gov.in by selecting your State, DISCOM, and Consumer Number.",
      "Apply for Rooftop Solar -> obtain DISCOM feasibility approval -> install via registered vendor -> receive DBT subsidy post inspection.",
    ],
    applicationProcedureTe: [
      "pmsuryaghar.gov.in లో రాష్ట్రం, డిస్కమ్ & కన్స్యూమర్ నంబర్‌తో నమోదు చేసుకోండి.",
      "డిస్కమ్ ఆమోదం తర్వాత అధీకృత వెండర్ ద్వారా సోలార్ ఏర్పాటు చేసుకుంటే DBT సబ్సిడీ జమ అవుతుంది.",
    ],
    officialApplicationUrl: "https://pmsuryaghar.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "PM Surya Ghar Online Application Portal",
    actionPortalLabelTe: "PM సూర్య ఘర్ ఆన్‌లైన్ దరఖాస్తు పోర్టల్",
    officialInformationUrl: "https://pmsuryaghar.gov.in/",
    infoPortalLabel: "Official MNRE Scheme Guidelines Portal",
    infoPortalLabelTe: "MNRE అధికారిక పథకం సమాచారం",
    officialPortalName: "PM Surya Ghar Portal (MNRE)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote: "Official MNRE ₹30,000–₹78,000 subsidy slabs and portal steps confirmed.",
    verificationNoteTe: "MNRE అధికారిక ₹30,000–₹78,000 సబ్సిడీ శ్లాబులు మరియు పోర్టల్ విధానం ధృవీకరించబడ్డాయి.",
    keywords: ["surya ghar", "solar", "electricity", "rooftop solar", "78000", "housing"],
  },
  {
    slug: "pmmvy",
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    nameTe: "ప్రధానమంత్రి మాతృ వందన యోజన (PMMVY)",
    description:
      "Central maternity benefit DBT scheme supporting pregnant women and lactating mothers aged 19+ for nutrition and wage-loss compensation.",
    descriptionTe:
      "19 ఏళ్లు నిండిన గర్భిణీ స్త్రీలకు మరియు బాలింతలకు పోషకాహారం & వేతన నష్ట పరిహారంగా ఆర్థిక సహాయం అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Ministry of Women and Child Development (MWCD)",
    departmentTe: "మహిళా & శిశు అభివృద్ధి మంత్రిత్వ శాఖ",
    categories: ["women", "health", "financial-assistance"],
    targetBeneficiaries: [
      "Pregnant women & lactating mothers aged 19+ for first living child (and second child if a girl under PMMVY 2.0)",
    ],
    targetBeneficiariesTe: [
      "మొదటి బిడ్డ కోసం మరియు రెండవ బిడ్డ ఆడపిల్ల అయితే 19+ వయస్సు గర్భిణీ స్త్రీలు & బాలింతలు",
    ],
    eligibilityCriteria: [
      "Mother must be 19 years or older and meet one of the prescribed disadvantaged categories (BPL, SC/ST, e-Shram, MGNREGA, PM-JAY, or annual family income < ₹8 lakh).",
      "Regular central/state government or PSU employees receiving paid maternity benefits are excluded.",
    ],
    eligibilityCriteriaTe: [
      "తల్లి వయస్సు కనీసం 19 సంవత్సరాలు ఉండి, నిర్దిష్ట సామాజిక/ఆర్థిక వర్గంలో (లేదా ₹8 లక్షల లోపు ఆదాయం) ఉండాలి.",
      "ప్రభుత్వ/PSU ఉద్యోగులకు వర్తించదు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40"],
      womenOrGirlFocused: true,
      incomeBands: ["low-under-3l", "ews-under-8l"],
    },
    benefits: [
      "₹5,000 in DBT installments for the first living child; ₹6,000 in a single installment if the second child is a girl.",
    ],
    benefitsTe: [
      "మొదటి బిడ్డకు ₹5,000 విడతల వారీగా DBT సహాయం; రెండవ బిడ్డ ఆడపిల్ల అయితే ₹6,000 సహాయం.",
    ],
    requiredDocuments: [
      { name: "MCP (Mother & Child Protection) Card", nameTe: "MCP కార్డు" },
      { name: "Aadhaar Card & Aadhaar-linked Bank/Post Office Account", nameTe: "ఆధార్ కార్డ్ & బ్యాంక్ ఖాతా", docSlug: "aadhaar-card" },
      { name: "Eligibility Category / Income Proof (< ₹8 Lakh)", nameTe: "ఆదాయ / కేటగిరీ ధృవీకరణ పత్రం", docSlug: "income-certificate" },
      { name: "Child Birth Certificate (final milestone)", nameTe: "శిశువు జనన ధృవీకరణ పత్రం", docSlug: "birth-certificate" },
    ],
    applicationProcedure: [
      "Register pregnancy at your local Anganwadi Centre / ASHA worker or citizen-assisted via pmmvy.wcd.gov.in.",
      "Complete ANC check-up & child immunization milestones to trigger DBT installments.",
    ],
    applicationProcedureTe: [
      "సమీప అంగన్‌వాడీ కేంద్రం లేదా pmmvy.wcd.gov.in పోర్టల్ ద్వారా నమోదు చేసుకోండి.",
      "ఆరోగ్య పరీక్షలు మరియు టీకాల దశలు పూర్తయ్యాక DBT నిధులు జమ అవుతాయి.",
    ],
    officialApplicationUrl: "https://pmmvy.wcd.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "PMMVY Citizen & Field Portal",
    actionPortalLabelTe: "PMMVY పౌర నమోదు పోర్టల్",
    officialInformationUrl: "https://wcd.gov.in/",
    infoPortalLabel: "Ministry of WCD Official Portal",
    infoPortalLabelTe: "మహిళా & శిశు అభివృద్ధి శాఖ పోర్టల్",
    officialPortalName: "PMMVY Portal (Ministry of WCD)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote: "₹5,000 / ₹6,000 maternity benefit norms and PMMVY 2.0 eligibility confirmed.",
    verificationNoteTe: "₹5,000 / ₹6,000 మాతృత్వ సహాయ నిబంధనలు ధృవీకరించబడ్డాయి.",
    keywords: ["pmmvy", "maternity", "pregnant women", "mother", "women", "5000", "6000"],
  },
  {
    slug: "sukanya-samriddhi",
    name: "Sukanya Samriddhi Yojana (Girl Child Savings Scheme)",
    nameTe: "సుకన్య సమృద్ధి యోజన (బాలికల పొదుపు పథకం)",
    description:
      "Central small-savings scheme for a girl child under 10 years offering tax-free EEE returns; accounts are opened offline through authorised Post Office or commercial bank branches (not online on NSI).",
    descriptionTe:
      "10 సంవత్సరాల లోపు బాలికల కోసం పన్ను రహిత పొదుపు పథకం; ఖాతాలను ఇండియా పోస్ట్ లేదా అధీకృత బ్యాంకు శాఖల్లోనే తెరవాలి.",
    governmentLevel: "Central",
    department: "Ministry of Finance (National Savings Institute / India Post & Authorised Banks)",
    departmentTe: "ఆర్థిక మంత్రిత్వ శాఖ / ఇండియా పోస్ట్ & అధీకృత బ్యాంకులు",
    categories: ["women", "education", "financial-assistance"],
    targetBeneficiaries: [
      "Girl child below 10 years of age (resident Indian citizen) — account opened by parent or legal guardian of any adult age (including ages 18–25)",
    ],
    targetBeneficiariesTe: [
      "10 సంవత్సరాల లోపు వయస్సు గల భారతీయ బాలిక — తల్లిదండ్రులు లేదా సంరక్షకులు (18+ ఏ వయస్సు వారైనా) ఖాతా తెరవవచ్చు",
    ],
    eligibilityCriteria: [
      "Girl child must be a resident Indian citizen below **10 years of age** at account opening (mandatory rule applies to the child, NOT excluding young parents aged 18–25).",
      "Maximum 2 accounts per family (exceptions permitted for twins/triplets).",
      "Account Opening Channel: Physical visit to an India Post Office or authorized Public/Private Bank branch is required (the NSI site is informational only, not an online account-opening portal).",
    ],
    eligibilityCriteriaTe: [
      "ఖాతా తెరిచే సమయంలో **బాలిక వయస్సు 10 సంవత్సరాల లోపు** ఉండాలి (18–25 ఏళ్ళ తల్లిదండ్రులకు ఎటువంటి మినహాయింపు లేదు — వారు కూడా ఖాతా తెరవవచ్చు).",
      "కుటుంబంలో గరిష్టంగా ఇద్దరు బాలికలకు అనుమతి (కవలలకు మినహాయింపు).",
      "ఖాతా తెరవడానికి ఇండియా పోస్ట్ లేదా బ్యాంకు శాఖను ప్రత్యక్షంగా సందర్శించాలి (NSI వెబ్‌సైట్ కేవలం సమాచార పోర్టల్ మాత్రమే).",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["under-18", "18-25", "26-40", "41-59", "60-69", "70-plus"],
      womenOrGirlFocused: true,
      incomeBands: ["low-under-3l", "ews-under-8l", "above-8l"],
    },
    benefits: [
      "Government-backed interest rate (quarterly notified by Ministry of Finance) with Section 80C EEE tax exemption up to ₹1.5 lakh/yr.",
      "Minimum deposit ₹250/year (max ₹1.5 lakh/year); matures at 21 years from opening (50% partial withdrawal permitted at age 18 / 10th pass for education).",
    ],
    benefitsTe: [
      "ప్రభుత్వ హామీతో కూడిన వడ్డీ మరియు సెక్షన్ 80C పన్ను మినహాయింపు (ఏటా ₹1.5 లక్షల వరకు).",
      "కనీస డిపాజిట్ ₹250/సంవత్సరం; 18 ఏళ్ళు లేదా 10వ తరగతి తర్వాత 50% విత్‌డ్రా సౌకర్యం.",
    ],
    requiredDocuments: [
      { name: "Girl Child Birth Certificate (Mandatory for <10 age proof)", nameTe: "బాలిక జనన ధృవీకరణ పత్రం", docSlug: "birth-certificate" },
      { name: "Parent / Guardian Aadhaar & PAN Card", nameTe: "తల్లిదండ్రుల ఆధార్ & పాన్ కార్డ్", docSlug: "aadhaar-card" },
      { name: "Parent / Guardian Address Proof", nameTe: "చిరునామా ఆధారం", docSlug: "residence-certificate" },
    ],
    applicationProcedure: [
      "Download form/guidelines from indiapost.gov.in or collect at a Post Office / Authorized Bank.",
      "Submit completed SSA Account Opening Form in person with Girl Child's Birth Certificate, Guardian KYC, and initial deposit (min ₹250).",
    ],
    applicationProcedureTe: [
      "indiapost.gov.in నుండి ఫారం డౌన్‌లోడ్ చేసుకోండి లేదా పోస్టాఫీసు/బ్యాంక్ నుండి తీసుకోండి.",
      "బాలిక జనన పత్రం, తల్లిదండ్రుల KYC మరియు కనీస ₹250 డిపాజిట్‌తో శాఖలో ఖాతా తెరవండి.",
    ],
    officialApplicationUrl: "https://www.indiapost.gov.in/",
    actionPortalRole: "branch-registration",
    actionPortalLabel: "India Post Forms & Branch Info (Offline Opening)",
    actionPortalLabelTe: "ఇండియా పోస్ట్ ఫారాలు & శాఖ సమాచారం (ఆఫ్‌లైన్ నమోదు)",
    officialInformationUrl: "https://www.nsiindia.gov.in/",
    infoPortalLabel: "National Savings Institute Official Rules",
    infoPortalLabelTe: "నేషనల్ సేవింగ్స్ ఇన్‌స్టిట్యూట్ అధికారిక నియమాలు",
    officialPortalName: "India Post & National Savings Institute",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "Girl child < 10 rule, ₹250–₹1.5L limit, and branch-only account opening confirmed; check latest quarterly interest rate directly on nsiindia.gov.in or indiapost.gov.in.",
    verificationNoteTe:
      "బాలిక < 10 ఏళ్ళ నిబంధన, ₹250–₹1.5L పరిమితి మరియు శాఖ ద్వారా ఖాతా తెరవడం ధృవీకరించబడ్డాయి; ప్రస్తుత వడ్డీ రేటును nsiindia.gov.in లో చూడండి.",
    keywords: ["sukanya samriddhi", "girl child", "savings", "women", "education", "india post"],
  },
  {
    slug: "ap-deepam-2",
    name: "AP Deepam 2.0 Scheme (Free LPG Cylinders)",
    nameTe: "AP దీపం 2.0 పథకం (ఉచిత గ్యాస్ సిలిండర్లు)",
    description:
      "Andhra Pradesh subsidy reimbursement scheme providing eligible adult female White Rice Card holders 3 free domestic LPG cylinder refills per year across three 4-month blocks.",
    descriptionTe:
      "అర్హులైన ఆంధ్రప్రదేశ్ మహిళా తెల్ల రైస్ కార్డ్ దారులకు ఏటా 3 ఉచిత వంట గ్యాస్ సిలిండర్ల సబ్సిడీని అందించే పథకం.",
    governmentLevel: "State",
    stateName: "Andhra Pradesh",
    stateNameTe: "ఆంధ్రప్రదేశ్",
    department: "Civil Supplies & GSWS Dept, Govt of AP (Coordinated with IOCL / BPCL / HPCL)",
    departmentTe: "పౌర సరఫరాల & GSWS శాఖ, ఆంధ్రప్రదేశ్ (IOCL / BPCL / HPCL సమన్వయంతో)",
    categories: ["women", "general-welfare", "financial-assistance"],
    targetBeneficiaries: [
      "Adult female permanent residents of Andhra Pradesh (aged 18+) holding a valid White Rice Card and an active domestic LPG connection in their name (1 connection per household)",
    ],
    targetBeneficiariesTe: [
      "ఆంధ్రప్రదేశ్‌లో 18+ వయస్సు ఉండి తెల్ల రైస్ కార్డ్ మరియు స్వంత పేరుపై గ్యాస్ కనెక్షన్ కలిగిన మహిళా నివాసితులు (కుటుంబంలో 1 కనెక్షన్‌కు)",
    ],
    eligibilityCriteria: [
      "Applicant must be an **adult female resident of AP aged 18+**, holding a valid **White Rice Card**, with an active domestic LPG connection **registered in the woman applicant's name** and Oil Marketing Company Aadhaar/NPCI e-KYC completed.",
      "Not every household automatically qualifies: households without a female-named LPG connection, valid White Rice Card, or completed OMC e-KYC do not receive automated DBT refunds.",
    ],
    eligibilityCriteriaTe: [
      "దరఖాస్తుదారు **18+ వయస్సు గల AP మహిళా నివాసి** అయి ఉండాలి, **తెల్ల రైస్ కార్డ్** కలిగి ఉండాలి మరియు ఆమె పేరుపై యాక్టివ్ గ్యాస్ కనెక్షన్ + e-KYC ఉండాలి.",
      "అన్ని కుటుంబాలు స్వయంచాలకంగా అర్హత పొందవు — మహిళ పేరుపై కనెక్షన్ మరియు రైస్ కార్డ్ తప్పనిసరి.",
    ],
    eligibilityRules: {
      states: ["Andhra Pradesh"],
      ageBands: ["18-25", "26-40", "41-59", "60-69", "70-plus"],
      womenOrGirlFocused: true,
      requiresAdultFemaleLpgHolder: true,
      incomeBands: ["low-under-3l"],
    },
    benefits: [
      "3 free 14.2 kg LPG refills/year (1 per 4-month block: Apr–Jul, Aug–Nov, Dec–Mar) refunded via DBT after paying delivery price upfront.",
    ],
    benefitsTe: [
      "ఏటా 3 ఉచిత 14.2 కిలోల సిలిండర్లు (ప్రతి 4 నెలల బ్లాక్‌కు 1 చొప్పున డెలివరీ తర్వాత బ్యాంక్ ఖాతాలోకి రీఫండ్).",
    ],
    requiredDocuments: [
      { name: "AP White Rice Card", nameTe: "AP తెల్ల రైస్ కార్డ్", docSlug: "residence-certificate" },
      { name: "Woman Applicant Aadhaar Card & Bank Passbook", nameTe: "మహిళ ఆధార్ కార్డ్ & బ్యాంక్ పాస్‌బుక్", docSlug: "aadhaar-card" },
      { name: "Active LPG Consumer Connection Book (IOCL/BPCL/HPCL)", nameTe: "యాక్టివ్ గ్యాస్ కనెక్షన్ పాస్‌బుక్" },
    ],
    applicationProcedure: [
      "LPG Booking (Separate Process): Book your refill normally via your LPG provider — Indane (cx.indianoil.in), Bharat Gas (my.ebharatgas.com), HP Gas (myhpgas.in), or consolidated mylpg.in.",
      "Beneficiary Status Check (Separate Portal): Enter your White Rice Card number under 'Deepam 2.0 Status Check' at bm-sgsw.ap.gov.in to confirm LPG mapping & DBT subsidy status.",
    ],
    applicationProcedureTe: [
      "గ్యాస్ బుకింగ్ (ప్రత్యేక విధానం): మీ గ్యాస్ కంపెనీ పోర్టల్ (Indane, Bharat Gas, HP Gas లేదా mylpg.in) ద్వారా సాధారణంగానే సిలిండర్ బుక్ చేయండి.",
      "లబ్ధిదారు స్థితి తనిఖీ: bm-sgsw.ap.gov.in లో 'Deepam 2.0 Status Check' ద్వారా రైస్ కార్డుతో మీ స్థితిని తనిఖీ చేయండి.",
    ],
    officialApplicationUrl: "https://bm-sgsw.ap.gov.in/",
    actionPortalRole: "beneficiary-status",
    actionPortalLabel: "Deepam 2.0 Beneficiary & Subsidy Status Portal",
    actionPortalLabelTe: "దీపం 2.0 లబ్ధిదారు & సబ్సిడీ స్థితి పోర్టల్",
    officialInformationUrl: "https://www.mylpg.in/",
    infoPortalLabel: "Consolidated Official LPG Portal (IOCL/BPCL/HPCL)",
    infoPortalLabelTe: "అధికారిక గ్యాస్ బుకింగ్ & సేవల పోర్టల్ (myLPG.in)",
    officialPortalName: "GSWS Deepam Portal & myLPG.in",
    additionalOfficialLinks: [
      { label: "Indane Gas Consumer Portal (IOCL)", labelTe: "ఇండేన్ గ్యాస్ (IOCL) పోర్టల్", url: "https://cx.indianoil.in/" },
      { label: "Bharat Gas Consumer Portal (BPCL)", labelTe: "భారత్ గ్యాస్ (BPCL) పోర్టల్", url: "https://my.ebharatgas.com/" },
      { label: "HP Gas Consumer Portal (HPCL)", labelTe: "HP గ్యాస్ (HPCL) పోర్టల్", url: "https://myhpgas.in/" },
    ],
    lastVerified: null,
    verificationStatus: "requires-confirmation",
    verificationNote:
      "Adult female 18+ + White Rice Card + woman-named LPG rule, 4-month blocks, bm-sgsw.ap.gov.in status portal, and myLPG.in/OMC booking channels verified; individual household e-KYC & active block window must be checked before booking.",
    verificationNoteTe:
      "18+ మహిళా నివాసి + తెల్ల రైస్ కార్డ్ నిబంధన మరియు గ్యాస్ బుకింగ్ పోర్టల్స్ ధృవీకరించబడ్డాయి; బుకింగ్ ముందు e-KYC & బ్లాక్ గడువును bm-sgsw.ap.gov.in లో సరిచూసుకోండి.",
    keywords: ["deepam", "lpg", "gas cylinder", "women", "andhra pradesh", "welfare", "iocl", "bpcl", "hpcl"],
  },
  {
    slug: "pm-vishwakarma",
    name: "PM Vishwakarma Yojana (Artisans & Craftspeople)",
    nameTe: "పీఎం విశ్వకర్మ యోజన (చేతివృత్తిదారుల పథకం)",
    description:
      "Central Ministry of MSME scheme supporting traditional artisans across 18 trades with ID recognition, ₹500/day skill training, ₹15,000 toolkit grant, and 5% credit.",
    descriptionTe:
      "18 సంప్రదాయ చేతివృత్తుల వారికి గుర్తింపు, శిక్షణ భత్యం (రోజుకు ₹500), ₹15,000 టూల్‌కిట్ గ్రాంట్ మరియు 5% వడ్డీకే రుణాలు అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Ministry of Micro, Small and Medium Enterprises (MSME)",
    departmentTe: "సూక్ష్మ, చిన్న మరియు మధ్య తరహా పరిశ్రమల మంత్రిత్వ శాఖ (MSME)",
    categories: ["employment", "financial-assistance"],
    targetBeneficiaries: [
      "Self-employed artisans aged 18+ working with hands and tools in 18 traditional trades",
    ],
    targetBeneficiariesTe: [
      "18 సంప్రదాయ వృత్తులలో పనిచేసే 18+ వయస్సు స్వయం ఉపాధి చేతివృత్తిదారులు",
    ],
    eligibilityCriteria: [
      "Indian citizen aged 18+ working self-employed in one of the 18 listed traditional trades (one member per family).",
      "Must not have availed similar central/state credit schemes in last 5 years (govt employees & families excluded).",
    ],
    eligibilityCriteriaTe: [
      "18 ఏళ్ళు నిండి జాబితాలోని 18 వృత్తులలో స్వయం ఉపాధి పొందుతున్న భారతీయ పౌరులు (కుటుంబంలో ఒకరికి).",
      "గత 5 ఏళ్ళలో ఇతర ప్రభుత్వ స్వయం ఉపాధి రుణాలు పొంది ఉండకూడదు.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69"],
      occupations: ["artisan", "self-employed"],
      requiresStudent: false,
      incomeBands: ["low-under-3l", "ews-under-8l"],
    },
    benefits: [
      "PM Vishwakarma ID & Certificate + Basic Training (₹500/day stipend) + ₹15,000 Toolkit e-Voucher.",
      "Collateral-free credit up to ₹3 lakh (₹1L + ₹2L tranches) at 5% interest.",
    ],
    benefitsTe: [
      "విశ్వకర్మ ID, శిక్షణ భత్యం (రోజుకు ₹500) మరియు ₹15,000 టూల్‌కిట్ వోచర్.",
      "5% వడ్డీకే ₹3 లక్షల వరకు వ్యాపార రుణం.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card (CSC Biometric KYC)", nameTe: "ఆధార్ కార్డ్", docSlug: "aadhaar-card" },
      { name: "Ration Card / Family Details", nameTe: "రేషన్ కార్డ్", docSlug: "residence-certificate" },
      { name: "Active Bank Account Passbook", nameTe: "బ్యాంక్ పాస్‌బుక్" },
    ],
    applicationProcedure: [
      "Register biometric application via CSC or Grama Sachivalayam on pmvishwakarma.gov.in.",
      "Complete 3-tier Panchayat/ULB, District, and Screening Committee verification.",
    ],
    applicationProcedureTe: [
      "CSC లేదా సచివాలయంలో pmvishwakarma.gov.in ద్వారా బయోమెట్రిక్ నమోదు చేయండి.",
      "మూడు అంచెల కమిటీ ధృవీకరణ తర్వాత శిక్షణ మరియు ప్రయోజనాలు అందుతాయి.",
    ],
    officialApplicationUrl: "https://pmvishwakarma.gov.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "PM Vishwakarma Registration Portal (via CSC)",
    actionPortalLabelTe: "PM విశ్వకర్మ నమోదు పోర్టల్ (CSC ద్వారా)",
    officialInformationUrl: "https://pmvishwakarma.gov.in/",
    infoPortalLabel: "Official MSME Scheme Information Portal",
    infoPortalLabelTe: "MSME అధికారిక పథకం సమాచారం",
    officialPortalName: "PM Vishwakarma Portal (MSME)",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote: "18 trades, ₹500/day stipend, ₹15,000 toolkit grant, and ₹3L 5% credit structure confirmed.",
    verificationNoteTe: "18 వృత్తులు, ₹500/రోజు భత్యం, ₹15,000 టూల్‌కిట్ మరియు ₹3 లక్షల రుణ నిబంధనలు ధృవీకరించబడ్డాయి.",
    keywords: ["vishwakarma", "artisan", "craftsman", "toolkit", "15000", "employment", "tailor", "carpenter"],
  },
  {
    slug: "pm-mudra-yojana",
    name: "Pradhan Mantri MUDRA Yojana (PMMY Micro-Business Loans)",
    nameTe: "ప్రధానమంత్రి ముద్రా యోజన (PMMY సూక్ష్మ వ్యాపార రుణాలు)",
    description:
      "Central credit scheme providing collateral-free micro-enterprise loans up to ₹20 lakh (Shishu, Kishor, Tarun & Tarun Plus) via banks and JanSamarth.",
    descriptionTe:
      "చిన్న వ్యాపారులకు పూచీకత్తు లేకుండా ₹20 లక్షల వరకు వ్యాపార రుణాలు అందించే కేంద్ర పథకం.",
    governmentLevel: "Central",
    department: "Department of Financial Services, Ministry of Finance (via JanSamarth)",
    departmentTe: "ఆర్థిక సేవల విభాగం, ఆర్థిక మంత్రిత్వ శాఖ",
    categories: ["employment", "financial-assistance"],
    targetBeneficiaries: [
      "Non-corporate, non-farm micro/small enterprises and allied agricultural business owners aged 18+",
    ],
    targetBeneficiariesTe: [
      "18+ వయస్సు గల చిన్న వ్యాపారులు, తయారీ మరియు సేవా రంగ సంస్థలు",
    ],
    eligibilityCriteria: [
      "Indian citizen aged 18+ with a viable income-generating enterprise plan and clean credit/non-defaulter history.",
      "Tarun Plus (₹10L–₹20L) applies only to entrepreneurs who successfully repaid an earlier Tarun loan.",
    ],
    eligibilityCriteriaTe: [
      "18 ఏళ్ళు నిండి వ్యాపార ప్రణాళిక కలిగి ఏ బ్యాంకులోనూ బకాయిలు లేని భారతీయ పౌరులు.",
      "Tarun Plus గత Tarun రుణం తీర్చిన వారికే వర్తిస్తుంది.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40", "41-59", "60-69"],
      occupations: ["self-employed", "artisan", "unemployed"],
      requiresStudent: false,
      incomeBands: ["low-under-3l", "ews-under-8l", "above-8l"],
    },
    benefits: [
      "Collateral-free loans: Shishu (≤ ₹50,000), Kishor (₹50,001–₹5L), Tarun (₹5L–₹10L), and Tarun Plus (₹10L–₹20L).",
    ],
    benefitsTe: [
      "పూచీకత్తు లేని రుణాలు: శిశు (₹50k), కిశోర్ (₹5L), తరుణ్ (₹10L), తరుణ్ ప్లస్ (₹20L).",
    ],
    requiredDocuments: [
      { name: "PAN Card & Aadhaar Card (KYC)", nameTe: "పాన్ & ఆధార్ కార్డ్", docSlug: "pan-card" },
      { name: "Business Address & Activity Proof / Quotations", nameTe: "వ్యాపార ఆధార పత్రాలు", docSlug: "residence-certificate" },
      { name: "Last 6 Months Bank Statement", nameTe: "గత 6 నెలల బ్యాంక్ స్టేట్‌మెంట్" },
    ],
    applicationProcedure: [
      "Apply online via jansamarth.in (PMMY Business Activity Loan) or at a participating Public/Private Bank branch.",
      "Compare lender offers and complete branch appraisal.",
    ],
    applicationProcedureTe: [
      "jansamarth.in లో ఆన్‌లైన్ దరఖాస్తు చేయండి లేదా మీ బ్యాంక్ శాఖను సంప్రదించండి.",
      "బ్యాంక్ పరిశీలన అనంతరం రుణం మంజూరు అవుతుంది.",
    ],
    officialApplicationUrl: "https://www.jansamarth.in/",
    actionPortalRole: "online-application",
    actionPortalLabel: "JanSamarth Online Loan Application Portal",
    actionPortalLabelTe: "JanSamarth ఆన్‌లైన్ రుణ దరఖాస్తు పోర్టల్",
    officialInformationUrl: "https://www.mudra.org.in/",
    infoPortalLabel: "Official MUDRA Scheme Portal",
    infoPortalLabelTe: "అధికారిక MUDRA సమాచార పోర్టల్",
    officialPortalName: "JanSamarth & MUDRA Portal",
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote: "Shishu/Kishor/Tarun/Tarun Plus tiers and JanSamarth portal confirmed; interest rate & credit sanction depend on bank underwriting.",
    verificationNoteTe: "రుణ శ్లాబులు మరియు JanSamarth పోర్టల్ ధృవీకరించబడ్డాయి; వడ్డీ రేటు మరియు ఆమోదం బ్యాంక్ పరిశీలనపై ఆధారపడి ఉంటాయి.",
    keywords: ["mudra", "pmmy", "business loan", "self employment", "shishu", "kishor", "tarun", "jansamarth"],
  },
  {
    slug: "atal-pension-yojana",
    name: "Atal Pension Yojana (APY Guaranteed Pension)",
    nameTe: "అటల్ పెన్షన్ యోజన (APY గ్యారంటీ పెన్షన్)",
    description:
      "PFRDA-regulated guaranteed monthly pension scheme (₹1,000–₹5,000/month after age 60) open to non-taxpaying Indian citizens aged 18–40, administered on the Protean CRA portal.",
    descriptionTe:
      "ఆదాయపు పన్ను చెల్లించని 18–40 ఏళ్ళ పౌరులకు 60 ఏళ్ళ తర్వాత నెలకు ₹1,000–₹5,000 హామీ పెన్షన్ అందించే PFRDA పథకం.",
    governmentLevel: "Central",
    department: "Pension Fund Regulatory & Development Authority (PFRDA) / Protean CRA",
    departmentTe: "PFRDA / Protean CRA (భారత ప్రభుత్వం)",
    categories: ["senior-citizen", "general-welfare", "financial-assistance"],
    targetBeneficiaries: [
      "Unorganized sector workers & Indian citizens aged 18–40 years who are NOT income tax payers",
    ],
    targetBeneficiariesTe: [
      "ఆదాయపు పన్ను చెల్లించని 18–40 ఏళ్ళ మధ్య ఉన్న భారతీయ పౌరులు",
    ],
    eligibilityCriteria: [
      "Indian citizen aged **18 to 40 years** with an active savings bank or Post Office account.",
      "Since October 1, 2022, **Income Tax payers are strictly NOT eligible** to open a new APY account.",
    ],
    eligibilityCriteriaTe: [
      "18 నుండి 40 సంవత్సరాల మధ్య వయస్సు కలిగి సేవింగ్స్ ఖాతా ఉండాలి.",
      "అక్టోబర్ 1, 2022 నుండి **ఆదాయపు పన్ను చెల్లింపుదారులు కొత్త APY ఖాతా తెరవడానికి అనర్హులు**.",
    ],
    eligibilityRules: {
      states: "all",
      ageBands: ["18-25", "26-40"],
      occupations: ["artisan", "self-employed", "farmer", "homemaker", "unemployed", "salaried"],
      requiresStudent: false,
      taxpayerExclusionApplies: true,
    },
    benefits: [
      "Guaranteed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after age 60, continuing to spouse and returning corpus to nominee.",
    ],
    benefitsTe: [
      "60 ఏళ్ళ తర్వాత నెలకు ₹1,000 నుండి ₹5,000 వరకు హామీ పెన్షన్.",
    ],
    requiredDocuments: [
      { name: "Aadhaar Card & Active Mobile Number", nameTe: "ఆధార్ కార్డ్ & మొబైల్ నంబర్", docSlug: "aadhaar-card" },
      { name: "Savings Bank / Post Office Account", nameTe: "బ్యాంక్ / పోస్టాఫీసు సేవింగ్స్ ఖాతా" },
    ],
    applicationProcedure: [
      "Enroll online through your Bank net banking/app or visit your bank branch; view transaction statements, e-PRAN, and subscriber details at apy.nps-proteantech.in (migrated from legacy NSDL domains to Protean).",
      "Select pension slab (₹1,000–₹5,000) and confirm non-taxpayer declaration.",
    ],
    applicationProcedureTe: [
      "మీ బ్యాంక్ ద్వారా నమోదు చేసుకోండి; e-PRAN & స్టేట్‌మెంట్లను apy.nps-proteantech.in (కొత్త Protean పోర్టల్) లో చూడండి.",
      "పెన్షన్ స్లాబ్ ఎంచుకుని ఆదాయపు పన్ను చెల్లింపుదారు కాదని నిర్ధారించండి.",
    ],
    officialApplicationUrl: "https://apy.nps-proteantech.in/",
    actionPortalRole: "eligibility-and-application",
    actionPortalLabel: "Protean APY Subscriber & e-PRAN Portal",
    actionPortalLabelTe: "Protean APY చందాదారు & e-PRAN పోర్టల్",
    officialInformationUrl: "https://www.pfrda.org.in/",
    infoPortalLabel: "PFRDA Official Regulatory Portal",
    infoPortalLabelTe: "PFRDA అధికారిక నియంత్రణ పోర్టల్",
    officialPortalName: "Protean APY CRA & PFRDA",
    additionalOfficialLinks: [
      { label: "Protean CRA Information Portal", labelTe: "Protean CRA సమాచార పోర్టల్", url: "https://www.npscra.proteantech.in/" },
      { label: "JanSuraksha Portal", labelTe: "జనసురక్ష పోర్టల్", url: "https://jansuraksha.gov.in/" },
    ],
    lastVerified: "2026-12-10",
    verificationStatus: "verified",
    verificationNote:
      "Migrated from legacy NSDL URL to Protean CRA (apy.nps-proteantech.in) and PFRDA (pfrda.org.in); 18–40 age rule and non-taxpayer eligibility confirmed.",
    verificationNoteTe:
      "పాత NSDL URL బదులుగా Protean CRA (apy.nps-proteantech.in) మరియు PFRDA పోర్టల్ నవీకరించబడ్డాయి; 18–40 వయస్సు మరియు పన్ను చెల్లింపుదారుల మినహాయింపు ధృవీకరించబడ్డాయి.",
    keywords: ["atal pension", "apy", "pension", "retirement", "senior citizen", "5000", "protean", "pfrda"],
  },
];

export function getSchemeBySlug(slug: string): GovernmentScheme | undefined {
  return SCHEMES.find((s) => s.slug === slug);
}
