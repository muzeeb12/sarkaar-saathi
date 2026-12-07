import { ChecklistTemplate } from "@/types/portal";

export const CHECKLIST_STATES = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Delhi (NCT)",
];

export const DISTRICTS_BY_STATE: Record<string, string[]> = {
  "Andhra Pradesh": ["SPSR Nellore", "Tirupati", "Guntur", "Visakhapatnam", "Vijayawada (NTR)"],
  Telangana: ["Hyderabad", "Rangareddy", "Warangal", "Nizamabad"],
  Karnataka: ["Bengaluru Urban", "Mysuru", "Mangaluru (Dakshina Kannada)"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  Maharashtra: ["Mumbai Suburban", "Pune", "Nagpur"],
  "Delhi (NCT)": ["New Delhi", "Central Delhi", "South Delhi"],
};

export const CHECKLIST_TEMPLATES: ChecklistTemplate[] = [
  {
    docSlug: "income-certificate",
    docName: "Income Certificate",
    department: "State Revenue Department (Tahsildar / MRO)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "MeeSeva / State e-District Portal",
    requiredDocs: [
      { id: "inc-req-1", label: "Completed Income Certificate Application Form (Demo)" },
      { id: "inc-req-2", label: "Applicant Photo ID (Aadhaar Card / Voter ID)" },
      { id: "inc-req-3", label: "Proof of Residence (Ration Card / Electricity Bill)" },
      { id: "inc-req-4", label: "Annual Family Income Proof (Salary Slip / Form 16 / Self-Declaration)" },
    ],
    supportingDocs: [
      { id: "inc-sup-1", label: "Passport-size Photograph of Applicant" },
      { id: "inc-sup-2", label: "Agricultural Land Passbook (if rural / farmer household)" },
      { id: "inc-sup-3", label: "Student School/College ID (if applying for scholarship)" },
    ],
    originalsToCarry: [
      { id: "inc-org-1", label: "Original Aadhaar Card for MeeSeva / Sachivalayam verification" },
      { id: "inc-org-2", label: "Original Ration Card / Household Card" },
      { id: "inc-org-3", label: "Original Salary Certificate or Signed Affidavit" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: File via Grama/Ward Sachivalayam or AP MeeSeva; VRO field verification applies.",
      Telangana: "Sample Demo Rule: Apply through Telangana MeeSeva 2.0 portal or authorized MeeSeva kiosk.",
      Karnataka: "Sample Demo Rule: Apply via Nadakacheri / Seva Sindhu citizen portal.",
    },
  },
  {
    docSlug: "caste-certificate",
    docName: "Caste Certificate",
    department: "State Revenue Department (Tahsildar / RDO)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "MeeSeva / State e-District Portal",
    requiredDocs: [
      { id: "cas-req-1", label: "Application Form for Caste / Integrated Certificate (Demo)" },
      { id: "cas-req-2", label: "Aadhaar Card / Government Identity Proof" },
      { id: "cas-req-3", label: "School Study Certificate / Transfer Certificate (TC) showing caste" },
      { id: "cas-req-4", label: "Residential Proof (Ration Card / Utility Bill)" },
    ],
    supportingDocs: [
      { id: "cas-sup-1", label: "Parent or Paternal Relative's Existing Caste Certificate" },
      { id: "cas-sup-2", label: "Signed Community Self-Declaration Affidavit" },
    ],
    originalsToCarry: [
      { id: "cas-org-1", label: "Original Aadhaar Card & Ration Card" },
      { id: "cas-org-2", label: "Original School Study / Transfer Certificate" },
      { id: "cas-org-3", label: "Original Father/Relative Caste Certificate (if available)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Issued as an Integrated Certificate (Caste, Nativity & DoB) via AP MeeSeva.",
      Telangana: "Sample Demo Rule: Integrated Certificate processed via MeeSeva & local MRO.",
    },
  },
  {
    docSlug: "ews-certificate",
    docName: "EWS Certificate",
    department: "Revenue Department (Not below Tahsildar)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "State MeeSeva / e-District Portal",
    requiredDocs: [
      { id: "ews-req-1", label: "EWS Income & Asset Application Form (Demo)" },
      { id: "ews-req-2", label: "Aadhaar Card & PAN Card of Applicant & Parents" },
      { id: "ews-req-3", label: "Family Income Proof for Preceding Financial Year (ITR / Salary Slip)" },
      { id: "ews-req-4", label: "Property / Agricultural Land Holding Declaration" },
    ],
    supportingDocs: [
      { id: "ews-sup-1", label: "Ration Card & Recent Electricity Bill" },
      { id: "ews-sup-2", label: "Non-SC/ST/OBC Self-Declaration Affidavit" },
      { id: "ews-sup-3", label: "Passport-size Photographs (2 copies, Demo)" },
    ],
    originalsToCarry: [
      { id: "ews-org-1", label: "Original Aadhaar, PAN & Ration Card" },
      { id: "ews-org-2", label: "Original Property Tax / Pattadar Passbook (if applicable)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Apply via AP Sachivalayam / MeeSeva for Financial Year validity.",
    },
  },
  {
    docSlug: "birth-certificate",
    docName: "Birth Certificate",
    department: "Municipal Administration / Gram Panchayat (Registrar of Births & Deaths)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://dc.crsorgi.gov.in/",
    officialPortalName: "CRS India / Municipal Portal",
    requiredDocs: [
      { id: "bir-req-1", label: "Hospital Birth Discharge Summary / Form 1 Report" },
      { id: "bir-req-2", label: "Both Parents' Aadhaar / Photo Identity Cards" },
      { id: "bir-req-3", label: "Address Proof of Parents" },
    ],
    supportingDocs: [
      { id: "bir-sup-1", label: "Parents' Marriage Certificate (if requested)" },
      { id: "bir-sup-2", label: "Non-Availability Certificate & Affidavit (only for delayed registration)" },
    ],
    originalsToCarry: [
      { id: "bir-org-1", label: "Original Hospital Discharge Summary / Birth Slip" },
      { id: "bir-org-2", label: "Original Aadhaar Cards of Father and Mother" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Urban births handled by Municipal Corporation; rural via Gram Panchayat / Sachivalayam.",
    },
  },
  {
    docSlug: "aadhaar-card",
    docName: "Aadhaar Card (Enrolment / Update)",
    department: "Unique Identification Authority of India (UIDAI)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://myaadhaar.uidai.gov.in/",
    officialPortalName: "myAadhaar Official Portal",
    requiredDocs: [
      { id: "aad-req-1", label: "Valid Proof of Identity (PoI) — e.g. Passport, PAN, Voter ID" },
      { id: "aad-req-2", label: "Valid Proof of Address (PoA) — e.g. Bank Passbook, Ration Card, Utility Bill" },
      { id: "aad-req-3", label: "Proof of Date of Birth (Birth Certificate / 10th Memo)" },
    ],
    supportingDocs: [
      { id: "aad-sup-1", label: "Parent's Aadhaar & Birth Certificate (if enrolling child under 5)" },
      { id: "aad-sup-2", label: "Head of Family (HoF) Consent Form (for HoF-based address update)" },
    ],
    originalsToCarry: [
      { id: "aad-org-1", label: "All Original PoI, PoA, and DoB documents (scanned & returned immediately at ASK)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "UIDAI rules are uniform nationwide; visit any authorized Aadhaar Seva Kendra, Bank, or Post Office.",
    },
  },
  {
    docSlug: "pan-card",
    docName: "PAN Card (Form 49A / Instant e-PAN)",
    department: "Income Tax Department of India",
    onlineAvailable: "Online",
    officialUrl: "https://www.incometax.gov.in/",
    officialPortalName: "Income Tax e-Filing / Protean",
    requiredDocs: [
      { id: "pan-req-1", label: "Proof of Identity (Aadhaar / Voter ID / Passport)" },
      { id: "pan-req-2", label: "Proof of Address (Aadhaar / Utility Bill / Bank Statement)" },
      { id: "pan-req-3", label: "Proof of Date of Birth (Birth Certificate / 10th Certificate / Aadhaar)" },
    ],
    supportingDocs: [
      { id: "pan-sup-1", label: "Active Mobile Number linked to Aadhaar (for instant OTP e-KYC)" },
      { id: "pan-sup-2", label: "2 Passport Photos (only if submitting physical application)" },
    ],
    originalsToCarry: [
      { id: "pan-org-1", label: "Original Aadhaar Card (if applying at an offline PAN centre)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "PAN is a central tax credential; apply online from anywhere in India via incometax.gov.in.",
    },
  },
  {
    docSlug: "voter-id",
    docName: "Voter ID (EPIC)",
    department: "Election Commission of India (ECI)",
    onlineAvailable: "Online",
    officialUrl: "https://voters.eci.gov.in/",
    officialPortalName: "ECI Voters' Service Portal",
    requiredDocs: [
      { id: "vot-req-1", label: "Form 6 Online Registration Submission (18+ Citizens)" },
      { id: "vot-req-2", label: "Recent Passport-size Color Photograph" },
      { id: "vot-req-3", label: "Proof of Age (Birth Certificate / 10th Marksheet / Aadhaar)" },
      { id: "vot-req-4", label: "Proof of Ordinary Residence (Aadhaar / Electricity Bill / Bank Passbook)" },
    ],
    supportingDocs: [
      { id: "vot-sup-1", label: "Existing EPIC Number of Family Member (optional, for constituency mapping)" },
    ],
    originalsToCarry: [
      { id: "vot-org-1", label: "Original Age & Residence Proofs for Booth Level Officer (BLO) verification" },
    ],
    stateNotes: {
      "Andhra Pradesh": "ECI Form 6 rules apply uniformly nationwide via voters.eci.gov.in or Voter Helpline App.",
    },
  },
  {
    docSlug: "death-certificate",
    docName: "Death Certificate",
    department: "Registrar of Births & Deaths (Municipality / Gram Panchayat)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://dc.crsorgi.gov.in/",
    officialPortalName: "CRS India / Municipal Portal",
    requiredDocs: [
      { id: "dea-req-1", label: "Medical Certificate of Cause of Death (Form 4/4A from hospital, if institutional)" },
      { id: "dea-req-2", label: "Deceased Person's Aadhaar / Identity Proof" },
      { id: "dea-req-3", label: "Applicant / Informant's Identity & Relationship Proof (Demo)" },
    ],
    supportingDocs: [
      { id: "dea-sup-1", label: "Cremation / Burial Ground Receipt (if non-hospital death)" },
      { id: "dea-sup-2", label: "Non-Availability Certificate & Magistrate Order (only for delayed registration)" },
    ],
    originalsToCarry: [
      { id: "dea-org-1", label: "Original Hospital Death Report / Burial Receipt" },
      { id: "dea-org-2", label: "Original Applicant Aadhaar Card" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Report within 21 days at Municipal Corporation, Gram Panchayat, or Sachivalayam.",
    },
  },
  {
    docSlug: "residence-certificate",
    docName: "Residence Certificate",
    department: "State Revenue Department (Tahsildar / MRO)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "AP MeeSeva / State e-District",
    requiredDocs: [
      { id: "res-req-1", label: "Residence Certificate Application Form (Demo)" },
      { id: "res-req-2", label: "Aadhaar Card / Voter ID" },
      { id: "res-req-3", label: "Ration Card / House Tax Receipt / Rental Agreement (Demo)" },
      { id: "res-req-4", label: "Recent Electricity or Water Utility Bill (Demo)" },
    ],
    supportingDocs: [
      { id: "res-sup-1", label: "School Study Certificate (if applying for local-candidate quota)" },
    ],
    originalsToCarry: [
      { id: "res-org-1", label: "Original Aadhaar Card, Ration Card & House Tax / Rental Agreement" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: File via Grama/Ward Sachivalayam or MeeSeva subject to VRO/RI enquiry.",
    },
  },
  {
    docSlug: "domicile-certificate",
    docName: "Domicile Certificate",
    department: "Revenue Department (Tahsildar / Sub-Divisional Magistrate)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "State e-District / MeeSeva Portal",
    requiredDocs: [
      { id: "dom-req-1", label: "Continuous School Study Certificates (or Birth Certificate) (Demo)" },
      { id: "dom-req-2", label: "Aadhaar Card & Ration Card" },
      { id: "dom-req-3", label: "Self-Declaration Affidavit of Permanent State Residency (Demo)" },
    ],
    supportingDocs: [
      { id: "dom-sup-1", label: "Parent's Property / Employment Proof in the State (Demo)" },
    ],
    originalsToCarry: [
      { id: "dom-org-1", label: "Original Study Certificates, Aadhaar & Parent Residence/Property Proofs" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Nativity/Domicile is commonly verified through continuous study or 7+ year stay records.",
    },
  },
  {
    docSlug: "marriage-certificate",
    docName: "Marriage Certificate",
    department: "Sub-Registrar Office / Municipal Marriage Registrar",
    onlineAvailable: "Partially Online",
    officialUrl: "https://registration.ap.gov.in/",
    officialPortalName: "State Registration & Stamps / MeeSeva",
    requiredDocs: [
      { id: "mar-req-1", label: "Age & Identity Proofs of Both Spouses (Aadhaar / Passport / 10th Memo)" },
      { id: "mar-req-2", label: "Address Proof of Both Parties" },
      { id: "mar-req-3", label: "Identity Proofs of Required Witnesses (2–3 Witnesses, Demo)" },
    ],
    supportingDocs: [
      { id: "mar-sup-1", label: "Wedding Invitation Card & Joint Marriage Photograph (Demo)" },
      { id: "mar-sup-2", label: "Temple / Hall Marriage Receipt (if applicable)" },
    ],
    originalsToCarry: [
      { id: "mar-org-1", label: "Original IDs of Bride, Groom & Witnesses on appointment day" },
      { id: "mar-org-2", label: "Original Wedding Photograph & Invitation Card" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Book Sub-Registrar slot online; both spouses and witnesses must appear in person.",
    },
  },
  {
    docSlug: "driving-licence",
    docName: "Driving Licence",
    department: "Regional Transport Office (RTO / Ministry of Road Transport)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://parivahan.gov.in/",
    officialPortalName: "Parivahan Sewa (Sarathi)",
    requiredDocs: [
      { id: "dl-req-1", label: "Valid Learner's Licence (LL) held for at least 30 days" },
      { id: "dl-req-2", label: "Proof of Age & Address (Aadhaar / Passport / Birth Certificate)" },
      { id: "dl-req-3", label: "Online Slot Booking Confirmation on Sarathi Parivahan" },
    ],
    supportingDocs: [
      { id: "dl-sup-1", label: "Form 1 / Form 1A Medical Certificate (if aged 40+ or commercial class)" },
    ],
    originalsToCarry: [
      { id: "dl-org-1", label: "Original Aadhaar Card, Learner's Licence printout & test vehicle documents" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Apply via parivahan.gov.in (Sarathi) and appear at your district RTO track for the skill test.",
    },
  },
  {
    docSlug: "passport",
    docName: "Indian Passport",
    department: "Ministry of External Affairs (Passport Seva)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://www.passportindia.gov.in/",
    officialPortalName: "Passport Seva India",
    requiredDocs: [
      { id: "pas-req-1", label: "Online Application & PSK Appointment Receipt (passportindia.gov.in)" },
      { id: "pas-req-2", label: "Proof of Present Address (Aadhaar / Bank Passbook / Utility Bill)" },
      { id: "pas-req-3", label: "Proof of Date of Birth (Birth Certificate / 10th Marksheet / PAN)" },
    ],
    supportingDocs: [
      { id: "pas-sup-1", label: "10th / Degree Certificate (for Non-ECR category eligibility)" },
      { id: "pas-sup-2", label: "Old Passport (only if applying for Re-issue)" },
    ],
    originalsToCarry: [
      { id: "pas-org-1", label: "All Original Address, DoB & Educational Proofs at Passport Seva Kendra (PSK)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Passport rules are uniform across India; attend scheduled PSK/POPSK slot and Police Verification.",
    },
  },
  {
    docSlug: "legal-heir-certificate",
    docName: "Legal Heir Certificate",
    department: "State Revenue Department (Tahsildar / RDO)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://ap.meeseva.gov.in/",
    officialPortalName: "AP MeeSeva / State e-District",
    requiredDocs: [
      { id: "leg-req-1", label: "Death Certificate of the Deceased Family Member" },
      { id: "leg-req-2", label: "Identity & Address Proofs of All Surviving Legal Heirs" },
      { id: "leg-req-3", label: "Notarized Family Tree / Relationship Affidavit (Demo)" },
    ],
    supportingDocs: [
      { id: "leg-sup-1", label: "Ration Card / Service Register Copy (if government employee)" },
    ],
    originalsToCarry: [
      { id: "leg-org-1", label: "Original Death Certificate, Ration Card & Aadhaar cards of listed heirs" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: File Family Member Certificate request via Sachivalayam / MeeSeva; VRO enquiry applies.",
    },
  },
  {
    docSlug: "disability-certificate",
    docName: "Disability Certificate (UDID)",
    department: "District Medical Board / Chief Medical Officer (Swavlamban)",
    onlineAvailable: "Partially Online",
    officialUrl: "https://www.swavlambancard.gov.in/",
    officialPortalName: "UDID Swavlamban Portal",
    requiredDocs: [
      { id: "dis-req-1", label: "UDID Swavlamban Online Registration Acknowledgement" },
      { id: "dis-req-2", label: "Aadhaar Card & Recent Passport Photographs" },
      { id: "dis-req-3", label: "Address Proof" },
    ],
    supportingDocs: [
      { id: "dis-sup-1", label: "Previous Medical Reports & Specialist Diagnostic Records (Demo)" },
    ],
    originalsToCarry: [
      { id: "dis-org-1", label: "Original Aadhaar & all hospital diagnostic records on Medical Board evaluation day" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Sample Demo Rule: Integrated with SADAREM assessment at notified District Government Hospitals.",
    },
  },
  {
    docSlug: "study-certificate",
    docName: "Study Certificate",
    department: "Recognized School / College Administration",
    onlineAvailable: "Offline",
    officialUrl: "https://cse.ap.gov.in/",
    officialPortalName: "Educational Institution / State Education Dept",
    requiredDocs: [
      { id: "stu-req-1", label: "Written Request Letter to Principal / Headmaster (Demo)" },
      { id: "stu-req-2", label: "Admission Number / Old Transfer Certificate (TC) or Progress Card (Demo)" },
      { id: "stu-req-3", label: "Student Aadhaar Card" },
    ],
    supportingDocs: [
      { id: "stu-sup-1", label: "Old School Fee Receipt (if alumni record lookup is needed)" },
    ],
    originalsToCarry: [
      { id: "stu-org-1", label: "Original Student ID / Aadhaar Card or old TC copy at school office" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Issued physically on institutional letterhead with Principal signature and round seal.",
    },
  },
  {
    docSlug: "bonafide-certificate",
    docName: "Bonafide Certificate",
    department: "School, College, or University Registrar / Principal",
    onlineAvailable: "Partially Online",
    officialUrl: "https://scholarships.gov.in/",
    officialPortalName: "Institution Student ERP / Admin Office",
    requiredDocs: [
      { id: "bon-req-1", label: "Active College / School Student ID Card" },
      { id: "bon-req-2", label: "Current Academic Year Fee Receipt (Demo)" },
      { id: "bon-req-3", label: "Bonafide Request Form stating purpose (Scholarship / Loan / Pass)" },
    ],
    supportingDocs: [
      { id: "bon-sup-1", label: "National Scholarship Portal (NSP) Application ID (if for scholarship)" },
    ],
    originalsToCarry: [
      { id: "bon-org-1", label: "Original Student ID Card & current semester Fee Receipt" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Check if your university ERP issues online Bonafide PDFs or requires campus admin sign-off.",
    },
  },
  {
    docSlug: "land-records",
    docName: "Land Records (Adangal / 1B / ROR)",
    department: "State Revenue Department (MRO / Tahsildar)",
    onlineAvailable: "Online",
    officialUrl: "https://meebhoomi.ap.gov.in/",
    officialPortalName: "MeeBhoomi (AP) / State Land Records Portal",
    requiredDocs: [
      { id: "lan-req-1", label: "District, Mandal, Village Name & Survey / Khata Number" },
      { id: "lan-req-2", label: "Aadhaar Card (required only for Certified Copy request at MeeSeva)" },
    ],
    supportingDocs: [
      { id: "lan-sup-1", label: "Pattadar Passbook / Sale Deed Reference (for mutation or corrections)" },
    ],
    originalsToCarry: [
      { id: "lan-org-1", label: "Original Pattadar Passbook & Aadhaar (only if requesting certified copy/correction)" },
    ],
    stateNotes: {
      "Andhra Pradesh": "Informational Adangal/1B views are free on meebhoomi.ap.gov.in; signed copies via MeeSeva.",
    },
  },
];

export function getChecklistTemplateBySlug(slug: string): ChecklistTemplate | undefined {
  return CHECKLIST_TEMPLATES.find((tpl) => tpl.docSlug === slug);
}
