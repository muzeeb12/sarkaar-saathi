import { DocumentGuide } from "@/types/portal";
import { getDocumentSummaryBySlug } from "./documentSummaries";
import { DOCUMENTS_TE } from "./documentsTe";
import { DOCUMENTS_HI } from "./documentsHi";

const RAW_DOCUMENTS: Omit<
  DocumentGuide,
  | "nameHi"
  | "shortDescriptionHi"
  | "categoryLabelTe"
  | "categoryLabelHi"
  | "issuingAuthorityTe"
  | "issuingAuthorityHi"
>[] = [
  {
    slug: "income-certificate",
    name: "Income Certificate",
    nameTe: "ఆదాయ ధృవీకరణ పత్రం",
    shortDescription:
      "Official proof of annual family income issued by state revenue authorities for scholarships and welfare schemes.",
    shortDescriptionTe:
      "స్కాలర్‌షిప్‌లు మరియు సంక్షేమ పథకాల కోసం రాష్ట్ర రెవెన్యూ అధికారులు జారీ చేసే వార్షిక కుటుంబ ఆదాయ ధృవీకరణ పత్రం.",
    category: "income-financial",
    categoryLabel: "Income & Financial",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Mandal Revenue Officer (State Revenue Department)",
    officialPortalName: "AP MeeSeva / State e-District Portal",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "An Income Certificate is an official document issued by the State Revenue Department (typically through the Tahsildar or Mandal Revenue Officer) certifying the combined annual income of a citizen or their family from all sources such as salary, agriculture, business, or rent.",
    whyRequired: [
      "Applying for state and central educational scholarships and fee reimbursement schemes.",
      "Qualifying for EWS reservation or income-linked government welfare benefits.",
      "Availing subsidized healthcare, housing, or ration card category entitlements.",
      "Seeking fee concessions in universities, entrance exams, and government job applications.",
    ],
    whoIsEligible: [
      "Permanent residents or domiciled citizens of the respective state.",
      "Employed individuals, self-employed citizens, farmers, or dependent students applying via parents/guardians.",
      "Applicants whose household income details can be verified by local Revenue Inspector / VRO.",
    ],
    whereToApply: [
      "State MeeSeva / Grama & Ward Sachivalayam centres (Andhra Pradesh & Telangana).",
      "State e-District online portal (varies by state, e.g. edistrict.up.gov.in, sevasindhu.karnataka.gov.in).",
      "Mandal Revenue Office (MRO) / Tahsildar Office for field verification queries.",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "In several states, you can initiate or track the request via Citizen Portals / DigiLocker integration, while many citizens apply via an authorized MeeSeva / CSC / Sachivalayam kiosk for biometric/eKYC and Village Revenue Officer (VRO) field verification.",
    },
    requiredDocuments: [
      { name: "Duly filled Application Form / MeeSeva Request", isDemo: true },
      { name: "Identity Proof (Aadhaar Card / Voter ID / Passport)", note: "Standard KYC proof" },
      { name: "Address Proof (Ration Card / Electricity Bill / Aadhaar)", isDemo: true },
      { name: "Income Proof (Salary Slip / Form 16 / Employer Certificate or Self-Declaration)", isDemo: true },
      { name: "Ration Card / Family Member Details", isDemo: true },
      { name: "Passport-size Photograph", isDemo: true },
    ],
    originalsToCarry: [
      "Original Aadhaar Card (or primary photo ID) for verification at MeeSeva / Sachivalayam.",
      "Original Ration Card / Household Card.",
      "Original Salary Certificate / Agricultural Land Passbook (if applicable).",
    ],
    photocopyRequirements: {
      summary:
        "Demonstration guideline: Typically 1–2 self-attested photocopy sets of ID, address, and income proof are requested at offline counters. Exact copy counts vary by local office.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹50 (Demonstration Estimate)",
      note: "Sample user-charge range shown for prototype demonstration only. Statutory fees differ by state and service channel; verify on your state MeeSeva/e-District portal.",
      isDemo: true,
    },
    processingTime: {
      duration: "7 – 15 Working Days (Demonstration Estimate)",
      note: "Sample timeline shown for demonstration purposes. Actual SLA depends on VRO/RI field verification and state Citizen Charter.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Gather Income & Family Proofs",
        description:
          "Collect salary slips or self-declaration affidavit, ration card details, and address proof.",
      },
      {
        stepTitle: "Submit Application via Portal or MeeSeva",
        description:
          "Submit online on your state e-District portal or visit a nearby MeeSeva / Sachivalayam centre to upload documents and receive an application reference number.",
      },
      {
        stepTitle: "Revenue Field Verification",
        description:
          "The Village Revenue Officer (VRO) / Revenue Inspector verifies household income details.",
      },
      {
        stepTitle: "Tahsildar Approval & Download",
        description:
          "Once approved by the Tahsildar/MRO, download the digitally signed certificate via the official portal or DigiLocker.",
      },
    ],
    faqs: [
      {
        question: "How long is an Income Certificate valid?",
        answer:
          "Validity rules differ by state (often 6 months to 1 year or financial-year specific in demonstration cases). Always confirm validity rules with the institution requesting the certificate.",
      },
      {
        question: "Can students apply using their parent's income?",
        answer:
          "Yes, dependent students typically apply under their parent's or guardian's household income details.",
      },
      {
        question: "Can I obtain the certificate directly on Sarkaar Saathi?",
        answer:
          "No. Sarkaar Saathi is an independent informational prototype. You must apply through an official state portal or authorized MeeSeva/CSC centre.",
      },
    ],
  },
  {
    slug: "caste-certificate",
    name: "Caste Certificate",
    nameTe: "కుల ధృవీకరణ పత్రం",
    shortDescription:
      "Community certificate verifying SC, ST, BC, or OBC status for educational reservations and welfare benefits.",
    shortDescriptionTe:
      "విద్య, ఉద్యోగ రిజర్వేషన్లు మరియు సంక్షేమ ప్రయోజనాల కోసం SC, ST, BC లేదా OBC స్థితిని ధృవీకరించే పత్రం.",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (RDO)",
    officialPortalName: "AP MeeSeva / State e-District Portal",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Caste (Community) Certificate is an official government document certifying that a citizen belongs to a recognized Scheduled Caste (SC), Scheduled Tribe (ST), Backward Class (BC), or Other Backward Class (OBC) community as notified by the State or Central Government.",
    whyRequired: [
      "Availing reserved seats in schools, colleges, and professional entrance examinations (NEET, JEE, etc.).",
      "Applying for central and state public sector employment and age relaxations.",
      "Accessing targeted government scholarships, hostel facilities, and welfare grants.",
      "Applying for subsidized loans or entrepreneurship schemes.",
    ],
    whoIsEligible: [
      "Citizens belonging to a notified SC, ST, BC, or OBC community in their state of origin/domicile.",
      "Children applying based on paternal family lineage and prior community records.",
    ],
    whereToApply: [
      "Authorized MeeSeva / Grama & Ward Sachivalayam / CSC centres.",
      "State e-District or Backward Classes Welfare online portals.",
      "Mandal Revenue Office (MRO) / Tahsildar Office (or RDO for specific categories).",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "While initial registration or status tracking is available online in many states, community verification by local revenue officers and ancestral proof inspection generally require visiting a MeeSeva kiosk or revenue office.",
    },
    requiredDocuments: [
      { name: "Completed Caste Certificate Application Form", isDemo: true },
      { name: "Identity Proof (Aadhaar Card / School ID / Voter ID)" },
      { name: "Address & Residence Proof (Ration Card / Utility Bill)" },
      { name: "Parent's or Sibling's Existing Caste Certificate (if available)", isDemo: true },
      { name: "School Transfer Certificate (TC) / Study Certificate showing caste", isDemo: true },
      { name: "Self-Declaration / Affidavit regarding community", isDemo: true },
    ],
    originalsToCarry: [
      "Original Aadhaar Card and Ration Card.",
      "Original School Study / Transfer Certificate.",
      "Original Caste Certificate of father/paternal relative (if claiming via lineage).",
    ],
    photocopyRequirements: {
      summary:
        "Demonstration guideline: Carry 2 self-attested photocopy sets when submitting at MeeSeva or Sachivalayam counters. Confirm exact set requirements locally.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹45 (Demonstration Estimate)",
      note: "Sample service charge shown for demonstration only. Fee waivers or exact statutory charges vary by state portal.",
      isDemo: true,
    },
    processingTime: {
      duration: "15 – 30 Working Days (Demonstration Estimate)",
      note: "Sample processing window for demonstration. First-time applicants without prior family records may undergo detailed RDO/VRO enquiry.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Collect Lineage & School Records",
        description:
          "Obtain your school study certificate/TC and any existing caste certificate of a parent or paternal relative.",
      },
      {
        stepTitle: "Submit at MeeSeva / State Portal",
        description:
          "File the application under the Integrated Certificate / Community Certificate service and retain the acknowledgement slip.",
      },
      {
        stepTitle: "VRO / MRO Enquiry",
        description:
          "Local revenue officials verify community records, residence, and supporting affidavits.",
      },
      {
        stepTitle: "Approval & Digital Issuance",
        description:
          "Collect the signed certificate or download the digitally verifiable copy via MeeSeva / DigiLocker.",
      },
    ],
    faqs: [
      {
        question: "Does a Caste Certificate expire?",
        answer:
          "Permanent SC/ST/BC community certificates generally remain valid long-term, whereas OBC Non-Creamy Layer (NCL) status requires periodic income-based renewal. Confirm with your state rules.",
      },
      {
        question: "What is an Integrated Certificate in Andhra Pradesh / Telangana?",
        answer:
          "In AP and Telangana, MeeSeva issues an Integrated Certificate combining Caste, Nativity, and Date of Birth details in a single verified document.",
      },
    ],
  },
  {
    slug: "ews-certificate",
    name: "EWS Certificate",
    nameTe: "EWS ధృవీకరణ పత్రం",
    shortDescription:
      "Economically Weaker Section income & asset certificate for 10% reservation in education and central/state jobs.",
    shortDescriptionTe:
      "విద్య మరియు ఉద్యోగాలలో 10% రిజర్వేషన్ కోసం ఆర్థికంగా వెనుకబడిన వర్గాల (EWS) ధృవీకరణ పత్రం.",
    category: "caste-reservation",
    categoryLabel: "Caste & Reservation",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Tahsildar / Revenue Officer (Not below the rank of Tahsildar)",
    officialPortalName: "State MeeSeva / e-District Portal",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "An EWS (Economically Weaker Section) Certificate is an Income and Asset Certificate issued to General/Unreserved category citizens who meet the government's financial and property criteria for the 10% EWS reservation in central/state education and public employment.",
    whyRequired: [
      "Claiming 10% EWS reservation in UPSC, SSC, Banking, and State PSC examinations.",
      "Applying under EWS quota in central universities, IITs, NITs, and medical admissions (NEET).",
      "Accessing EWS-specific academic fee concessions where applicable.",
    ],
    whoIsEligible: [
      "Citizens not covered under SC, ST, or OBC (Central/State) reservation categories.",
      "Family gross annual income below the notified threshold (commonly ₹8 lakh per annum under Central Government criteria — verify latest official DoPT notifications).",
      "Must satisfy notified agricultural land, residential flat, and plot area ceilings.",
    ],
    whereToApply: [
      "MeeSeva / Grama & Ward Sachivalayam centres or State e-District portals.",
      "Mandal Revenue Office (MRO) / Tahsildar Office having jurisdiction over permanent residence.",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Application submission may be initiated online in select states, but asset/property verification and income assessment require revenue field verification.",
    },
    requiredDocuments: [
      { name: "EWS Application Form (Annexure-I format as per state/central guidelines)", isDemo: true },
      { name: "Aadhaar Card / PAN Card of Applicant & Parents" },
      { name: "Income Proof (Salary Slips / ITR / Form 16 / Income Certificate)", isDemo: true },
      { name: "Property / Agricultural Land Holding Declaration or Passbook", isDemo: true },
      { name: "Ration Card & Residence Proof", isDemo: true },
      { name: "Self-Declaration Affidavit confirming non-SC/ST/OBC status", isDemo: true },
    ],
    originalsToCarry: [
      "Original Aadhaar, PAN, and Ration Card.",
      "Original Land Passbook / Property Tax Receipts (if owning property).",
      "Original Income Tax Returns (ITR) or Salary Certificates of family members.",
    ],
    photocopyRequirements: {
      summary:
        "Demonstration guideline: Keep 2 sets of self-attested copies of all family income and property proofs ready when visiting MeeSeva/MRO.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹50 (Demonstration Estimate)",
      note: "Sample demonstration fee only. Check official MeeSeva / state revenue fee schedules for exact charges.",
      isDemo: true,
    },
    processingTime: {
      duration: "10 – 21 Working Days (Demonstration Estimate)",
      note: "Demonstration timeline. Because EWS requires verifying both family income and immovable assets, processing depends on VRO/RI enquiry.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Verify Income & Asset Criteria",
        description:
          "Ensure your household income and land/flat dimensions fall within official EWS limits for the relevant financial year.",
      },
      {
        stepTitle: "Compile Family Asset & Income Proofs",
        description:
          "Gather ITRs, salary slips, property documents, and signed self-declaration.",
      },
      {
        stepTitle: "Submit Application at MeeSeva / Tahsildar",
        description:
          "Apply via state portal or MeeSeva counter and obtain the acknowledgement receipt.",
      },
      {
        stepTitle: "Field Verification & Certificate Issuance",
        description:
          "Revenue authorities inspect declarations and issue the valid-for-financial-year EWS Income & Asset Certificate.",
      },
    ],
    faqs: [
      {
        question: "For how long is an EWS Certificate valid?",
        answer:
          "EWS certificates are typically valid for a specific financial year (based on the prior financial year's income). Confirm the validity period specified in your exam or admission notification.",
      },
      {
        question: "Whose income is counted for EWS?",
        answer:
          "Under standard Central guidelines, family includes the applicant, parents, siblings below 18, spouse, and children below 18.",
      },
    ],
  },
  {
    slug: "birth-certificate",
    name: "Birth Certificate",
    nameTe: "జనన ధృవీకరణ పత్రం",
    shortDescription:
      "Vital civil registration record certifying date, time, and place of birth issued by municipal or panchayat registrars.",
    shortDescriptionTe:
      "పుట్టిన తేదీ, సమయం మరియు స్థలాన్ని ధృవీకరించే మున్సిపల్ లేదా పంచాయతీ జనన ధృవీకరణ పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Registrar of Births & Deaths (Municipal Corporation / Gram Panchayat)",
    officialPortalName: "Civil Registration System (CRS India)",
    officialUrl: "https://dc.crsorgi.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Birth Certificate is the foundational legal record of a person's birth, date of birth, parentage, and birthplace, issued under the Registration of Births and Deaths Act by local municipal corporations, municipalities, or Gram Panchayats.",
    whyRequired: [
      "Primary proof of age and date of birth for school admissions across India.",
      "Essential for applying for a Passport, Aadhaar (for children), and PAN Card.",
      "Required for claiming inheritance, insurance nominations, and visa/immigration documentation.",
      "Used to establish age eligibility for voting, driving licences, and senior citizen benefits.",
    ],
    whoIsEligible: [
      "Newborns registered within 21 days via hospital or family reporting.",
      "Unregistered births (delayed registration) subject to magistrate/registrar approval procedures.",
      "Parents or legal guardians applying on behalf of minors.",
    ],
    whereToApply: [
      "CRS India Portal (dc.crsorgi.gov.in) or State Municipal / Panchayat Birth Registration Portals.",
      "Local Municipal Corporation Office, Gram Panchayat, or MeeSeva / Sachivalayam centres.",
      "Hospital administration (for institutional births, hospitals typically forward initial birth reports).",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Downloading digitally signed certificates or submitting corrections/delayed applications can often be initiated online via CRS or state municipal portals, while delayed registrations require in-person verification.",
    },
    requiredDocuments: [
      { name: "Hospital Birth Discharge Summary / Medical Birth Report", note: "For institutional births" },
      { name: "Parent's Identity Proofs (Aadhaar / Voter ID / Passport)" },
      { name: "Parent's Marriage Certificate or Address Proof", isDemo: true },
      { name: "Affidavit / Non-Availability Certificate (only for delayed registration)", isDemo: true },
    ],
    originalsToCarry: [
      "Original Hospital Birth Slip / Discharge Summary.",
      "Original Aadhaar Cards of both parents.",
      "Original Address Proof / Ration Card.",
    ],
    photocopyRequirements: {
      summary:
        "Demonstration guideline: Keep 1–2 photocopies of hospital discharge summary and parent IDs for municipal or Sachivalayam submission.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Nominal / Late Fee for Delayed Registration (Demonstration Estimate)",
      note: "Registration within 21 days is typically free or minimal under the RBD Act; certified copy & delayed registration charges vary by municipality/state.",
      isDemo: true,
    },
    processingTime: {
      duration: "7 – 14 Working Days (Demonstration Estimate)",
      note: "Sample timeline for demonstration. Delayed registrations requiring RDO/Magistrate orders take longer.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Collect Hospital Birth Report",
        description:
          "Ensure the hospital records the child's birth and parents' names accurately on the discharge slip.",
      },
      {
        stepTitle: "Register Within 21 Days",
        description:
          "Submit details via the local Municipal / Gram Panchayat / CRS portal (or check if the hospital auto-reported it).",
      },
      {
        stepTitle: "Add Child's Name (if initially unnamed)",
        description:
          "Submit a name-inclusion request at the local registrar or MeeSeva centre once the child is named.",
      },
      {
        stepTitle: "Download or Collect Certificate",
        description:
          "Retrieve the digitally signed QR-verified Birth Certificate via CRS/state portal or DigiLocker.",
      },
    ],
    faqs: [
      {
        question: "What if the child's name was left blank at birth?",
        answer:
          "Parents can apply for child name inclusion through the local Registrar of Births & Deaths or state MeeSeva/municipal portal with parent IDs.",
      },
      {
        question: "Can I get a Birth Certificate if birth happened decades ago and was never registered?",
        answer:
          "Yes, via Delayed Registration procedures, which typically involve obtaining a Non-Availability Certificate (NAC) and an order from the concerned Revenue/Magistrate authority.",
      },
    ],
  },
  {
    slug: "aadhaar-card",
    name: "Aadhaar Card",
    nameTe: "ఆధార్ కార్డ్",
    shortDescription:
      "12-digit unique biometric and demographic identity number issued by UIDAI for residents of India.",
    shortDescriptionTe:
      "భారత నివాసితుల కోసం UIDAI జారీ చేసే 12-అంకెల ప్రత్యేక బయోమెట్రిక్ మరియు డెమోగ్రాఫిక్ గుర్తింపు సంఖ్య.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    mode: "Partially Online",
    popular: true,
    featuredDeepGuide: true,
    issuingAuthority: "Unique Identification Authority of India (UIDAI)",
    officialPortalName: "myAadhaar (UIDAI Official Portal)",
    officialUrl: "https://myaadhaar.uidai.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "Aadhaar is a 12-digit unique identity number issued by the Unique Identification Authority of India (UIDAI) to residents of India after verifying demographic and biometric (fingerprint and iris) data. It serves as a widely accepted proof of identity and address across banking, telecom, and public welfare services (note: Aadhaar is proof of identity/residence, not citizenship).",
    whyRequired: [
      "Opening bank accounts, linking PAN, and completing financial e-KYC.",
      "Receiving Direct Benefit Transfer (DBT) subsidies, pensions, and scholarships.",
      "Applying for Passport, Driving Licence, mobile SIMs, and state welfare schemes.",
      "Accessing DigiLocker and paperless e-Sign services.",
    ],
    whoIsEligible: [
      "Any resident of India (including newborns via Baal Aadhaar) who has resided in India for 182 days or more in the preceding 12 months (or as per UIDAI residency rules).",
    ],
    whereToApply: [
      "Authorized Aadhaar Seva Kendras (ASK), bank branches, post offices, and designated MeeSeva / CSC centres for new enrolment and biometric updates.",
      "myAadhaar online portal (myaadhaar.uidai.gov.in) for downloading e-Aadhaar, ordering PVC card, and eligible online address/document updates.",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "New Aadhaar enrolment, mobile number linking, photo updates, and mandatory child biometric updates (ages 5 & 15) must be done in person at an Aadhaar Seva Kendra. Downloading e-Aadhaar and certain address updates work online if mobile is linked.",
    },
    requiredDocuments: [
      { name: "Proof of Identity (PoI) — e.g. Passport, PAN Card, Voter ID" },
      { name: "Proof of Address (PoA) — e.g. Utility Bill, Bank Passbook, Ration Card" },
      { name: "Proof of Date of Birth (DoB) — e.g. Birth Certificate, SSLC Marksheet" },
      { name: "For Baal Aadhaar (children under 5): Birth Certificate & Parent's Aadhaar" },
    ],
    originalsToCarry: [
      "Original Proof of Identity, Proof of Address, and Date of Birth documents (UIDAI centres scan originals directly and return them immediately).",
    ],
    photocopyRequirements: {
      summary:
        "Official Aadhaar Seva Kendras scan original documents directly; typically no photocopy retention is needed for standard digital scan enrolment, though carrying 1 spare copy can help at local kiosks (Demonstration note).",
      isDemo: true,
    },
    applicationFees: {
      amount: "New Enrolment: Free • Updates: Official UIDAI Schedule",
      note: "New Aadhaar enrolment and mandatory biometric updates for children at ages 5 and 15 are free as per UIDAI norms; demographic/biometric update fees follow official UIDAI schedules (check uidai.gov.in).",
      isDemo: true,
    },
    processingTime: {
      duration: "Up to 30 – 90 Days (General UIDAI Guidance)",
      note: "Most updates complete earlier, though UIDAI advises checking status online on myaadhaar.uidai.gov.in using your Enrolment ID (EID).",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Locate Nearest Aadhaar Seva Kendra",
        description:
          "Use UIDAI's official Bhuvan/Locate Enrolment Centre tool to find an authorized ASK, bank, or post office.",
      },
      {
        stepTitle: "Book Appointment (Optional) & Visit",
        description:
          "Carry original PoI, PoA, and DoB documents to the centre and complete demographic entry + biometric capture.",
      },
      {
        stepTitle: "Collect Acknowledgement Slip",
        description:
          "Verify all spellings on screen before submission and safely store the 14-digit Enrolment ID (EID) + timestamp.",
      },
      {
        stepTitle: "Download e-Aadhaar",
        description:
          "Once generated, download your password-protected e-Aadhaar PDF from myaadhaar.uidai.gov.in.",
      },
    ],
    faqs: [
      {
        question: "Should I enter my Aadhaar number on this Sarkaar Saathi website?",
        answer:
          "Never! Sarkaar Saathi is a demonstration informational prototype and never asks for or stores Aadhaar, PAN, or OTPs.",
      },
      {
        question: "Can I update my mobile number in Aadhaar from home?",
        answer:
          "No. Mobile number addition or change requires biometric authentication in person at an authorized Aadhaar Seva Kendra.",
      },
    ],
  },
  {
    slug: "pan-card",
    name: "PAN Card",
    nameTe: "పాన్ కార్డ్",
    shortDescription:
      "10-character alphanumeric Permanent Account Number issued by the Income Tax Department for financial & tax records.",
    shortDescriptionTe:
      "ఆర్థిక మరియు పన్ను లావాదేవీల కోసం ఆదాయపు పన్ను శాఖ జారీ చేసే 10-అక్షరాల శాశ్వత ఖాతా సంఖ్య.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    mode: "Online",
    popular: true,
    issuingAuthority: "Income Tax Department (via Protean / UTIITSL)",
    officialPortalName: "Income Tax e-Filing / Protean PAN Portal",
    officialUrl: "https://www.incometax.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "PAN (Permanent Account Number) is a 10-character alphanumeric identifier issued by the Income Tax Department of India. It links all financial, investment, tax-deduction (TDS), and high-value transaction records of an individual or entity.",
    whyRequired: [
      "Filing Income Tax Returns (ITR) and receiving tax refunds.",
      "Opening bank accounts, mutual fund folios, demat accounts, and high-value deposits.",
      "Mandatory for employment salary processing, property purchases, and vehicle transactions above notified limits.",
    ],
    whoIsEligible: [
      "Indian citizens (including minors via parent/guardian), NRIs, and corporate entities.",
    ],
    whereToApply: [
      "Income Tax e-Filing portal (Instant e-PAN using Aadhaar e-KYC).",
      "Protean (formerly NSDL) or UTIITSL authorized PAN service portals and PAN centres.",
    ],
    canApplyFromHome: {
      status: "Yes (Fully Online)",
      explanation:
        "Applicants with an Aadhaar card linked to an active mobile number can apply completely online via Aadhaar OTP e-KYC or generate an Instant e-PAN.",
    },
    requiredDocuments: [
      { name: "Proof of Identity (Aadhaar / Voter ID / Passport)" },
      { name: "Proof of Address (Aadhaar / Utility Bill / Bank Statement)" },
      { name: "Proof of Date of Birth (Birth Certificate / Matriculation Certificate / Aadhaar)" },
      { name: "2 Recent Passport Photographs (if physical form submission)", isDemo: true },
    ],
    originalsToCarry: [
      "Original Aadhaar Card (for OTP or offline PAN centre verification).",
    ],
    photocopyRequirements: {
      summary:
        "Paperless Aadhaar e-KYC requires zero photocopies; physical applications via PAN centres typically require 1 self-attested set (Demonstration note).",
      isDemo: true,
    },
    applicationFees: {
      amount: "Instant e-PAN: Free • Physical Card: ~₹107 (Demonstration Reference)",
      note: "Verify exact current Protean/UTIITSL dispatch fees on the official Income Tax / Protean portal before paying.",
      isDemo: true,
    },
    processingTime: {
      duration: "Instant e-PAN: Minutes • Physical Card: 7 – 15 Days (Demo Estimate)",
      note: "Sample reference timeline. Physical courier dispatch varies by pin code.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Choose Instant e-PAN or Physical PAN",
        description:
          "Visit incometax.gov.in for free Instant e-PAN (Aadhaar-linked) or Protean/UTIITSL for a printed PVC card.",
      },
      {
        stepTitle: "Fill Form 49A & Verify via Aadhaar OTP",
        description:
          "Enter demographic details matching your Aadhaar records to avoid mismatches.",
      },
      {
        stepTitle: "Download e-PAN / Track Dispatch",
        description:
          "Use the 15-digit acknowledgement number to download e-PAN or track courier delivery.",
      },
    ],
    faqs: [
      {
        question: "Is Instant e-PAN legally valid like a physical PAN card?",
        answer:
          "Yes, e-PAN issued by the Income Tax Department holds the same legal validity as a physical PAN card.",
      },
    ],
  },
  {
    slug: "voter-id",
    name: "Voter ID (EPIC)",
    nameTe: "ఓటర్ ఐడి (EPIC)",
    shortDescription:
      "Electors Photo Identity Card issued by the Election Commission of India for citizens aged 18+.",
    shortDescriptionTe:
      "18 సంవత్సరాలు నిండిన పౌరులకు భారత ఎన్నికల సంఘం జారీ చేసే ఓటర్ ఫోటో గుర్తింపు కార్డు.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    mode: "Online",
    issuingAuthority: "Election Commission of India (ECI)",
    officialPortalName: "ECI Voters' Service Portal",
    officialUrl: "https://voters.eci.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "The Electors Photo Identity Card (EPIC), commonly called Voter ID, is issued by the Election Commission of India to eligible Indian citizens aged 18 years and above to cast votes in local, state, and parliamentary elections.",
    whyRequired: [
      "Exercising your constitutional right to vote in Assembly and Lok Sabha elections.",
      "Widely accepted government-issued proof of identity and residential address.",
    ],
    whoIsEligible: [
      "Indian citizens aged 18 years or older on the qualifying date, ordinarily resident in the constituency.",
    ],
    whereToApply: [
      "ECI Voters' Service Portal (voters.eci.gov.in) using Form 6.",
      "Voter Helpline Mobile App or local Booth Level Officer (BLO).",
    ],
    canApplyFromHome: {
      status: "Yes (Fully Online)",
      explanation:
        "You can submit Form 6, upload documents, track status, and download e-EPIC online, followed by routine BLO address verification.",
    },
    requiredDocuments: [
      { name: "Recent Passport-size Color Photograph" },
      { name: "Proof of Age (Birth Certificate / 10th Marksheet / Aadhaar)" },
      { name: "Proof of Ordinary Residence (Aadhaar / Electricity Bill / Bank Passbook)" },
    ],
    originalsToCarry: [
      "Keep original age and residence proofs handy when the Booth Level Officer (BLO) visits for verification.",
    ],
    photocopyRequirements: {
      summary: "Online submission needs scanned uploads only; BLO verification may check originals (Demo note).",
      isDemo: true,
    },
    applicationFees: {
      amount: "Free (No government fee for Form 6 registration)",
      note: "New voter registration on ECI portals is free of charge.",
      isDemo: false,
    },
    processingTime: {
      duration: "15 – 45 Days (Demonstration Estimate)",
      note: "Depends on constituency BLO verification cycles and electoral roll update schedule.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Sign Up on voters.eci.gov.in",
        description: "Register with your mobile number and select Form 6 (New Voter Registration).",
      },
      {
        stepTitle: "Upload Photo & Proofs",
        description: "Provide constituency details, photo, age proof, and residence proof.",
      },
      {
        stepTitle: "BLO Verification & e-EPIC Download",
        description: "After BLO verification and roll inclusion, download your digital e-EPIC card.",
      },
    ],
    faqs: [
      {
        question: "Can I update my address on Voter ID if I move cities?",
        answer: "Yes, submit Form 8 on voters.eci.gov.in to shift your constituency or update address.",
      },
    ],
  },
  {
    slug: "death-certificate",
    name: "Death Certificate",
    nameTe: "మరణ ధృవీకరణ పత్రం",
    shortDescription:
      "Official civil record certifying date, place, and cause of death for legal, pension, and property settlement.",
    shortDescriptionTe:
      "చట్టపరమైన, పెన్షన్ మరియు ఆస్తి వారసత్వ అవసరాల కోసం మరణాన్ని ధృవీకరించే అధికారిక పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    mode: "Partially Online",
    issuingAuthority: "Registrar of Births & Deaths (Municipality / Gram Panchayat)",
    officialPortalName: "Civil Registration System (CRS India)",
    officialUrl: "https://dc.crsorgi.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Death Certificate is an official statutory document issued by the local Registrar of Births and Deaths confirming the demise of an individual, including date, place, and medical cause where recorded.",
    whyRequired: [
      "Applying for Legal Heir / Family Member Certificate and property mutation.",
      "Claiming life insurance payouts, provident fund (EPFO), and family pension.",
      "Closing or transferring bank accounts and utility connections.",
    ],
    whoIsEligible: [
      "Next of kin, spouse, adult children, or authorized family informants reporting within statutory timelines.",
    ],
    whereToApply: [
      "CRS India Portal (dc.crsorgi.gov.in) or State Municipal / Gram Panchayat portals.",
      "MeeSeva / Sachivalayam / Municipal Corporation Registrar Office.",
    ],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Digital copy downloads and initial municipal queries are online, while registration of non-institutional or delayed deaths requires local registrar verification.",
    },
    requiredDocuments: [
      { name: "Medical Certificate of Cause of Death (Form 4/4A from hospital)", note: "If hospital death" },
      { name: "Deceased Person's Aadhaar / Identity Proof" },
      { name: "Applicant / Informant's Identity & Relationship Proof", isDemo: true },
      { name: "Cremation / Burial Ground Receipt (if non-hospital death)", isDemo: true },
    ],
    originalsToCarry: [
      "Original Hospital Death Report / Burial Receipt and Applicant Aadhaar Card.",
    ],
    photocopyRequirements: {
      summary: "Demonstration guideline: 1–2 sets of self-attested copies at municipal/MeeSeva counters.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Nominal / Copy Fee (Demonstration Estimate)",
      note: "Verify local municipal / panchayat fee rules for timely vs delayed registration.",
      isDemo: true,
    },
    processingTime: {
      duration: "7 – 15 Working Days (Demonstration Estimate)",
      note: "Sample timeline; delayed registration beyond 1 year requires magistrate approval.",
      isDemo: true,
    },
    applicationProcedure: [
      {
        stepTitle: "Obtain Medical/Cremation Report",
        description: "Collect Form 4/4A from the hospital or burial/cremation slip.",
      },
      {
        stepTitle: "Report to Local Registrar / MeeSeva",
        description: "Submit details within 21 days at the Municipal / Panchayat registrar or MeeSeva.",
      },
      {
        stepTitle: "Download Verified Certificate",
        description: "Access digitally signed copies via CRS/state portal once registered.",
      },
    ],
    faqs: [
      {
        question: "How many copies should families keep?",
        answer:
          "Since multiple institutions (banks, insurers, revenue office) request copies, keeping digitally verified PDFs and multiple attested printouts is helpful.",
      },
    ],
  },
  {
    slug: "residence-certificate",
    name: "Residence Certificate",
    nameTe: "నివాస ధృవీకరణ పత్రం",
    shortDescription:
      "Official proof confirming a citizen's current or local residential address within a mandal or district.",
    shortDescriptionTe:
      "ఒక మండలం లేదా జిల్లాలో పౌరుడి నివాస చిరునామాను ధృవీకరించే అధికారిక పత్రం.",
    category: "property-land",
    categoryLabel: "Property & Land",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Mandal Revenue Officer",
    officialPortalName: "AP MeeSeva / State e-District",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Residence Certificate verifies that a citizen resides at a specific address within a particular village, mandal, or municipal jurisdiction for a required period.",
    whyRequired: [
      "Local area reservation quotas in state admissions and recruitment.",
      "State housing, pension, and ration card enrollments.",
      "Verification when standard utility bills are not in the applicant's name.",
    ],
    whoIsEligible: [
      "Citizens residing at the declared address for the state-mandated qualifying duration.",
    ],
    whereToApply: ["MeeSeva / Sachivalayam centres or State e-District portals.", "Mandal Revenue Office (MRO)."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation: "Online submission is supported in select states, subject to VRO/RI local address verification.",
    },
    requiredDocuments: [
      { name: "Aadhaar Card / Voter ID" },
      { name: "Ration Card / House Tax Receipt / Rental Agreement", isDemo: true },
      { name: "Electricity or Water Bill (recent)", isDemo: true },
      { name: "School Study Certificate (if applying for local-candidate quota)", isDemo: true },
    ],
    originalsToCarry: ["Original Aadhaar, Ration Card, and House Tax / Rental Agreement."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 1–2 sets of address and identity copies at MeeSeva.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹45 (Demonstration Estimate)",
      note: "Verify exact charge on your state MeeSeva/e-District portal.",
      isDemo: true,
    },
    processingTime: {
      duration: "7 – 15 Working Days (Demonstration Estimate)",
      note: "Subject to VRO local address verification.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Prepare Local Address Proofs", description: "Collect utility bills, rental deed, or study proofs." },
      { stepTitle: "Apply via MeeSeva / e-District", description: "Submit application and note the reference ID." },
      { stepTitle: "VRO Verification & Approval", description: "After local check, download the signed certificate." },
    ],
    faqs: [
      {
        question: "Is Residence Certificate the same as Domicile Certificate?",
        answer:
          "Residence usually proves current/local address, whereas Domicile certifies long-term permanent state residency (often 7–15 years depending on state rules).",
      },
    ],
  },
  {
    slug: "domicile-certificate",
    name: "Domicile Certificate",
    nameTe: "డొమిసైల్ (స్థానికత) ధృవీకరణ పత్రం",
    shortDescription:
      "Certifies permanent state residency for state-quota university admissions and state government jobs.",
    shortDescriptionTe:
      "రాష్ట్ర కోటా విద్యా ప్రవేశాలు మరియు ప్రభుత్వ ఉద్యోగాల కోసం శాశ్వత నివాస అర్హతను ధృవీకరించే పత్రం.",
    category: "employment",
    categoryLabel: "Employment",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Sub-Divisional Magistrate",
    officialPortalName: "State e-District / MeeSeva Portal",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Domicile (Nativity) Certificate confirms that a person is a permanent resident of a particular state or union territory based on continuous residence, birth, or immovable property ownership as defined by state norms.",
    whyRequired: [
      "State-quota seats in medical, engineering, and higher education counselling.",
      "Eligibility for state government recruitment and state scholarships.",
    ],
    whoIsEligible: [
      "Residents who have lived continuously in the state for the qualifying years specified by that state, or whose parents hold permanent domicile.",
    ],
    whereToApply: ["State e-District Portal, MeeSeva / CSC centres, or Tehsildar/SDM office."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation: "Digital filing available in most states with physical verification by local revenue officials.",
    },
    requiredDocuments: [
      { name: "Continuous Study Certificates (Class 1 to 10/12) or Birth Certificate", isDemo: true },
      { name: "Aadhaar Card & Ration Card" },
      { name: "Parent's Property / Employment Proof in the State", isDemo: true },
      { name: "Self-Declaration Affidavit", isDemo: true },
    ],
    originalsToCarry: ["Original School Study Certificates, Aadhaar, and Parent Residence/Property Proof."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 2 self-attested copies of multi-year residence/study proofs.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹50 (Demonstration Estimate)",
      note: "Check your state's e-District portal for exact fee schedule.",
      isDemo: true,
    },
    processingTime: {
      duration: "10 – 21 Working Days (Demonstration Estimate)",
      note: "Sample timeline subject to revenue verification.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Gather Continuous Stay Proofs", description: "Collect school study certificates or utility records." },
      { stepTitle: "Submit Online or at MeeSeva", description: "Upload proofs under Nativity/Domicile service." },
      { stepTitle: "Revenue Verification & Download", description: "Download digitally signed certificate upon Tahsildar approval." },
    ],
    faqs: [
      {
        question: "Can I hold Domicile Certificates of two states simultaneously?",
        answer: "No. Legally, a citizen can claim permanent domicile in only one Indian state at a time.",
      },
    ],
  },
  {
    slug: "marriage-certificate",
    name: "Marriage Certificate",
    nameTe: "వివాహ ధృవీకరణ పత్రం",
    shortDescription:
      "Legal proof of marriage registration required for passports, joint bank accounts, spouse visas, and legal claims.",
    shortDescriptionTe:
      "పాస్‌పోర్ట్, జాయింట్ బ్యాంక్ ఖాతాలు మరియు వీసా అవసరాల కోసం వివాహాన్ని చట్టబద్ధంగా ధృవీకరించే పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    mode: "Partially Online",
    issuingAuthority: "Sub-Registrar Office / Municipal Marriage Registrar",
    officialPortalName: "State Registration & Stamps / MeeSeva Portal",
    officialUrl: "https://registration.ap.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Marriage Certificate is an official legal record confirming that two individuals are legally married under the Hindu Marriage Act, Special Marriage Act, or relevant personal/state marriage registration rules.",
    whyRequired: [
      "Updating spouse name in Passport and applying for dependent/spouse visas.",
      "Joint home loans, insurance nominations, and bank account additions.",
      "Establishing legal marital rights and family welfare benefits.",
    ],
    whoIsEligible: [
      "Legally wedded couples meeting statutory minimum age criteria (21 for groom, 18 for bride).",
    ],
    whereToApply: ["Sub-Registrar Office (SRO), Municipal Registrar, or State MeeSeva slot booking."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Slot booking and initial form entry are online, but both spouses and witnesses must appear in person at the Sub-Registrar Office for biometric signing.",
    },
    requiredDocuments: [
      { name: "Age & Identity Proofs of Both Spouses (Aadhaar / Passport / 10th Memo)" },
      { name: "Wedding Invitation Card & Joint Marriage Photograph", isDemo: true },
      { name: "Address Proof of Both Parties" },
      { name: "Identity Proofs of 2–3 Witnesses", isDemo: true },
    ],
    originalsToCarry: [
      "Original IDs of bride, groom, and witnesses, plus original wedding photo/card.",
    ],
    photocopyRequirements: {
      summary: "Demonstration guideline: 2 sets of self-attested copies of spouse and witness IDs.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹100 – ₹500 depending on act/delay (Demo Estimate)",
      note: "Official registration & late-fee slabs vary by state Registration & Stamps department.",
      isDemo: true,
    },
    processingTime: {
      duration: "Same Day to 15 Days after Appointment (Demo Estimate)",
      note: "Special Marriage Act requires a mandatory 30-day public notice period prior to solemnization.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Book Sub-Registrar Appointment", description: "Fill application online on state registration portal or MeeSeva." },
      { stepTitle: "Appear with Witnesses", description: "Both spouses and required witnesses appear in person with original documents." },
      { stepTitle: "Biometric Sign-Off & Issuance", description: "Receive signed Marriage Registration Certificate." },
    ],
    faqs: [
      {
        question: "Do both spouses need to visit the office together?",
        answer: "Yes, physical presence of both spouses and witnesses is mandatory for verification and signatures.",
      },
    ],
  },
  {
    slug: "driving-licence",
    name: "Driving Licence",
    nameTe: "డ్రైవింగ్ లైసెన్స్",
    shortDescription:
      "Official permit issued by the Regional Transport Office (RTO) via Sarathi Parivahan to drive motor vehicles.",
    shortDescriptionTe:
      "వాహనాలు నడపడానికి ప్రాంతీయ రవాణా కార్యాలయం (RTO) జారీ చేసే అధికారిక అనుమతి పత్రం.",
    category: "transport",
    categoryLabel: "Transport",
    mode: "Partially Online",
    issuingAuthority: "Regional Transport Office (RTO) / Ministry of Road Transport",
    officialPortalName: "Parivahan Sewa (Sarathi)",
    officialUrl: "https://parivahan.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Driving Licence (DL) is an official authorization issued by the State Transport Department (RTO) under the Motor Vehicles Act allowing a citizen to legally drive specified vehicle classes on Indian roads.",
    whyRequired: [
      "Legally mandatory to operate two-wheelers, cars, or commercial vehicles on public roads.",
      "Accepted nationwide as a valid government photo ID and address proof.",
    ],
    whoIsEligible: [
      "Citizens aged 18+ for geared motorcycles and LMVs (16+ for gearless mopeds under 50cc with parental consent).",
      "Must first hold a valid Learner's Licence (LL) for at least 30 days before permanent DL test.",
    ],
    whereToApply: ["Sarathi Parivahan Portal (parivahan.gov.in) + Local RTO driving test track."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Contactless Aadhaar-authenticated Learner's Licence tests can be taken from home in many states; permanent DL requires an in-person driving skill test at the RTO track.",
    },
    requiredDocuments: [
      { name: "Valid Learner's Licence (LL) held for 30+ days" },
      { name: "Proof of Age & Address (Aadhaar / Passport / Birth Certificate)" },
      { name: "Form 1 / Form 1A Medical Certificate (if age 40+ or commercial)", isDemo: true },
    ],
    originalsToCarry: ["Original Aadhaar, Learner's Licence printout, and vehicle documents for driving test."],
    photocopyRequirements: {
      summary: "Paperless Parivahan uploads reduce physical copies; carry 1 spare set for RTO track check (Demo note).",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹200 – ₹700+ by class/smart card (Demo Estimate)",
      note: "Exact Central Motor Vehicle Rule fee breakdown is shown live during Sarathi Parivahan checkout.",
      isDemo: true,
    },
    processingTime: {
      duration: "7 – 21 Days post Driving Test (Demo Estimate)",
      note: "Digital DL becomes available immediately on DigiLocker / mParivahan after RTO approval.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Apply for Learner's Licence on Sarathi", description: "Complete Aadhaar e-KYC and online road-signs test." },
      { stepTitle: "Wait 30 Days & Book DL Slot", description: "Apply for permanent DL and schedule an RTO track test." },
      { stepTitle: "Pass Driving Skill Test", description: "Appear at the RTO track and receive digital/smart card DL." },
    ],
    faqs: [
      {
        question: "Is mParivahan or DigiLocker DL valid during traffic checks?",
        answer: "Yes, digital Driving Licences in DigiLocker and mParivahan are legally recognized under the Motor Vehicles Act.",
      },
    ],
  },
  {
    slug: "passport",
    name: "Indian Passport",
    nameTe: "భారతీయ పాస్‌పోర్ట్",
    shortDescription:
      "Official international travel document and citizenship verification issued by the Ministry of External Affairs.",
    shortDescriptionTe:
      "విదేశీ ప్రయాణం మరియు పౌరసత్వ గుర్తింపు కోసం విదేశాంగ మంత్రిత్వ శాఖ జారీ చేసే అధికారిక పాస్‌పోర్ట్.",
    category: "identity-citizenship",
    categoryLabel: "Identity & Citizenship",
    mode: "Partially Online",
    issuingAuthority: "Ministry of External Affairs (Passport Seva)",
    officialPortalName: "Passport Seva India",
    officialUrl: "https://www.passportindia.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "An Indian Passport is an international travel document issued by the Ministry of External Affairs (MEA) certifying the holder's identity and Indian citizenship for international travel and consular protection.",
    whyRequired: [
      "Mandatory for all international travel, foreign visas, and overseas employment/education.",
      "Highest-tier proof of identity, address, date of birth, and Indian nationality.",
    ],
    whoIsEligible: ["All Indian citizens by birth, descent, registration, or naturalization."],
    whereToApply: ["Passport Seva Portal (passportindia.gov.in) + Passport Seva Kendra (PSK) / POPSK."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Form submission, fee payment, and appointment booking are online; in-person biometric/document check at a PSK/POPSK and police verification are mandatory.",
    },
    requiredDocuments: [
      { name: "Proof of Present Address (Aadhaar / Bank Passbook / Utility Bill)" },
      { name: "Proof of Date of Birth (Birth Certificate / 10th Marksheet / PAN)" },
      { name: "10th / Degree Certificate (for Non-ECR eligibility)", isDemo: true },
    ],
    originalsToCarry: [
      "All original documents uploaded/declared plus appointment confirmation SMS/receipt at PSK.",
    ],
    photocopyRequirements: {
      summary: "Demonstration guideline: Carry 1 self-attested set of photocopies along with originals to PSK.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Normal 36-page: ₹1,500 • Tatkaal: Additional fee (Verify on Passport Seva)",
      note: "Check official Passport Seva fee calculator on passportindia.gov.in for exact 36/60 page, minor, and Tatkaal rates.",
      isDemo: true,
    },
    processingTime: {
      duration: "Normal: ~15 – 30 Days • Tatkaal: Faster Dispatch (Demo Estimate)",
      note: "Depends on PSK appointment availability and local Police Verification clearance.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Register on Passport Seva", description: "Fill online application and select Fresh or Re-issue." },
      { stepTitle: "Pay Fee & Book PSK Slot", description: "Choose nearest PSK or Post Office Passport Seva Kendra." },
      { stepTitle: "Attend PSK & Police Verification", description: "Complete biometrics at PSK and cooperate with local police verification." },
    ],
    faqs: [
      {
        question: "Do I need an agent to apply for a Passport?",
        answer: "No. Passport Seva recommends applying directly on passportindia.gov.in without middlemen.",
      },
    ],
  },
  {
    slug: "legal-heir-certificate",
    name: "Legal Heir Certificate",
    nameTe: "చట్టపరమైన వారసుల ధృవీకరణ పత్రం",
    shortDescription:
      "Family Member / Legal Heir certificate establishing rightful successors after a family member's demise.",
    shortDescriptionTe:
      "కుటుంబ సభ్యుని మరణానంతరం చట్టపరమైన వారసులను నిర్ధారించే కుటుంబ సభ్యుల ధృవీకరణ పత్రం.",
    category: "birth-family",
    categoryLabel: "Birth & Family",
    mode: "Partially Online",
    issuingAuthority: "Tahsildar / Revenue Divisional Officer (or Civil Court for Succession)",
    officialPortalName: "AP MeeSeva / State e-District",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Legal Heir (Family Member) Certificate identifies the surviving spouse, children, and parents of a deceased person to enable transfer of employment benefits, family pensions, and routine civic records.",
    whyRequired: [
      "Claiming family pension, terminal employment benefits, and compassionate appointments.",
      "Transferring utility connections, bank balances (up to bank limits), and vehicle ownership.",
      "Supporting property mutation alongside probate/succession certificates when required.",
    ],
    whoIsEligible: [
      "Surviving spouse, sons, daughters, and parents of the deceased resident.",
    ],
    whereToApply: ["MeeSeva / Sachivalayam centres and Mandal Revenue Office (Tahsildar)."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation: "Requires Death Certificate verification, family tree affidavit, and VRO/RI enquiry.",
    },
    requiredDocuments: [
      { name: "Original Death Certificate of the Deceased" },
      { name: "Identity & Address Proofs of All Surviving Family Members" },
      { name: "Notarized Family Tree / Relationship Affidavit", isDemo: true },
      { name: "Ration Card / Service Register Copy (if govt employee)", isDemo: true },
    ],
    originalsToCarry: ["Original Death Certificate, Ration Card, and Aadhaar cards of all listed heirs."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 2 sets of self-attested copies of all heirs' IDs and Death Certificate.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Approx. ₹35 – ₹50 (Demonstration Estimate)",
      note: "Check local MeeSeva / revenue schedule; notarized affidavit costs are separate.",
      isDemo: true,
    },
    processingTime: {
      duration: "15 – 30 Working Days (Demonstration Estimate)",
      note: "Sample timeline; public notice or witness statements may be required.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Obtain Death Certificate First", description: "Ensure the official Death Certificate is issued without spelling errors." },
      { stepTitle: "Prepare Family Member Affidavit", description: "List all surviving Class-I legal heirs accurately." },
      { stepTitle: "Apply via MeeSeva & Complete VRO Enquiry", description: "Submit proofs and facilitate local revenue verification." },
    ],
    faqs: [
      {
        question: "Is Legal Heir Certificate the same as a Court Succession Certificate?",
        answer:
          "No. A Tahsildar-issued Legal Heir/Family Member certificate is mainly for pensions, utilities, and administrative claims, whereas high-value disputed assets or securities may require a Civil Court Succession Certificate.",
      },
    ],
  },
  {
    slug: "disability-certificate",
    name: "Disability Certificate (UDID)",
    nameTe: "దివ్యాంగుల గుర్తింపు పత్రం (UDID)",
    shortDescription:
      "Unique Disability ID and medical disability assessment certificate for pensions, concessions, and reservations.",
    shortDescriptionTe:
      "పెన్షన్లు, రాయితీలు మరియు రిజర్వేషన్ల కోసం ప్రత్యేక దివ్యాంగుల గుర్తింపు (UDID) ధృవీకరణ పత్రం.",
    category: "senior-citizens",
    categoryLabel: "Senior Citizens",
    mode: "Partially Online",
    issuingAuthority: "Chief Medical Officer / District Medical Board (Swavlamban)",
    officialPortalName: "UDID Swavlamban Portal",
    officialUrl: "https://www.swavlambancard.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "The Unique Disability ID (UDID) and Disability Certificate are issued by notified District Medical Boards (such as SADAREM in AP/Telangana linked with Swavlamban) certifying the type and percentage of disability under the RPwD Act.",
    whyRequired: [
      "Availing disability pensions, railway/bus travel concessions, and assistive devices.",
      "Claiming PwD reservation in education, government jobs, and income tax deductions.",
    ],
    whoIsEligible: [
      "Indian citizens with benchmark disabilities (generally 40% or above) certified by a government Medical Board.",
    ],
    whereToApply: ["Swavlamban UDID Portal (swavlambancard.gov.in) + District Government Hospital Medical Board."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation: "Registration is online, followed by a mandatory in-person medical board evaluation.",
    },
    requiredDocuments: [
      { name: "Aadhaar Card & Recent Passport Photographs" },
      { name: "Previous Medical Reports / Specialist Prescriptions", isDemo: true },
      { name: "Address Proof" },
    ],
    originalsToCarry: ["Original Aadhaar and past hospital treatment/diagnostic records on Medical Board day."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 1–2 sets of medical records and ID copies for hospital board file.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Free (Government Medical Assessment)",
      note: "UDID online registration and government medical board assessment do not carry application fees.",
      isDemo: false,
    },
    processingTime: {
      duration: "15 – 45 Days post Medical Assessment (Demo Estimate)",
      note: "Depends on District Hospital Medical Board schedule.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Register on Swavlamban UDID", description: "Submit personal details and medical history online." },
      { stepTitle: "Attend Medical Board Evaluation", description: "Visit the assigned District Government Hospital on the scheduled date." },
      { stepTitle: "Download UDID Card", description: "Once approved by CMO/Board, download e-UDID and wait for PVC card dispatch." },
    ],
    faqs: [
      {
        question: "What percentage qualifies for benchmark disability benefits?",
        answer: "Under the RPwD Act 2016, 40% or more certified disability is generally considered benchmark disability.",
      },
    ],
  },
  {
    slug: "study-certificate",
    name: "Study Certificate",
    nameTe: "స్టడీ (విద్యార్థి) ధృవీకరణ పత్రం",
    shortDescription:
      "School or college certificate verifying academic years studied in a particular district or local area.",
    shortDescriptionTe:
      "ఒక జిల్లా లేదా ప్రాంతంలో చదివిన విద్యా సంవత్సరాలను ధృవీకరించే పాఠశాల/కళాశాల పత్రం.",
    category: "education",
    categoryLabel: "Education",
    mode: "Offline",
    issuingAuthority: "Headmaster / Principal of Recognized School or College",
    officialPortalName: "Respective Educational Institution / State Education Dept",
    officialUrl: "https://cse.ap.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Study Certificate is issued by the Head of an educational institution certifying the academic years, classes attended, and conduct of a student during their enrollment at that school or college.",
    whyRequired: [
      "Establishing 'Local Candidate' status in state counselling (EAPCET, NEET, PG admissions).",
      "Supporting Residence/Domicile and Caste certificate applications.",
      "Applying for educational scholarships and hostel admissions.",
    ],
    whoIsEligible: ["Current students or alumni of recognized schools, junior colleges, and universities."],
    whereToApply: ["Administrative Office of the School / College where the student studied."],
    canApplyFromHome: {
      status: "No (In-Person Visit Required)",
      explanation:
        "Most institutions require an in-person written request by the student/parent to verify admission registers and issue a stamped certificate.",
    },
    requiredDocuments: [
      { name: "Written Request Letter to Principal / Headmaster", isDemo: true },
      { name: "Copy of Admission Number / Transfer Certificate (TC) / Progress Card", isDemo: true },
      { name: "Student Aadhaar Card" },
    ],
    originalsToCarry: ["Original Student ID / Aadhaar Card or old school Fee Receipt / TC copy."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 1 photocopy of Aadhaar and old TC/marksheet for school office record.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Free / Nominal Institution Record Fee (Demo Note)",
      note: "Government schools generally issue free of cost; private institutions may vary.",
      isDemo: true,
    },
    processingTime: {
      duration: "1 – 5 Working Days (Demo Estimate)",
      note: "Older alumni records stored in physical ledgers may take slightly longer.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Submit Request at School/College Office", description: "Mention exact academic years and admission number." },
      { stepTitle: "Verification Against Admission Register", description: "Clerk verifies attendance/admission ledger." },
      { stepTitle: "Collect Stamped Certificate", description: "Ensure Principal's signature, round seal, and date are clearly stamped." },
    ],
    faqs: [
      {
        question: "Why do admissions ask for 7 years of Study Certificates?",
        answer:
          "Many state counselling authorities determine local-zone eligibility based on continuous study in the preceding 4 to 7 years.",
      },
    ],
  },
  {
    slug: "bonafide-certificate",
    name: "Bonafide Certificate",
    nameTe: "బోనఫైడ్ ధృవీకరణ పత్రం",
    shortDescription:
      "Official letter proving current active enrollment as a genuine student or employee of an institution.",
    shortDescriptionTe:
      "విద్యార్థి ప్రస్తుతం విద్యాసంస్థలో చదువుతున్నట్లు ధృవీకరించే అధికారిక బోనఫైడ్ పత్రం.",
    category: "education",
    categoryLabel: "Education",
    mode: "Partially Online",
    issuingAuthority: "School, College, or University Registrar / Principal",
    officialPortalName: "Institution Student ERP / Campus Admin Office",
    officialUrl: "https://scholarships.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "A Bonafide Certificate certifies that an individual is currently a genuine ('bona fide') student enrolled in a specific course, academic year, and institution.",
    whyRequired: [
      "Applying on the National Scholarship Portal (NSP) or state fee-reimbursement portals.",
      "Applying for student bus/train passes, education loans, and bank accounts.",
      "Passport or visa verification for student conferences and internships.",
    ],
    whoIsEligible: ["Currently enrolled students in recognized schools, colleges, and universities."],
    whereToApply: ["College/University student portal (ERP) or Principal/Registrar administrative counter."],
    canApplyFromHome: {
      status: "Partially (Online + Biometric/Verification)",
      explanation:
        "Universities with student ERP portals let you apply online and collect or download signed PDFs; smaller schools issue physically.",
    },
    requiredDocuments: [
      { name: "College / School ID Card" },
      { name: "Current Academic Year Fee Receipt", isDemo: true },
      { name: "Bonafide Request Form (stating purpose e.g. Scholarship / Loan)", isDemo: true },
    ],
    originalsToCarry: ["Original Student ID Card and current semester Fee Receipt."],
    photocopyRequirements: {
      summary: "Demonstration guideline: 1 copy of ID card and fee receipt attached to request form.",
      isDemo: true,
    },
    applicationFees: {
      amount: "Usually Free / Nominal Admin Fee (Demo Note)",
      note: "Depends on individual school or university administration.",
      isDemo: true,
    },
    processingTime: {
      duration: "1 – 3 Working Days (Demo Estimate)",
      note: "Sample timeline; peak scholarship seasons may take slightly longer.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Specify Purpose of Certificate", description: "State clearly whether it is for Bank Loan, NSP Scholarship, or Travel Pass." },
      { stepTitle: "Submit to Admin / ERP", description: "Attach fee receipt and student ID copy." },
      { stepTitle: "Collect Signed Certificate", description: "Verify course name, roll number, and academic year before leaving." },
    ],
    faqs: [
      {
        question: "What is the difference between Study and Bonafide Certificates?",
        answer:
          "A Bonafide Certificate proves current active enrollment, whereas a Study Certificate documents past/completed years of study.",
      },
    ],
  },
  {
    slug: "land-records",
    name: "Land Records (Adangal / 1B / ROR)",
    nameTe: "భూమి రికార్డులు (అడంగల్ / 1B / ROR)",
    shortDescription:
      "Official agricultural and land ownership extracts (Adangal, Pahani, 1B ROR) maintained by Revenue Departments.",
    shortDescriptionTe:
      "రెవెన్యూ శాఖ నిర్వహించే భూమి యాజమాన్య మరియు సాగు రికార్డులు (అడంగల్ / 1B).",
    category: "property-land",
    categoryLabel: "Property & Land",
    mode: "Online",
    issuingAuthority: "State Revenue Department (MRO / Tahsildar)",
    officialPortalName: "MeeBhoomi (AP) / State Land Records Portal",
    officialUrl: "https://meebhoomi.ap.gov.in/",
    officialUrlVerified: true,
    whatIsIt:
      "Digital Land Records (such as Adangal/Pahani, 1-B ROR in Andhra Pradesh, BhuNaksha, or State ROR portals) provide official survey-number-wise records of land ownership, extent, classification, and cultivation history.",
    whyRequired: [
      "Verifying clear ownership title before buying or selling agricultural or non-agricultural land.",
      "Applying for crop loans, Rythu Bharosa / PM-KISAN farmer benefits, and crop insurance.",
      "Submitting mutation, sub-division, or EWS land-holding verification requests.",
    ],
    whoIsEligible: ["Landowners, buyers conducting due diligence, and legal heirs seeking certified extracts."],
    whereToApply: [
      "State Land Records Portals (e.g. meebhoomi.ap.gov.in) for viewing informational extracts.",
      "MeeSeva / Sachivalayam centres for digitally signed Certified Copies of Adangal / 1B.",
    ],
    canApplyFromHome: {
      status: "Yes (Fully Online)",
      explanation:
        "You can view and print informational Village Adangal and 1-B extracts directly from home; legally certified signed copies can be requested via MeeSeva/Sachivalayam.",
    },
    requiredDocuments: [
      { name: "District, Mandal, Village Name & Survey Number / Khata Number" },
      { name: "Aadhaar Card (for Certified Copy request at MeeSeva)", isDemo: true },
      { name: "Pattadar Passbook / Sale Deed Reference (for mutation)", isDemo: true },
    ],
    originalsToCarry: ["Original Pattadar Passbook & Aadhaar (only if visiting MeeSeva/MRO for certified copy or correction)."],
    photocopyRequirements: {
      summary: "Viewing online requires zero paperwork; MeeSeva certified copy requests typically need 1 copy of Aadhaar (Demo note).",
      isDemo: true,
    },
    applicationFees: {
      amount: "Online View: Free • MeeSeva Certified Copy: ~₹35 (Demo Estimate)",
      note: "Viewing on MeeBhoomi/Bhoomi portals is free; certified copy user charges depend on state portals.",
      isDemo: true,
    },
    processingTime: {
      duration: "Online View: Instant • Certified Copy: 1 – 7 Days (Demo Estimate)",
      note: "Title mutations and corrections follow statutory notice periods.",
      isDemo: true,
    },
    applicationProcedure: [
      { stepTitle: "Locate Survey / Khata Details", description: "Identify District, Mandal, Village, and Survey Number." },
      { stepTitle: "Search on Official Land Portal", description: "Check Adangal/Pahani and 1-B extract on MeeBhoomi or your state portal." },
      { stepTitle: "Request Certified Copy if Needed", description: "Visit MeeSeva if a Tahsildar-signed certified copy is required for bank loans." },
    ],
    faqs: [
      {
        question: "Are online MeeBhoomi printouts enough for bank loans?",
        answer:
          "Informational printouts help with initial checks, but banks and courts typically require digitally signed certified copies issued through MeeSeva or Pattadar Passbooks.",
      },
    ],
  },
];

export const DOCUMENTS: DocumentGuide[] = RAW_DOCUMENTS.map((doc) => {
  const summary = getDocumentSummaryBySlug(doc.slug);
  return {
    ...doc,
    nameHi: summary?.nameHi ?? doc.name,
    shortDescriptionHi: summary?.shortDescriptionHi ?? doc.shortDescription,
    categoryLabelTe: summary?.categoryLabelTe ?? doc.categoryLabel,
    categoryLabelHi: summary?.categoryLabelHi ?? doc.categoryLabel,
    issuingAuthorityTe: summary?.issuingAuthorityTe ?? doc.issuingAuthority,
    issuingAuthorityHi: summary?.issuingAuthorityHi ?? doc.issuingAuthority,
    te: DOCUMENTS_TE[doc.slug],
    hi: DOCUMENTS_HI[doc.slug],
  };
});

export function getDocumentBySlug(slug: string): DocumentGuide | undefined {
  return DOCUMENTS.find((doc) => doc.slug === slug);
}
