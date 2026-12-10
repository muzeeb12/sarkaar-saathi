import { pickLocalized } from "@/lib/i18n";
import { Language, OfficeLocation, OfficeType } from "@/types/portal";

export interface OfficeLocalizedText {
  name: string;
  address: string;
  landmark: string;
  timings: string;
  services: string[];
}

export interface OfficeTranslationBundle {
  types: Record<OfficeType, string>;
  districts: Record<string, string>;
  mandals: Record<string, string>;
  entries: Record<string, OfficeLocalizedText>;
}

export interface LocalizedOfficeView {
  name: string;
  type: string;
  district: string;
  mandal: string;
  address: string;
  landmark: string;
  timings: string;
  services: string[];
}

export interface OfficialOfficeLocatorPortal {
  id: string;
  title: string;
  titleTe: string;
  titleHi: string;
  authority: string;
  description: string;
  descriptionTe: string;
  descriptionHi: string;
  url: string;
}

/**
 * Curated official national and state office-discovery portals allowed by
 * Sarkaar Saathi's Stage 2 URL policy (`APPROVED_OFFICIAL_HOSTS`).
 */
export const OFFICIAL_OFFICE_LOCATORS: readonly OfficialOfficeLocatorPortal[] = [
  {
    id: "csc-locator",
    title: "National CSC Locator (Find Common Services Centres)",
    titleTe: "జాతీయ CSC కేంద్రాల లోకేటర్ (Common Services Centres)",
    titleHi: "राष्ट्रीय CSC लोकेटर (नजदीकी जन सेवा केंद्र खोजें)",
    authority: "CSC e-Governance Services India Ltd (MeitY)",
    description:
      "Search verified active CSC / VLE centres anywhere in India by State, District, Sub-District, or PIN code.",
    descriptionTe:
      "భారతదేశంలో ఎక్కడైనా మీ రాష్ట్రం, జిల్లా, మండలం లేదా పిన్ కోడ్ ద్వారా అధీకృత CSC కేంద్రాలను వెతకండి.",
    descriptionHi:
      "भारत भर में राज्य, ज़िला, उप-ज़िला या पिन कोड के अनुसार सक्रिय CSC केंद्र खोजें।",
    url: "https://locator.csccloud.in/",
  },
  {
    id: "uidai-bhuvan",
    title: "UIDAI Bhuvan Aadhaar Seva Kendra Locator",
    titleTe: "UIDAI భువన్ ఆధార్ సేవా కేంద్రం లోకేటర్",
    titleHi: "UIDAI भुवन आधार सेवा केंद्र लोकेटर",
    authority: "UIDAI & ISRO NRSC",
    description:
      "Locate official Permanent Aadhaar Enrolment & Biometric Update Centres across India.",
    descriptionTe:
      "దేశవ్యాప్తంగా అధీకృత ఆధార్ నమోదు & బయోమెట్రిక్ అప్‌డేట్ కేంద్రాలను కనుగొనండి.",
    descriptionHi:
      "देश भर में अधिकृत स्थायी आधार नामांकन एवं बायोमेट्रिक अपडेट केंद्र खोजें।",
    url: "https://bhuvan-app3.nrsc.gov.in/aadhaar/",
  },
  {
    id: "passport-seva",
    title: "Passport Seva Kendra (PSK / POPSK) Locator",
    titleTe: "పాస్‌పోర్ట్ సేవా కేంద్రం (PSK / POPSK) లోకేటర్",
    titleHi: "पासपोर्ट सेवा केंद्र (PSK / POPSK) लोकेटर",
    authority: "Ministry of External Affairs, Govt of India",
    description:
      "Find Regional Passport Offices (RPO), PSKs, and Post Office Passport Seva Kendras nationwide.",
    descriptionTe:
      "దేశవ్యాప్తంగా రీజినల్ పాస్‌పోర్ట్ కార్యాలయాలు, PSK & పోస్టాఫీసు కేంద్రాల జాబితా చూడండి.",
    descriptionHi:
      "पूरे भारत में क्षेत्रीय पासपोर्ट कार्यालय (RPO), PSK और डाकघर पासपोर्ट सेवा केंद्र देखें।",
    url: "https://www.passportindia.gov.in/",
  },
  {
    id: "ap-meeseva",
    title: "AP MeeSeva Official Citizen Portal",
    titleTe: "AP మీసేవ అధికారిక పౌర సేవల పోర్టల్",
    titleHi: "AP मीसेवा आधिकारिक नागरिक पोर्टल",
    authority: "ITE&C Department, Govt of Andhra Pradesh",
    description:
      "Access official Andhra Pradesh MeeSeva Citizen Services, certificate status checks, and authorised franchise details.",
    descriptionTe:
      "ఆంధ్రప్రదేశ్ అధికారిక మీసేవ సేవలు, దరఖాస్తు స్థితి మరియు అధీకృత కేంద్రాల వివరాలను చూడండి.",
    descriptionHi:
      "आंध्र प्रदेश की आधिकारिक मीसेवा नागरिक सेवाएँ, प्रमाणपत्र स्थिति और केंद्र विवरण देखें।",
    url: "https://ap.meeseva.gov.in/",
  },
];

