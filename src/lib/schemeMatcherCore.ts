import {
  GovernmentScheme,
  SchemeAgeBand,
  SchemeEligibilityMatch,
  SchemeHiTranslation,
  SchemeIncomeBand,
  SchemeOccupation,
  SchemeProfileInput,
} from "@/types/schemes";

export function createEmptySchemeProfile(): SchemeProfileInput {
  return {
    state: "",
    ageBand: "",
    occupation: "",
    isStudent: "unknown",
    incomeBand: "",
  };
}

export function hasActiveProfileFilters(profile: SchemeProfileInput): boolean {
  return Boolean(
    profile.state ||
      profile.ageBand ||
      profile.occupation ||
      profile.isStudent !== "unknown" ||
      profile.incomeBand
  );
}

const AGE_LABELS_EN: Record<SchemeAgeBand, string> = {
  "under-18": "Under 18",
  "18-25": "18–25 years",
  "26-40": "26–40 years",
  "41-59": "41–59 years",
  "60-69": "60–69 years",
  "70-plus": "70+ years",
};

const AGE_LABELS_TE: Record<SchemeAgeBand, string> = {
  "under-18": "18 సంవత్సరాల లోపు",
  "18-25": "18–25 సంవత్సరాలు",
  "26-40": "26–40 సంవత్సరాలు",
  "41-59": "41–59 సంవత్సరాలు",
  "60-69": "60–69 సంవత్సరాలు",
  "70-plus": "70+ సంవత్సరాలు",
};

const AGE_LABELS_HI: Record<SchemeAgeBand, string> = {
  "under-18": "18 वर्ष से कम",
  "18-25": "18–25 वर्ष",
  "26-40": "26–40 वर्ष",
  "41-59": "41–59 वर्ष",
  "60-69": "60–69 वर्ष",
  "70-plus": "70+ वर्ष",
};

const INCOME_LABELS_EN: Record<SchemeIncomeBand, string> = {
  "low-under-3l": "Under ₹3 Lakh/year",
  "ews-under-8l": "₹3 Lakh – ₹8 Lakh/year",
  "above-8l": "Above ₹8 Lakh/year",
};

const INCOME_LABELS_TE: Record<SchemeIncomeBand, string> = {
  "low-under-3l": "సంవత్సరానికి ₹3 లక్షల లోపు",
  "ews-under-8l": "₹3 లక్షలు – ₹8 లక్షల లోపు",
  "above-8l": "₹8 లక్షల పైన",
};

const INCOME_LABELS_HI: Record<SchemeIncomeBand, string> = {
  "low-under-3l": "₹3 लाख/वर्ष से कम",
  "ews-under-8l": "₹3 लाख – ₹8 लाख/वर्ष",
  "above-8l": "₹8 लाख/वर्ष से अधिक",
};

const OCC_LABELS_EN: Record<SchemeOccupation, string> = {
  student: "Student",
  farmer: "Farmer / Cultivator",
  artisan: "Traditional Artisan / Craftsperson",
  "self-employed": "Self-Employed / Small Business",
  salaried: "Salaried / Govt / Private Employee",
  homemaker: "Homemaker / Unorganized Worker",
  unemployed: "Job Seeker / Unemployed",
  retired: "Senior Citizen / Retired",
};

const OCC_LABELS_TE: Record<SchemeOccupation, string> = {
  student: "విద్యార్థి",
  farmer: "రైతు",
  artisan: "చేతివృత్తిదారు",
  "self-employed": "స్వయం ఉపాధి / చిన్న వ్యాపారం",
  salaried: "ఉద్యోగి",
  homemaker: "గృహిణి / అసంఘటిత కార్మికులు",
  unemployed: "నిరుద్యోగి / ఉద్యోగ అన్వేషకుడు",
  retired: "విశ్రాంత / వృద్ధులు",
};

const OCC_LABELS_HI: Record<SchemeOccupation, string> = {
  student: "छात्र (Student)",
  farmer: "किसान / कृषक",
  artisan: "पारंपरिक कारीगर / शिल्पकार",
  "self-employed": "स्वरोजगार / छोटा व्यवसाय",
  salaried: "वेतनभोगी / सरकारी या निजी कर्मचारी",
  homemaker: "गृहिणी / असंगठित श्रमिक",
  unemployed: "नौकरी के इच्छुक / बेरोजगार",
  retired: "वरिष्ठ नागरिक / सेवानिवृत्त",
};

export function evaluateSchemeEligibilityWithHi(
  scheme: GovernmentScheme,
  profile: SchemeProfileInput,
  hi?: SchemeHiTranslation
): SchemeEligibilityMatch {
  const rules = scheme.eligibilityRules;
  const satisfiedConditions: string[] = [];
  const satisfiedConditionsTe: string[] = [];
  const satisfiedConditionsHi: string[] = [];
  const needsConfirmation: string[] = [];
  const needsConfirmationTe: string[] = [];
  const needsConfirmationHi: string[] = [];
  const missingInformation: string[] = [];
  const missingInformationTe: string[] = [];
  const missingInformationHi: string[] = [];

  let score = 50;
  let hardMismatch = false;

  if (!profile.state) {
    missingInformation.push("State of residence");
    missingInformationTe.push("నివాస రాష్ట్రం");
    missingInformationHi.push("निवास राज्य");
  } else if (rules.states === "all") {
    score += 12;
    satisfiedConditions.push(`Central scheme applies across all states including ${profile.state}`);
    satisfiedConditionsTe.push(`కేంద్ర పథకం అన్ని రాష్ట్రాలతో పాటు ${profile.state} కు వర్తిస్తుంది`);
    satisfiedConditionsHi.push(`केंद्रीय योजना ${profile.state} सहित सभी राज्यों में लागू होती है`);
  } else if (rules.states.includes(profile.state)) {
    score += 22;
    satisfiedConditions.push(`Available in selected state: ${profile.state}`);
    satisfiedConditionsTe.push(`ఎంచుకున్న రాష్ట్రంలో అందుబాటులో ఉంది: ${profile.state}`);
    satisfiedConditionsHi.push(`चयनित राज्य में उपलब्ध: ${profile.state}`);
  } else {
    hardMismatch = true;
    score -= 45;
    needsConfirmation.push(
      `State mismatch: This scheme is limited to ${scheme.stateName ?? rules.states.join(", ")}, not ${profile.state}.`
    );
    needsConfirmationTe.push(
      `రాష్ట్ర పరిమితి: ఈ పథకం ${scheme.stateNameTe ?? rules.states.join(", ")} కు మాత్రమే వర్తిస్తుంది (${profile.state} కు కాదు).`
    );
    needsConfirmationHi.push(
      `राज्य मेल नहीं: यह योजना केवल ${hi?.stateName ?? scheme.stateName ?? rules.states.join(", ")} तक सीमित है, ${profile.state} के लिए नहीं।`
    );
  }

  const effectiveIsStudent =
    profile.isStudent === "yes" || profile.occupation === "student";

  if (rules.requiresStudent !== undefined) {
    if (profile.isStudent === "unknown" && !profile.occupation) {
      missingInformation.push("Student enrolment status");
      missingInformationTe.push("విద్యార్థి నమోదు స్థితి");
      missingInformationHi.push("छात्र नामांकन स्थिति");
    } else if (rules.requiresStudent && effectiveIsStudent) {
      score += 20;
      satisfiedConditions.push("Active student status aligns with scholarship/education scope");
      satisfiedConditionsTe.push("విద్యార్థి స్థితి ఈ విద్యా పథకంతో సరిపోలుతోంది");
      satisfiedConditionsHi.push("सक्रिय छात्र स्थिति इस छात्रवृत्ति/शिक्षा योजना के अनुरूप है");
    } else if (rules.requiresStudent && profile.isStudent === "no") {
      hardMismatch = true;
      score -= 35;
      needsConfirmation.push("Requires active student enrolment in a recognized school/college.");
      needsConfirmationTe.push("గుర్తింపు పొందిన పాఠశాల/కళాశాలలో చదువుతుండటం తప్పనిసరి.");
      needsConfirmationHi.push("मान्यता प्राप्त स्कूल/कॉलेज में सक्रिय छात्र नामांकन अनिवार्य है।");
    }
  }

  if (!profile.occupation) {
    missingInformation.push("Occupation category");
    missingInformationTe.push("వృత్తి వర్గం");
    missingInformationHi.push("व्यवसाय श्रेणी");
  } else if (rules.occupations) {
    if (
      rules.occupations.includes(profile.occupation) ||
      (effectiveIsStudent && rules.occupations.includes("student"))
    ) {
      score += 18;
      satisfiedConditions.push(`Occupation matches target group (${OCC_LABELS_EN[profile.occupation]})`);
      satisfiedConditionsTe.push(`వృత్తి అర్హత సమూహంతో సరిపోలింది (${OCC_LABELS_TE[profile.occupation]})`);
      satisfiedConditionsHi.push(`व्यवसाय लक्षित समूह से मेल खाता है (${OCC_LABELS_HI[profile.occupation]})`);
    } else {
      hardMismatch = true;
      score -= 28;
      needsConfirmation.push(
        `Typical target occupation differs from "${OCC_LABELS_EN[profile.occupation]}". Confirm if you qualify via another family member.`
      );
      needsConfirmationTe.push(
        `సాధారణ లక్ష్య వృత్తి "${OCC_LABELS_TE[profile.occupation]}" తో సరిపోలడం లేదు; కుటుంబ సభ్యుల ద్వారా అర్హత ఉందో చూడండి.`
      );
      needsConfirmationHi.push(
        `सामान्य लक्षित व्यवसाय "${OCC_LABELS_HI[profile.occupation]}" से भिन्न है; जांचें कि क्या परिवार के किसी अन्य सदस्य के माध्यम से पात्र हैं।`
      );
    }
  }

  if (!profile.ageBand) {
    missingInformation.push("Broad age group");
    missingInformationTe.push("వయో వర్గం");
    missingInformationHi.push("आयु वर्ग");
  } else if (rules.pensionCategoryRules) {
    if (profile.ageBand === "60-69" || profile.ageBand === "70-plus") {
      score += 18;
      satisfiedConditions.push(
        `Age (${AGE_LABELS_EN[profile.ageBand]}) aligns with Old Age Pension (60+) as well as Widow/PWD categories`
      );
      satisfiedConditionsTe.push(
        `వయస్సు (${AGE_LABELS_TE[profile.ageBand]}) వృద్ధాప్య పెన్షన్ (60+) మరియు ఇతర విభాగాలకు సరిపోతుంది`
      );
      satisfiedConditionsHi.push(
        `आयु (${AGE_LABELS_HI[profile.ageBand]}) वृद्धावस्था पेंशन (60+) तथा विधवा/PWD श्रेणियों के अनुरूप है`
      );
    } else if (profile.ageBand === "41-59") {
      score += 10;
      satisfiedConditions.push(
        `Age (${AGE_LABELS_EN[profile.ageBand]}) covers 50+ occupational pensions and 18+ Widow/PWD/Single Woman categories`
      );
      satisfiedConditionsTe.push(
        `వయస్సు (${AGE_LABELS_TE[profile.ageBand]}) 50+ వృత్తి ఆధారిత మరియు 18+ వితంతు/దివ్యాంగ పెన్షన్ విభాగాలకు వర్తిస్తుంది`
      );
      satisfiedConditionsHi.push(
        `आयु (${AGE_LABELS_HI[profile.ageBand]}) 50+ व्यावसायिक पेंशन और 18+ विधवा/PWD/एकल महिला श्रेणियों को कवर करती है`
      );
      needsConfirmation.push(
        "Standard Old Age Pension requires age 60+; ages 41–59 qualify only under 50+ special occupational rules or 18+ Widow/Single Woman/PWD categories."
      );
      needsConfirmationTe.push(
        "సాధారణ వృద్ధాప్య పెన్షన్‌కు 60+ వయస్సు అవసరం; 41–59 వయస్సు వారు 50+ వృత్తి/SC/ST/BC ప్రత్యేక నియమాలు లేదా వితంతు/దివ్యాంగ విభాగాల్లో అర్హులో చూడాలి."
      );
      needsConfirmationHi.push(
        "सामान्य वृद्धावस्था पेंशन के लिए 60+ आयु आवश्यक है; 41–59 आयु वाले केवल 50+ विशेष व्यावसायिक नियमों या 18+ विधवा/एकल महिला/PWD श्रेणियों में पात्र हैं।"
      );
    } else if (profile.ageBand === "18-25" || profile.ageBand === "26-40") {
      score += 6;
      satisfiedConditions.push(
        `Adult age (${AGE_LABELS_EN[profile.ageBand]}) aligns with 18+ Widow, Single Woman, Transgender, or Disability pension categories`
      );
      satisfiedConditionsTe.push(
        `వయోజన వయస్సు (${AGE_LABELS_TE[profile.ageBand]}) 18+ వితంతు, ఒంటరి మహిళ లేదా దివ్యాంగ పెన్షన్ విభాగాలకు వర్తిస్తుంది`
      );
      satisfiedConditionsHi.push(
        `वयस्क आयु (${AGE_LABELS_HI[profile.ageBand]}) 18+ विधवा, एकल महिला, ट्रांसजेंडर या दिव्यांग पेंशन श्रेणियों के अनुरूप है`
      );
      needsConfirmation.push(
        "Not eligible for Old Age Pension (60+) or 50+ occupational pension; eligibility in this age group applies only to category-specific pensions (Widow, Single Woman, 40%+ PWD, Transgender, etc.)."
      );
      needsConfirmationTe.push(
        "ఈ వయస్సుకు 60+ వృద్ధాప్య పెన్షన్ వర్తించదు; వితంతు, ఒంటరి మహిళ, 40%+ దివ్యాంగ లేదా ఇతర ప్రత్యేక విభాగపు షరతులను నిర్ధారించుకోవాలి."
      );
      needsConfirmationHi.push(
        "60+ वृद्धावस्था या 50+ व्यावसायिक पेंशन के लिए पात्र नहीं; इस आयु वर्ग में पात्रता केवल श्रेणी-विशिष्ट पेंशन (विधवा, एकल महिला, 40%+ PWD, ट्रांसजेंडर आदि) पर लागू होती है।"
      );
    } else {
      needsConfirmation.push(
        "Adult pension categories (Old Age/Widow/Occupational) require age 18+/50+/60+; under-18 applicants qualify only under eligible Disability (PWD) rules."
      );
      needsConfirmationTe.push(
        "వయోజన పెన్షన్‌లకు 18+/50+/60+ వయస్సు ఉండాలి; 18 లోపు వారికి దివ్యాంగ (PWD) నియమాల ప్రకారం మాత్రమే వర్తిస్తుంది."
      );
      needsConfirmationHi.push(
        "वयस्क पेंशन श्रेणियों (वृद्धावस्था/विधवा/व्यावसायिक) के लिए 18+/50+/60+ आयु आवश्यक है; 18 से कम आयु के आवेदक केवल पात्र दिव्यांग (PWD) नियमों के अंतर्गत पात्र हैं।"
      );
    }
  } else if (rules.ageBands) {
    if (rules.ageBands.includes(profile.ageBand)) {
      score += 14;
      satisfiedConditions.push(`Age range (${AGE_LABELS_EN[profile.ageBand]}) aligns with general scheme norms`);
      satisfiedConditionsTe.push(`వయో వర్గం (${AGE_LABELS_TE[profile.ageBand]}) పథక నియమాలకు అనుగుణంగా ఉంది`);
      satisfiedConditionsHi.push(`आयु वर्ग (${AGE_LABELS_HI[profile.ageBand]}) योजना के सामान्य मानदंडों के अनुरूप है`);
      if (scheme.slug === "ayushman-bharat-pmjay" && profile.ageBand === "70-plus") {
        score += 15;
        satisfiedConditions.push("70+ Senior Citizens qualify for Ayushman Vaya Vandana ₹5L cover regardless of income");
        satisfiedConditionsTe.push("70+ వృద్ధులకు ఆదాయంతో సంబంధం లేకుండా ₹5 లక్షల వయ వందన కవర్ వర్తిస్తుంది");
        satisfiedConditionsHi.push("70+ वरिष्ठ नागरिक आय की परवाह किए बिना ₹5 लाख Ayushman Vaya Vandana कवर के पात्र हैं");
      }
      if (scheme.slug === "sukanya-samriddhi") {
        needsConfirmation.push(
          "Parent/guardian age fits, but the Sukanya Samriddhi account must be opened in the name of a girl child aged below 10 years at an authorised Post Office or bank branch."
        );
        needsConfirmationTe.push(
          "తల్లిదండ్రులు/సంరక్షకుల వయస్సు సరిపోతుంది; కానీ ఖాతా 10 సంవత్సరాల లోపు ఆడపిల్ల పేరుమీద పోస్ట్ ఆఫీస్ లేదా బ్యాంకు శాఖలో మాత్రమే తెరవాలి."
        );
        needsConfirmationHi.push(
          "माता-पिता/अभिभावक की आयु उपयुक्त है, लेकिन Sukanya Samriddhi खाता अधिकृत डाकघर या बैंक शाखा में 10 वर्ष से कम आयु की बालिका के नाम पर ही खोला जाना चाहिए।"
        );
      }
    } else {
      hardMismatch = true;
      score -= 32;
      needsConfirmation.push(
        `Selected age range (${AGE_LABELS_EN[profile.ageBand]}) appears outside standard age bracket.`
      );
      needsConfirmationTe.push(
        `ఎంచుకున్న వయో వర్గం (${AGE_LABELS_TE[profile.ageBand]}) సాధారణ వయోపరిమితి వెలుపల ఉన్నట్లుంది.`
      );
      needsConfirmationHi.push(
        `चयनित आयु वर्ग (${AGE_LABELS_HI[profile.ageBand]}) सामान्य आयु सीमा से बाहर प्रतीत होता है।`
      );
    }
  }

  if (!profile.incomeBand) {
    missingInformation.push("General family income bracket");
    missingInformationTe.push("కుటుంబ వార్షిక ఆదాయ వర్గం");
    missingInformationHi.push("सामान्य पारिवारिक आय वर्ग");
  } else if (rules.incomeBands) {
    if (
      scheme.slug === "ayushman-bharat-pmjay" &&
      profile.ageBand === "70-plus"
    ) {
      satisfiedConditions.push("Income limit waived for 70+ Ayushman Vaya Vandana category");
      satisfiedConditionsTe.push("70+ వృద్ధుల విభాగానికి ఆదాయ పరిమితి వర్తించదు");
      satisfiedConditionsHi.push("70+ Ayushman Vaya Vandana श्रेणी के लिए आय सीमा लागू नहीं है");
    } else if (rules.migUpperCapNineLakh && profile.incomeBand === "above-8l") {
      score += 4;
      needsConfirmation.push(
        "PMAY-U 2.0 covers EWS (≤ ₹3L), LIG (₹3L–₹6L), and MIG up to ₹9 Lakh/year. Confirm household income does not exceed ₹9 Lakh/year and no pucca house is owned in India."
      );
      needsConfirmationTe.push(
        "PMAY-U 2.0 కింద MIG గరిష్ట పరిమితి సంవత్సరానికి ₹9 లక్షలు మాత్రమే. మీ కుటుంబ ఆదాయం ₹9 లక్షల లోపు ఉండి, పక్కా ఇల్లు లేదని నిర్ధారించుకోండి."
      );
      needsConfirmationHi.push(
        "PMAY-U 2.0 में EWS (≤ ₹3L), LIG (₹3L–₹6L), और ₹9 लाख/वर्ष तक MIG शामिल हैं। पुष्टि करें कि परिवार की आय ₹9 लाख/वर्ष से अधिक नहीं है और भारत में कोई पक्का मकान नहीं है।"
      );
    } else if (rules.incomeBands.includes(profile.incomeBand)) {
      score += 14;
      satisfiedConditions.push(`General income tier (${INCOME_LABELS_EN[profile.incomeBand]}) appears within scheme bracket`);
      satisfiedConditionsTe.push(`ఆదాయ వర్గం (${INCOME_LABELS_TE[profile.incomeBand]}) పథక పరిధిలో ఉన్నట్లుంది`);
      satisfiedConditionsHi.push(`सामान्य आय वर्ग (${INCOME_LABELS_HI[profile.incomeBand]}) योजना की सीमा के भीतर प्रतीत होता है`);
    } else {
      hardMismatch = true;
      score -= 30;
      needsConfirmation.push(
        `Selected income bracket (${INCOME_LABELS_EN[profile.incomeBand]}) likely exceeds scheme ceiling.`
      );
      needsConfirmationTe.push(
        `ఎంచుకున్న ఆదాయ వర్గం (${INCOME_LABELS_TE[profile.incomeBand]}) పథక గరిష్ట పరిమితి కంటే ఎక్కువగా ఉండవచ్చు.`
      );
      needsConfirmationHi.push(
        `चयनित आय वर्ग (${INCOME_LABELS_HI[profile.incomeBand]}) संभवतः योजना की अधिकतम सीमा से अधिक है।`
      );
    }
  } else if (rules.taxpayerExclusionApplies && profile.incomeBand === "above-8l") {
    score += 4;
    satisfiedConditions.push(
      "No fixed ₹8 Lakh income cap applies; eligibility depends on Income-Taxpayer exclusion rules"
    );
    satisfiedConditionsTe.push(
      "₹8 లక్షల స్థిర ఆదాయ పరిమితి లేదు; అర్హత ఆదాయపు పన్ను చెల్లింపు మినహాయింపు నియమాలపై ఆధారపడుతుంది"
    );
    satisfiedConditionsHi.push(
      "कोई निश्चित ₹8 लाख आय सीमा लागू नहीं है; पात्रता आयकरदाता बहिष्करण नियमों पर निर्भर करती है"
    );
    needsConfirmation.push(
      "Higher income noted — verify that you/relevant family members are not Income Tax payers (note: agricultural income in India is exempt from Income Tax)."
    );
    needsConfirmationTe.push(
      "అధిక ఆదాయ వర్గం ఎంచుకున్నారు — కుటుంబం/దరఖాస్తుదారు ఆదాయపు పన్ను చెల్లింపుదారులు కారని నిర్ధారించుకోండి (వ్యవసాయ ఆదాయానికి ఆదాయపు పన్ను మినహాయింపు ఉంటుంది)."
    );
    needsConfirmationHi.push(
      "उच्च आय दर्ज — सत्यापित करें कि आप/संबंधित परिवार के सदस्य आयकरदाता नहीं हैं (नोट: भारत में कृषि आय आयकर से मुक्त है)।"
    );
  }

  if (rules.taxpayerExclusionApplies) {
    needsConfirmation.push(
      "Income-taxpayer exclusion: Individuals (or family landholders under PM-KISAN) who paid Income Tax in the relevant assessment year are excluded."
    );
    needsConfirmationTe.push(
      "ఆదాయపు పన్ను మినహాయింపు: సంబంధిత అసెస్‌మెంట్ సంవత్సరంలో ఆదాయపు పన్ను చెల్లించిన వారికి అర్హత ఉండదు."
    );
    needsConfirmationHi.push(
      "आयकरदाता बहिष्करण: संबंधित निर्धारण वर्ष में आयकर चुकाने वाले व्यक्ति (या PM-KISAN के तहत भूमिधारक परिवार) अपात्र हैं।"
    );
  }
  if (rules.womenOrGirlFocused) {
    needsConfirmation.push(
      "Women / girl-child beneficiary status must be confirmed on official application."
    );
    needsConfirmationTe.push(
      "మహిళా / బాలికా లబ్ధిదారు షరతు అధికారిక దరఖాస్తు సమయంలో నిర్ధారించబడుతుంది."
    );
    needsConfirmationHi.push(
      "आधिकारिक आवेदन के समय महिला / बालिका लाभार्थी स्थिति की पुष्टि होनी आवश्यक है।"
    );
  }
  if (rules.requiresAdultFemaleLpgHolder) {
    needsConfirmation.push(
      "Requires an adult woman (18+) holding an active AP White Rice Card and an active domestic LPG connection strictly in her name."
    );
    needsConfirmationTe.push(
      "18+ మహిళ పేరుమీద చురుకైన AP వైట్ రైస్ కార్డ్ మరియు గృహ LPG కనెక్షన్ తప్పనిసరిగా ఉండాలి."
    );
    needsConfirmationHi.push(
      "सक्रिय AP व्हाइट राइस कार्ड और विशेष रूप से अपने नाम पर सक्रिय घरेलू LPG कनेक्शन रखने वाली वयस्क महिला (18+) आवश्यक है।"
    );
  }
  if (rules.seccOrListBasedSelection) {
    needsConfirmation.push(
      "List-based selection: Beneficiary eligibility is determined through official databases/waitlists (SECC-2011, Awaas+, Gram Sabha, or PM-JAY lists) rather than an open self-enrollment form."
    );
    needsConfirmationTe.push(
      "జాబితా ఆధారిత ఎంపిక: సాధారణ దరఖాస్తు ద్వారా కాకుండా SECC-2011 / Awaas+ / గ్రామసభ / PM-JAY అధికారిక జాబితాల ఆధారంగా అర్హత నిర్ణయించబడుతుంది."
    );
    needsConfirmationHi.push(
      "सूची-आधारित चयन: लाभार्थी पात्रता खुले स्व-पंजीकरण फॉर्म के बजाय आधिकारिक डेटाबेस/प्रतीक्षा सूची (SECC-2011, Awaas+, ग्राम सभा या PM-JAY सूचियों) से तय होती है।"
    );
  }
  if (rules.aggregateSubSchemes) {
    needsConfirmation.push(
      "Portal aggregates multiple Central/State schemes with different income limits, marks cutoffs, and scholarship amounts — check your specific scheme's notice on NSP."
    );
    needsConfirmationTe.push(
      "NSP పోర్టల్‌లో వేర్వేరు ఆదాయ పరిమితులు, మార్కులు మరియు స్కాలర్‌షిప్ మొత్తాలతో అనేక పథకాలు ఉంటాయి; మీ పథకం నిబంధనలను విడిగా చూడండి."
    );
    needsConfirmationHi.push(
      "पोर्टल अलग-अलग आय सीमा, अंक कटऑफ और छात्रवृत्ति राशि वाली कई केंद्रीय/राज्य योजनाओं को एकत्रित करता है — NSP पर अपनी विशिष्ट योजना की सूचना देखें।"
    );
  }
  if (scheme.verificationStatus === "outdated") {
    needsConfirmation.push(
      scheme.outdatedWarning ??
        "Recorded scheme information may be outdated — verify the current circular on the official government portal."
    );
    needsConfirmationTe.push(
      scheme.outdatedWarningTe ??
        "ఈ పథకం వివరాలు పాతవిగా ఉండవచ్చు — అధికారిక ప్రభుత్వ పోర్టల్‌లో తాజా ఉత్తర్వులను తనిఖీ చేయండి."
    );
    needsConfirmationHi.push(
      hi?.outdatedWarning ??
        "दर्ज योजना जानकारी पुरानी हो सकती है — आधिकारिक सरकारी पोर्टल पर वर्तमान परिपत्र जांचें।"
    );
  } else if (scheme.verificationStatus === "unavailable") {
    needsConfirmation.push(
      "Official scheme details are currently unavailable or under department revision — contact the official portal or Grama/Ward Sachivalayam."
    );
    needsConfirmationTe.push(
      "ప్రస్తుతం అధికారిక పథకం వివరాలు అందుబాటులో లేవు లేదా నవీకరణలో ఉన్నాయి — సంబంధిత ప్రభుత్వ పోర్టల్‌ను తనిఖీ చేయండి."
    );
    needsConfirmationHi.push(
      "आधिकारिक योजना विवरण वर्तमान में अनुपलब्ध हैं या विभाग द्वारा संशोधित किए जा रहे हैं — आधिकारिक पोर्टल या ग्राम/वार्ड सचिवालय से संपर्क करें।"
    );
  }
  if (scheme.lastVerified === null) {
    needsConfirmation.push(
      "Current Government Order (GO) / official verification date is unconfirmed — check official state portal updates directly."
    );
    needsConfirmationTe.push(
      "తాజా ప్రభుత్వ ఉత్తర్వు (GO) / ధృవీకరణ తేదీ ఇంకా నిర్ధారించబడలేదు — రాష్ట్ర అధికారిక పోర్టల్‌లో నేరుగా తనిఖీ చేయండి."
    );
    needsConfirmationHi.push(
      "वर्तमान सरकारी आदेश (GO) / आधिकारिक सत्यापन तिथि की पुष्टि अभी नहीं हुई है — सीधे आधिकारिक राज्य पोर्टल अपडेट जांचें।"
    );
  }
  needsConfirmation.push(
    `Departmental checks (e.g. e-KYC, Aadhaar bank seeding, Rice Card / land record exclusions) are verified strictly by ${scheme.department}. Final eligibility cannot be guaranteed.`
  );
  needsConfirmationTe.push(
    `e-KYC, బ్యాంక్ సీడింగ్, రైస్ కార్డ్ / భూమి రికార్డుల తనిఖీని ${scheme.departmentTe} నిర్వహిస్తుంది. తుది అర్హత ప్రభుత్వం మాత్రమే నిర్ణయిస్తుంది.`
  );
  needsConfirmationHi.push(
    `विभागीय जांच (जैसे e-KYC, आधार बैंक सीडिंग, राइस कार्ड / भूमि रिकॉर्ड बहिष्करण) सख्ती से ${hi?.department ?? scheme.department} द्वारा सत्यापित की जाती है। अंतिम पात्रता की गारंटी नहीं दी जा सकती।`
  );

  const clampedScore = Math.max(0, Math.min(100, score));
  let relevance: SchemeEligibilityMatch["relevance"] = "possible-match";

  const isUniversalSeniorPmjay =
    scheme.slug === "ayushman-bharat-pmjay" && profile.ageBand === "70-plus";
  const blockAutoStrongFit =
    (rules.seccOrListBasedSelection && !isUniversalSeniorPmjay) ||
    Boolean(rules.requiresAdultFemaleLpgHolder) ||
    scheme.verificationStatus === "outdated" ||
    scheme.verificationStatus === "unavailable";

  if (hardMismatch || clampedScore < 40) {
    relevance = "unlikely-match";
  } else if (
    !blockAutoStrongFit &&
    satisfiedConditions.length >= 2 &&
    clampedScore >= 70
  ) {
    relevance = "strong-match";
  }

  let whyRelevant = `Potentially relevant (${scheme.governmentLevel} scheme under ${scheme.department}) offering ${scheme.benefits[0]}`;
  let whyRelevantTe = `${scheme.departmentTe} ద్వారా అమలయ్యే ${scheme.governmentLevel === "Central" ? "కేంద్ర" : "రాష్ట్ర"} పథకం: ${scheme.benefitsTe[0]}`;
  let whyRelevantHi = `${hi?.department ?? scheme.department} के अंतर्गत ${scheme.governmentLevel === "Central" ? "केंद्रीय" : "राज्य"} योजना: ${hi?.benefits[0] ?? scheme.benefits[0]}`;

  if (hasActiveProfileFilters(profile)) {
    if (relevance === "strong-match") {
      whyRelevant = `Strong alignment based on your non-sensitive profile (${satisfiedConditions.length} criteria align). Official portal verification is still required.`;
      whyRelevantTe = `మీరు ఇచ్చిన వివరాల ప్రకారం (${satisfiedConditions.length} అంశాలు సరిపోలాయి) ఇది మీకు బాగా సరిపోయే అవకాశం ఉంది. అధికారిక పోర్టల్ తనిఖీ తప్పనిసరి.`;
      whyRelevantHi = `आपकी गैर-संवेदनशील प्रोफ़ाइल के आधार पर मजबूत मिलान (${satisfiedConditions.length} मानदंड मेल खाते हैं)। आधिकारिक पोर्टल पर सत्यापन अभी भी आवश्यक है।`;
    } else if (relevance === "unlikely-match") {
      whyRelevant = `Unlikely fit for your current inputs due to state, occupation, age, or income restrictions; verify exclusions directly if applying for another family member.`;
      whyRelevantTe = `మీరు ఇచ్చిన రాష్ట్రం, వృత్తి, వయస్సు లేదా ఆదాయ వివరాల ప్రకారం ఇది సరిపోలకపోవచ్చు; కుటుంబ సభ్యుల కోసం అయితే నిబంధనలు చూడండి.`;
      whyRelevantHi = `राज्य, व्यवसाय, आयु या आय प्रतिबंधों के कारण आपके वर्तमान इनपुट के लिए कम संभावित; यदि परिवार के किसी अन्य सदस्य के लिए आवेदन कर रहे हैं तो नियम सीधे जांचें।`;
    }
  }

  return {
    scheme,
    relevance,
    score: clampedScore,
    whyRelevant,
    whyRelevantTe,
    whyRelevantHi,
    satisfiedConditions,
    satisfiedConditionsTe,
    satisfiedConditionsHi,
    needsConfirmation,
    needsConfirmationTe,
    needsConfirmationHi,
    missingInformation,
    missingInformationTe,
    missingInformationHi,
  };
}

export function matchSchemesToProfileWithHi(
  schemes: GovernmentScheme[],
  profile: SchemeProfileInput,
  schemesHiMap?: Record<string, SchemeHiTranslation>
): SchemeEligibilityMatch[] {
  const evaluated = schemes.map((scheme) =>
    evaluateSchemeEligibilityWithHi(scheme, profile, schemesHiMap?.[scheme.slug])
  );
  if (hasActiveProfileFilters(profile)) {
    evaluated.sort((a, b) => b.score - a.score);
  }
  return evaluated;
}