const DISTRICT_ALL_LABELS: Record<Language, string> = {
  en: "All Districts",
  te: "అన్ని జిల్లాలు",
  hi: "सभी जिले",
};

const MANDAL_ALL_LABELS: Record<Language, string> = {
  en: "All Mandals",
  te: "అన్ని మండలాలు",
  hi: "सभी मंडल",
};

function cleanNonEmpty(value: string | undefined, fallback: string): string {
  return value && value.trim().length > 0 ? value : fallback;
}

export function resolveDistrictLabel(
  district: string,
  language: Language,
  teMap?: OfficeTranslationBundle,
  hiMap?: OfficeTranslationBundle
): string {
  if (district === "All Districts") {
    return DISTRICT_ALL_LABELS[language];
  }
  return pickLocalized(
    language,
    district,
    cleanNonEmpty(teMap?.districts[district], district),
    cleanNonEmpty(hiMap?.districts[district], district)
  );
}

export function resolveMandalLabel(
  mandal: string,
  language: Language,
  teMap?: OfficeTranslationBundle,
  hiMap?: OfficeTranslationBundle
): string {
  if (mandal === "All Mandals") {
    return MANDAL_ALL_LABELS[language];
  }
  return pickLocalized(
    language,
    mandal,
    cleanNonEmpty(teMap?.mandals[mandal], mandal),
    cleanNonEmpty(hiMap?.mandals[mandal], mandal)
  );
}

export function resolveOfficeTypeLabel(
  type: OfficeType,
  language: Language,
  teMap?: OfficeTranslationBundle,
  hiMap?: OfficeTranslationBundle
): string {
  return pickLocalized(
    language,
    type,
    cleanNonEmpty(teMap?.types[type], type),
    cleanNonEmpty(hiMap?.types[type], type)
  );
}

export function resolveLocalizedOffice(
  office: OfficeLocation,
  language: Language,
  teMap?: OfficeTranslationBundle,
  hiMap?: OfficeTranslationBundle
): LocalizedOfficeView {
  const teEntry = teMap?.entries[office.id];
  const hiEntry = hiMap?.entries[office.id];

  return {
    name: pickLocalized(
      language,
      office.name,
      cleanNonEmpty(teEntry?.name, office.name),
      cleanNonEmpty(hiEntry?.name, office.name)
    ),
    type: resolveOfficeTypeLabel(office.type, language, teMap, hiMap),
    district: resolveDistrictLabel(office.district, language, teMap, hiMap),
    mandal: resolveMandalLabel(office.mandal, language, teMap, hiMap),
    address: pickLocalized(
      language,
      office.address,
      cleanNonEmpty(teEntry?.address, office.address),
      cleanNonEmpty(hiEntry?.address, office.address)
    ),
    landmark: pickLocalized(
      language,
      office.landmark,
      cleanNonEmpty(teEntry?.landmark, office.landmark),
      cleanNonEmpty(hiEntry?.landmark, office.landmark)
    ),
    timings: pickLocalized(
      language,
      office.timings,
      cleanNonEmpty(teEntry?.timings, office.timings),
      cleanNonEmpty(hiEntry?.timings, office.timings)
    ),
    services: pickLocalized(
      language,
      office.services,
      teEntry?.services && teEntry.services.length > 0
        ? teEntry.services
        : office.services,
      hiEntry?.services && hiEntry.services.length > 0
        ? hiEntry.services
        : office.services
    ),
  };
}
