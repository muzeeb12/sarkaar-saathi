import { ApplicationMode } from "@/types/portal";

export interface UIStrings {
  brandName: string;
  tagline: string;
  disclaimerBanner: string;
  nav: {
    home: string;
    assistant: string;
    journey: string;
    readiness: string;
    schemes: string;
    documents: string;
    updates: string;
    services: string;
    offices: string;
    howItWorks: string;
    checklist: string;
    privacy: string;
    login: string;
    citizenDemo: string;
    toggleMenu: string;
  };
  hero: {
    badge: string;
    heading: string;
    description: string;
    searchPlaceholder: string;
    exploreBtn: string;
    officesBtn: string;
    checklistCta: string;
    popularSearches: string;
    suggestedDocs: string;
    matchingDocs: string;
    noExactMatchPrefix: string;
    noExactMatchSuffix: string;
    previewLabel: string;
    previewTitle: string;
    prototypeTag: string;
    categoriesMetric: string;
    docGuidesMetric: string;
    lifeStagesMetric: string;
  };
  sections: {
    mostRequestedTag: string;
    viewAll18: string;
    quickAccessTitle: string;
    quickAccessSubtitle: string;
    tenDomainsTag: string;
    guidesSuffix: string;
    browseHub: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    milestonesTag: string;
    prepareChecklist: string;
    essentialDocsHeading: string;
    relatedServicesHeading: string;
    guideArrow: string;
    lifeEventsTitle: string;
    lifeEventsSubtitle: string;
    threeStepTag: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    interactiveToolTag: string;
    checklistPromoTitle: string;
    checklistPromoSubtitle: string;
    launchChecklistBtn: string;
    officialLinksTag: string;
    portalsTitle: string;
    portalsSubtitle: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  steps: {
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  directory: {
    badgeCountSuffix: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    filterByCategory: string;
    allCategories: string;
    availability: string;
    allModes: string;
    resetFilters: string;
    showingPrefix: string;
    showingOf: string;
    showingSuffix: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    showAllBtn: string;
    authorityPrefix: string;
  };
  detail: {
    detailedGuideBadge: string;
    informationalPrototypeBadge: string;
    issuingAuthority: string;
    saveGuide: string;
    saved: string;
    sec1: string;
    sec2: string;
    sec3: string;
    sec4: string;
    sec5: string;
    sec6: string;
    sec7: string;
    sec8: string;
    sec9: string;
    sec10: string;
    sec11: string;
    sec12: string;
    sec13: string;
    sampleVerifyLocally: string;
    demoReference: string;
    officialSitePrompt: string;
    visitOfficialSite: string;
    actionToolkit: string;
    openSmartChecklist: string;
    findNearbyOffice: string;
    prototypeNoticeTitle: string;
    prototypeNoticeBody: string;
    zeroDataTitle: string;
    zeroDataBodyPrefix: string;
    zeroDataBodySuffix: string;
    canApplyStatus: Record<
      "Yes (Fully Online)" | "Partially (Online + Biometric/Verification)" | "No (In-Person Visit Required)",
      string
    >;
  };
  offices: {
    badge: string;
    heading: string;
    subtitle: string;
    resetDemoBtn: string;
    districtLabel: string;
    mandalLabel: string;
    officeTypeLabel: string;
    allDistricts: string;
    allMandals: string;
    allOfficeTypes: string;
    searchLabel: string;
    searchPlaceholder: string;
    foundSuffix: string;
    clickCardHint: string;
    noOfficesTitle: string;
    noOfficesDesc: string;
    mapPreviewLabel: string;
    zoomIn: string;
    zoomOut: string;
    legendMeeSeva: string;
    legendTahsildar: string;
    legendMro: string;
    legendCollectorate: string;
    sampleOfficeEntry: string;
    mandalSuffix: string;
    districtSuffix: string;
    searchOnMaps: string;
    sampleAddress: string;
    landmarkPrefix: string;
    workingHoursDemo: string;
    helplinePlaceholder: string;
    servicesHandled: string;
  };
  checklist: {
    badge: string;
    ruleBadge: string;
    heading: string;
    subtitle: string;
    stateLabel: string;
    districtLabel: string;
    docTypeLabel: string;
    selectDocPlaceholder: string;
    generateBtn: string;
    readinessSuffix: string;
    itemsOf: string;
    itemsReady: string;
    completeSuffix: string;
    requiredTitle: string;
    supportingTitle: string;
    originalsTitle: string;
    onlineAvailability: string;
    relevantDept: string;
    applyOnPrefix: string;
    readFullGuide: string;
    unavailableTitle: string;
    unavailableDescPrefix: string;
    unavailableDescSuffix: string;
    browseDirectoryBtn: string;
  };
  modal: {
    closeModal: string;
    demoSessionSuffix: string;
    savedGuidesTitle: string;
    noSavedGuides: string;
    openArrow: string;
    signOutDemo: string;
    continueBrowsing: string;
    demoPreviewBadge: string;
    signInTitle: string;
    signInDesc: string;
    privacyPledgeTitle: string;
    privacyPledgeBody: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    enterDemoBtn: string;
  };
  footer: {
    description: string;
    zeroPiiBadge: string;
    platformTools: string;
    officeLocatorLabel: string;
    howItWorksFaqs: string;
    privacyDisclosures: string;
    popularGuides: string;
    officialPortals: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    copyright: string;
    privacyLink: string;
    builtForIndia: string;
  };
  common: {
    viewDetails: string;
    demoDataBadge: string;
    officialPortal: string;
    learnMore: string;
    backToDirectory: string;
    backToHome: string;
    generateChecklist: string;
    search: string;
    skipToContent: string;
    reset: string;
    print: string;
    modes: Record<ApplicationMode, string>;
  };
}

export const UI_COPY_CORE: Record<"en" | "te", UIStrings> = {
  en: {
    brandName: "SARKAAR SAATHI",
    tagline: "An AI-powered citizen services guidance platform.",
    disclaimerBanner:
      "Independent Citizen Information Prototype — Not an official Government of India website. Fees, timelines, and sample offices marked as Demonstration Data.",
    nav: {
      home: "Home",
      assistant: "Saathi AI",
      journey: "Journey",
      readiness: "Readiness",
      schemes: "Schemes",
      documents: "Documents",
      updates: "Updates",
      services: "Services",
      offices: "Office Locator",
      howItWorks: "How It Works",
      checklist: "Smart Checklist",
      privacy: "Privacy",
      login: "Login (Demo)",
      citizenDemo: "Demo Citizen",
      toggleMenu: "Toggle Menu",
    },
    hero: {
      badge: "Citizen Services Guide • Prototype",
      heading: "Government Services, Simplified for Every Indian.",
      description:
        "Sarkaar Saathi helps citizens discover government schemes, understand eligibility, prepare documents and navigate government services through multilingual AI-powered guidance.",
      searchPlaceholder:
        "Search any certificate or ID (e.g. Income Certificate, Aadhaar, PAN, EWS)...",
      exploreBtn: "Explore Documents",
      officesBtn: "Find Government Offices",
      checklistCta: "Smart Checklist →",
      popularSearches: "Popular:",
      suggestedDocs: "Suggested Documents",
      matchingDocs: "Matching Document Guides",
      noExactMatchPrefix: "No exact match for",
      noExactMatchSuffix: "Press Search to browse all 18 documents.",
      previewLabel: "Citizen Readiness Preview",
      previewTitle: "18 Verified Document Guides",
      prototypeTag: "Prototype",
      categoriesMetric: "Categories",
      docGuidesMetric: "Doc Guides",
      lifeStagesMetric: "Life Stages",
    },
    sections: {
      mostRequestedTag: "Most Requested",
      viewAll18: "View all 18 documents",
      quickAccessTitle: "Quick Access Services",
      quickAccessSubtitle:
        "Jump directly into step-by-step requirements and official portal links for India's most requested citizen documents.",
      tenDomainsTag: "10 Citizen Domains",
      guidesSuffix: "Guides",
      browseHub: "Browse Hub",
      categoriesTitle: "Explore By Category",
      categoriesSubtitle:
        "Browse organized citizen documentation across 10 essential public service domains.",
      milestonesTag: "Life Milestones",
      prepareChecklist: "Prepare Checklist",
      essentialDocsHeading: "Essential Documents for This Stage",
      relatedServicesHeading: "Related Citizen Services & Actions",
      guideArrow: "Guide →",
      lifeEventsTitle: "Government Documents for Every Stage of Life.",
      lifeEventsSubtitle:
        "Select a life milestone to view the exact certificates, registrations, and portals you will need.",
      threeStepTag: "3-Step Process",
      howItWorksTitle: "How Sarkaar Saathi Works",
      howItWorksSubtitle:
        "Three clear steps from confusion to readiness before you visit a portal or MeeSeva counter.",
      interactiveToolTag: "Interactive Citizen Tool",
      checklistPromoTitle: "Prepare Before You Apply with Smart Document Checklist",
      checklistPromoSubtitle:
        "Select your state, district, and certificate type to generate an interactive, checkable preparation list.",
      launchChecklistBtn: "Launch Smart Checklist",
      officialLinksTag: "Official Outbound Links",
      portalsTitle: "Verified Official Government Portals",
      portalsSubtitle:
        "Direct outbound links to official central and state service portals. We never process applications or collect sensitive IDs.",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle:
        "Clear answers about how this informational guide works and what to verify before applying.",
    },
    steps: {
      step1Title: "Find Your Document",
      step1Desc:
        "Search by certificate name, browse 10 service categories, or pick your current life stage.",
      step2Title: "Understand the Requirements",
      step2Desc:
        "Review eligibility, supporting proofs, originals to carry, and sample fee/timeline guidance in plain language.",
      step3Title: "Apply Through the Official Portal or Visit the Relevant Office",
      step3Desc:
        "Follow verified official links to apply online or locate nearby MeeSeva, Tahsildar, and MRO offices.",
    },
    directory: {
      badgeCountSuffix: "Sample Guides Available",
      heading: "Document Directory",
      subtitle:
        "Browse Indian identity documents, revenue certificates, academic proofs, and property records. Click any guide for eligibility, required documents, and official portals.",
      searchPlaceholder: "Filter by name, authority, or keyword...",
      filterByCategory: "Filter by Category",
      allCategories: "All Categories",
      availability: "Availability:",
      allModes: "All Modes",
      resetFilters: "Reset Filters",
      showingPrefix: "Showing",
      showingOf: "of",
      showingSuffix: "documents",
      noMatchesTitle: "No matching documents found",
      noMatchesDesc: "Try clearing your search query or switching category filters.",
      showAllBtn: "Show All Documents",
      authorityPrefix: "Authority:",
    },
    detail: {
      detailedGuideBadge: "Detailed Sample Guide",
      informationalPrototypeBadge: "Informational Guide Prototype",
      issuingAuthority: "Issuing Authority:",
      saveGuide: "Save Guide",
      saved: "Saved",
      sec1: "1. What is this document?",
      sec2: "2. Why is it required?",
      sec3: "3. Who is eligible?",
      sec4: "4. Where can you apply?",
      sec5: "5. Can you apply from home?",
      sec6: "6. Required Documents",
      sec7: "7. Original Documents to Carry",
      sec8: "8. Photocopy Requirements",
      sec9: "9. Application Fees",
      sec10: "10. Expected Processing Time",
      sec11: "11. Application Procedure",
      sec12: "12. Official Website",
      sec13: "13. Frequently Asked Questions",
      sampleVerifyLocally: "Sample List — Verify Locally",
      demoReference: "Demo Reference",
      officialSitePrompt:
        "Always submit applications and verify exact statutory fees only through the official government portal below:",
      visitOfficialSite: "Visit Official Site",
      actionToolkit: "Citizen Action Toolkit",
      openSmartChecklist: "Open Smart Checklist",
      findNearbyOffice: "Find Nearby Office",
      prototypeNoticeTitle: "Prototype Notice:",
      prototypeNoticeBody:
        "You cannot obtain certificates through Sarkaar Saathi. Fee ranges, photocopy counts, and timelines are demonstration estimates unless verified on official portals.",
      zeroDataTitle: "Zero Data Collection",
      zeroDataBodyPrefix:
        "Never share your Aadhaar number, PAN, bank details, or OTPs on informational guide websites. Only enter sensitive details on verified",
      zeroDataBodySuffix: "portals.",
      canApplyStatus: {
        "Yes (Fully Online)": "Yes (Fully Online)",
        "Partially (Online + Biometric/Verification)": "Partially (Online + Biometric/Verification)",
        "No (In-Person Visit Required)": "No (In-Person Visit Required)",
      },
    },
    offices: {
      badge: "Nellore District Featured",
      heading: "Government Office Locator",
      subtitle:
        "Locate nearby MeeSeva Centres, Tahsildar Offices, Mandal Revenue Offices (MRO), and District Collectorates. Addresses and phone numbers below are sample demonstration placeholders.",
      resetDemoBtn: "Reset to Nellore Demo",
      districtLabel: "District",
      mandalLabel: "Mandal",
      officeTypeLabel: "Office Category",
      allDistricts: "All Districts",
      allMandals: "All Mandals",
      allOfficeTypes: "All Office Types",
      searchLabel: "Search Office / Service",
      searchPlaceholder: "e.g. Kavali, MeeSeva, EWS...",
      foundSuffix: "Sample Offices Found",
      clickCardHint: "Click card to highlight on map",
      noOfficesTitle: "No matching offices",
      noOfficesDesc: "Try selecting 'All Districts' or 'All Mandals'.",
      mapPreviewLabel: "Interactive Map Preview (No API Key Required — Demo Markers)",
      zoomIn: "Zoom in map",
      zoomOut: "Zoom out map",
      legendMeeSeva: "MeeSeva",
      legendTahsildar: "Tahsildar",
      legendMro: "MRO",
      legendCollectorate: "Collectorate",
      sampleOfficeEntry: "Sample Office Entry",
      mandalSuffix: "Mandal",
      districtSuffix: "District",
      searchOnMaps: "Search on Google Maps",
      sampleAddress: "Sample Address",
      landmarkPrefix: "Landmark:",
      workingHoursDemo: "Working Hours (Demo)",
      helplinePlaceholder: "Helpline Placeholder",
      servicesHandled: "Services Handled Here",
    },
    checklist: {
      badge: "Interactive Preparation Tool",
      ruleBadge: "Sample State & Document Rules",
      heading: "Smart Document Checklist",
      subtitle:
        "Select your State, District, and Certificate type to generate a tailored readiness checklist. Tick off documents as you gather them before applying.",
      stateLabel: "State",
      districtLabel: "District",
      docTypeLabel: "Document Type",
      selectDocPlaceholder: "Select a document...",
      generateBtn: "Generate Checklist",
      readinessSuffix: "Readiness",
      itemsOf: "of",
      itemsReady: "items ready",
      completeSuffix: "% Complete",
      requiredTitle: "Required Document Checklist",
      supportingTitle: "Supporting Documents",
      originalsTitle: "Original Documents to Carry",
      onlineAvailability: "Online Availability",
      relevantDept: "Relevant Government Department",
      applyOnPrefix: "Apply on",
      readFullGuide: "Read Full 13-Step Guide →",
      unavailableTitle: "Checklist Unavailable",
      unavailableDescPrefix: "We could not find a dedicated readiness checklist for",
      unavailableDescSuffix:
        "Select any supported document from the dropdown above and click Generate Checklist, or return to the Document Directory.",
      browseDirectoryBtn: "Browse Document Directory",
    },
    modal: {
      closeModal: "Close modal",
      demoSessionSuffix: "Demo Session",
      savedGuidesTitle: "Saved Document Guides",
      noSavedGuides: "No saved guides yet. Bookmark any document to keep it handy here.",
      openArrow: "Open →",
      signOutDemo: "Sign Out Demo",
      continueBrowsing: "Continue Browsing",
      demoPreviewBadge: "Demo-Only Citizen Preview",
      signInTitle: "Sign In to Demo Workspace",
      signInDesc:
        "Preview personalized document bookmarks in this frontend prototype. No real credentials are stored.",
      privacyPledgeTitle: "Privacy Pledge:",
      privacyPledgeBody:
        "Do not enter Aadhaar numbers, PAN numbers, OTPs, or sensitive personal data.",
      displayNameLabel: "Display Name (Demo Only)",
      displayNamePlaceholder: "e.g. Karthik Reddy",
      cityLabel: "City / District (Optional)",
      cityPlaceholder: "e.g. Nellore, Andhra Pradesh",
      enterDemoBtn: "Enter Citizen Demo",
    },
    footer: {
      description:
        "An independent citizen-first guidance prototype helping Indians understand documentation requirements, eligibility, and official portals cleanly.",
      zeroPiiBadge: "Zero PII collected. No Aadhaar/PAN input.",
      platformTools: "Platform Tools",
      officeLocatorLabel: "Office Locator (Nellore Demo)",
      howItWorksFaqs: "How It Works & FAQs",
      privacyDisclosures: "Privacy Policy & Disclosures",
      popularGuides: "Popular Guides",
      officialPortals: "Official Govt Portals",
      disclaimerTitle: "Informational Disclaimer:",
      disclaimerBody:
        "Sarkaar Saathi is an independent frontend demonstration prototype and is not affiliated with the Government of India or any State Government. Sample fees, processing times, photocopy estimates, and Nellore office entries are labeled as demonstration data. Always confirm official procedures on the respective government portal before applying.",
      copyright: "© 2026 Sarkaar Saathi Prototype • Informational Citizen Guide",
      privacyLink: "Privacy Policy",
      builtForIndia: "Built for Citizens Across India",
    },
    common: {
      viewDetails: "View Details",
      demoDataBadge: "Demonstration Data",
      officialPortal: "Official Portal",
      learnMore: "Learn more",
      backToDirectory: "Back to Document Directory",
      backToHome: "Back to Home",
      generateChecklist: "Generate Checklist",
      search: "Search",
      skipToContent: "Skip to main content",
      reset: "Reset",
      print: "Print",
      modes: {
        Online: "Online",
        "Partially Online": "Partially Online",
        Offline: "Offline",
      },
    },
  },
  te: {
    brandName: "SARKAAR SAATHI",
    tagline: "AI-ఆధారిత పౌర సేవల మార్గదర్శి వేదిక.",
    disclaimerBanner:
      "స్వతంత్ర పౌర సమాచార ప్రోటోటైప్ — ఇది భారత ప్రభుత్వ అధికారిక వెబ్‌సైట్ కాదు. రుసుములు, సమయాలు మరియు నమూనా కార్యాలయాలు ప్రదర్శన డేటా (Demo) మాత్రమే.",
    nav: {
      home: "హోమ్",
      assistant: "సాథీ AI",
      journey: "ప్రయాణ గైడ్",
      readiness: "సంసిద్ధత",
      schemes: "పథకాలు",
      documents: "పత్రాలు",
      updates: "అప్‌డేట్ ఎక్స్‌ప్లోరర్",
      services: "సేవలు",
      offices: "కార్యాలయాల శోధన",
      howItWorks: "ఎలా పనిచేస్తుంది",
      checklist: "స్మార్ట్ చెక్‌లిస్ట్",
      privacy: "గోప్యత",
      login: "లాగిన్ (డెమో)",
      citizenDemo: "డెమో పౌరుడు",
      toggleMenu: "మెనూ తెరువు/మూయు",
    },
    hero: {
      badge: "పౌర సేవల మార్గదర్శి • ప్రోటోటైప్",
      heading: "ప్రభుత్వ సేవలు, ప్రతి భారతీయుడికి సులభతరం.",
      description:
        "ప్రభుత్వ పథకాలను కనుగొనడం, అర్హతను అర్థం చేసుకోవడం, అవసరమైన పత్రాలను సిద్ధం చేయడం మరియు బహుభాషా AI మార్గదర్శకత్వంతో ప్రభుత్వ సేవలను సులభంగా పొందడంలో Sarkaar Saathi పౌరులకు సహాయపడుతుంది.",
      searchPlaceholder:
        "ఏదైనా సర్టిఫికెట్ లేదా ID శోధించండి (ఉదా. ఆదాయ ధృవీకరణ, ఆధార్, పాన్, EWS)...",
      exploreBtn: "పత్రాలను చూడండి",
      officesBtn: "ప్రభుత్వ కార్యాలయాలను కనుగొనండి",
      checklistCta: "స్మార్ట్ చెక్‌లిస్ట్ →",
      popularSearches: "ప్రసిద్ధ శోధనలు:",
      suggestedDocs: "సూచించిన పత్రాలు",
      matchingDocs: "సరిపోయే పత్రాల మార్గదర్శులు",
      noExactMatchPrefix: "దీనికి సరిపోలే పత్రం లేదు:",
      noExactMatchSuffix: "మొత్తం 18 పత్రాలను చూడటానికి శోధన నొక్కండి.",
      previewLabel: "పౌర సంసిద్ధత సమీక్ష",
      previewTitle: "18 పత్రాల మార్గదర్శి వివరాలు",
      prototypeTag: "ప్రోటోటైప్",
      categoriesMetric: "వర్గాలు",
      docGuidesMetric: "మార్గదర్శులు",
      lifeStagesMetric: "జీవిత దశలు",
    },
    sections: {
      mostRequestedTag: "అత్యధికంగా కోరే సేవలు",
      viewAll18: "మొత్తం 18 పత్రాలు చూడండి",
      quickAccessTitle: "త్వరిత సేవలు",
      quickAccessSubtitle:
        "భారతదేశంలో అత్యధికంగా అవసరమయ్యే పౌర పత్రాల కోసం దశలవారీ వివరాలు మరియు అధికారిక పోర్టల్ లింక్‌లను చూడండి.",
      tenDomainsTag: "10 పౌర సేవా రంగాలు",
      guidesSuffix: "మార్గదర్శులు",
      browseHub: "హబ్ చూడండి",
      categoriesTitle: "వర్గం వారీగా అన్వేషించండి",
      categoriesSubtitle:
        "10 ప్రధాన పౌర సేవా రంగాలలో క్రమబద్ధమైన ప్రభుత్వ పత్రాల సమాచారాన్ని పరిశీలించండి.",
      milestonesTag: "జీవిత మైలురాళ్ళు",
      prepareChecklist: "చెక్‌లిస్ట్ సిద్ధం చేయండి",
      essentialDocsHeading: "ఈ దశకు అవసరమైన ముఖ్య పత్రాలు",
      relatedServicesHeading: "సంబంధిత పౌర సేవలు & చర్యలు",
      guideArrow: "మార్గదర్శి →",
      lifeEventsTitle: "జీవితంలోని ప్రతి దశకు ప్రభుత్వ పత్రాలు.",
      lifeEventsSubtitle:
        "మీ జీవిత దశను ఎంచుకుని, అవసరమైన సర్టిఫికెట్లు మరియు సేవలను తెలుసుకోండి.",
      threeStepTag: "3-దశల విధానం",
      howItWorksTitle: "Sarkaar Saathi ఎలా పనిచేస్తుంది",
      howItWorksSubtitle:
        "పోర్టల్ లేదా మీసేవ కేంద్రానికి వెళ్ళే ముందు మూడు సులభమైన దశల్లో పూర్తి అవగాహన పొందండి.",
      interactiveToolTag: "ఇంటరాక్టివ్ పౌర సాధనం",
      checklistPromoTitle: "స్మార్ట్ డాక్యుమెంట్ చెక్‌లిస్ట్‌తో ముందుగానే సిద్ధం కండి",
      checklistPromoSubtitle:
        "మీ రాష్ట్రం, జిల్లా మరియు పత్రం రకాన్ని ఎంచుకుని ఇంటరాక్టివ్ చెక్‌లిస్ట్‌ను రూపొందించండి.",
      launchChecklistBtn: "స్మార్ట్ చెక్‌లిస్ట్ ప్రారంభించండి",
      officialLinksTag: "అధికారిక బాహ్య లింక్‌లు",
      portalsTitle: "అధికారిక ప్రభుత్వ పోర్టల్‌లు",
      portalsSubtitle:
        "కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ అధికారిక పోర్టల్‌లకు నేరుగా లింక్‌లు. మేము దరఖాస్తులను స్వీకరించము లేదా వ్యక్తిగత IDలను సేకరించము.",
      faqTitle: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      faqSubtitle:
        "ఈ సమాచార వేదిక ఎలా పనిచేస్తుందో మరియు దరఖాస్తుకు ముందు ఏమి తనిఖీ చేయాలో తెలుసుకోండి.",
    },
    steps: {
      step1Title: "మీ పత్రాన్ని కనుగొనండి",
      step1Desc:
        "సర్టిఫికెట్ పేరుతో శోధించండి, 10 సేవా వర్గాలను బ్రౌజ్ చేయండి లేదా మీ జీవిత దశను ఎంచుకోండి.",
      step2Title: "అవసరాలను అర్థం చేసుకోండి",
      step2Desc:
        "అర్హత, సహాయక పత్రాలు, తీసుకెళ్లాల్సిన ఒరిజినల్స్ మరియు నమూనా రుసుము వివరాలను సులభంగా చదవండి.",
      step3Title: "అధికారిక పోర్టల్‌లో దరఖాస్తు చేయండి లేదా కార్యాలయాన్ని సందర్శించండి",
      step3Desc:
        "ఆన్‌లైన్ దరఖాస్తు కోసం అధికారిక లింక్‌లను అనుసరించండి లేదా సమీప మీసేవ, తహసీల్దార్, MRO కార్యాలయాలను కనుగొనండి.",
    },
    directory: {
      badgeCountSuffix: "నమూనా మార్గదర్శులు అందుబాటులో ఉన్నాయి",
      heading: "పత్రాల డైరెక్టరీ",
      subtitle:
        "భారతీయ గుర్తింపు పత్రాలు, రెవెన్యూ సర్టిఫికెట్లు, విద్యా పత్రాలు మరియు భూమి రికార్డులను అన్వేషించండి. అర్హత, అవసరమైన పత్రాలు మరియు అధికారిక పోర్టల్‌ల కోసం ఏదైనా కార్డుపై క్లిక్ చేయండి.",
      searchPlaceholder: "పేరు, శాఖ లేదా కీవర్డ్ ద్వారా వెతకండి...",
      filterByCategory: "వర్గం వారీగా ఫిల్టర్ చేయండి",
      allCategories: "అన్ని వర్గాలు",
      availability: "లభ్యత:",
      allModes: "అన్ని విధానాలు",
      resetFilters: "ఫిల్టర్లను రీసెట్ చేయండి",
      showingPrefix: "చూపిస్తున్నది",
      showingOf: "లో",
      showingSuffix: "పత్రాలు",
      noMatchesTitle: "సరిపోయే పత్రాలు కనుగొనబడలేదు",
      noMatchesDesc: "మీ శోధన పదాలను లేదా వర్గ ఫిల్టర్లను మార్చి ప్రయత్నించండి.",
      showAllBtn: "అన్ని పత్రాలను చూపించు",
      authorityPrefix: "జారీ చేసే అధికారి:",
    },
    detail: {
      detailedGuideBadge: "వివరమైన నమూనా మార్గదర్శి",
      informationalPrototypeBadge: "సమాచార మార్గదర్శి ప్రోటోటైప్",
      issuingAuthority: "జారీ చేసే సంస్థ:",
      saveGuide: "సేవ్ చేయండి",
      saved: "సేవ్ అయింది",
      sec1: "1. ఈ పత్రం అంటే ఏమిటి?",
      sec2: "2. ఇది ఎందుకు అవసరం?",
      sec3: "3. ఎవరు అర్హులు?",
      sec4: "4. ఎక్కడ దరఖాస్తు చేయాలి?",
      sec5: "5. ఇంటి నుండే దరఖాస్తు చేయవచ్చా?",
      sec6: "6. అవసరమైన పత్రాలు",
      sec7: "7. తీసుకెళ్లాల్సిన ఒరిజినల్ పత్రాలు",
      sec8: "8. ఫోటోకాపీ (జిరాక్స్) అవసరాలు",
      sec9: "9. దరఖాస్తు రుసుము",
      sec10: "10. అంచనా ప్రాసెసింగ్ సమయం",
      sec11: "11. దరఖాస్తు విధానం",
      sec12: "12. అధికారిక వెబ్‌సైట్",
      sec13: "13. తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      sampleVerifyLocally: "నమూనా జాబితా — స్థానికంగా నిర్ధారించుకోండి",
      demoReference: "డెమో సూచన",
      officialSitePrompt:
        "దరఖాస్తులను సమర్పించడానికి మరియు ఖచ్చితమైన ప్రభుత్వ రుసుములను తెలుసుకోవడానికి ఎల్లప్పుడూ క్రింది అధికారిక పోర్టల్‌ను మాత్రమే ఉపయోగించండి:",
      visitOfficialSite: "అధికారిక సైట్‌కు వెళ్ళండి",
      actionToolkit: "పౌర సహాయక సాధనాలు",
      openSmartChecklist: "స్మార్ట్ చెక్‌లిస్ట్ తెరవండి",
      findNearbyOffice: "సమీప కార్యాలయాన్ని కనుగొనండి",
      prototypeNoticeTitle: "ప్రోటోటైప్ గమనిక:",
      prototypeNoticeBody:
        "Sarkaar Saathi ద్వారా మీరు సర్టిఫికెట్లను నేరుగా పొందలేరు. రుసుములు, కాపీల సంఖ్య మరియు సమయాలు అధికారిక పోర్టల్‌లో నిర్ధారించే వరకు ప్రదర్శన అంచనాలు మాత్రమే.",
      zeroDataTitle: "వ్యక్తిగత డేటా సేకరణ లేదు",
      zeroDataBodyPrefix:
        "సమాచార మార్గదర్శి వెబ్‌సైట్‌లలో మీ ఆధార్ సంఖ్య, పాన్, బ్యాంక్ వివరాలు లేదా OTPలను ఎప్పుడూ నమోదు చేయవద్దు. కేవలం ధృవీకరించబడిన",
      zeroDataBodySuffix: "పోర్టల్‌లలో మాత్రమే వివరాలు ఇవ్వండి.",
      canApplyStatus: {
        "Yes (Fully Online)": "అవును (పూర్తిగా ఆన్‌లైన్)",
        "Partially (Online + Biometric/Verification)": "పాక్షికంగా (ఆన్‌లైన్ + బయోమెట్రిక్/పరిశీలన)",
        "No (In-Person Visit Required)": "కాదు (నేరుగా కార్యాలయానికి వెళ్ళాలి)",
      },
    },
    offices: {
      badge: "నెల్లూరు జిల్లా ప్రధానం",
      heading: "ప్రభుత్వ కార్యాలయాల శోధన",
      subtitle:
        "సమీప మీసేవ కేంద్రాలు, తహసీల్దార్ కార్యాలయాలు, మండల రెవెన్యూ కార్యాలయాలు (MRO) మరియు జిల్లా కలెక్టరేట్‌లను కనుగొనండి. క్రింది చిరునామాలు మరియు ఫోన్ నంబర్లు నమూనా ప్రదర్శన డేటా మాత్రమే.",
      resetDemoBtn: "నెల్లూరు డెమోకు రీసెట్ చేయండి",
      districtLabel: "జిల్లా",
      mandalLabel: "మండలం",
      officeTypeLabel: "కార్యాలయ రకం",
      allDistricts: "అన్ని జిల్లాలు",
      allMandals: "అన్ని మండలాలు",
      allOfficeTypes: "అన్ని కార్యాలయ రకాలు",
      searchLabel: "కార్యాలయం / సేవ శోధించండి",
      searchPlaceholder: "ఉదా. కావలి, మీసేవ, EWS...",
      foundSuffix: "నమూనా కార్యాలయాలు దొరికాయి",
      clickCardHint: "మ్యాప్‌లో చూడటానికి కార్డుపై క్లిక్ చేయండి",
      noOfficesTitle: "సరిపోయే కార్యాలయాలు లేవు",
      noOfficesDesc: "'అన్ని జిల్లాలు' లేదా 'అన్ని మండలాలు' ఎంచుకుని ప్రయత్నించండి.",
      mapPreviewLabel: "ఇంటరాక్టివ్ మ్యాప్ సమీక్ష (API కీ అవసరం లేదు — డెమో మార్కర్లు)",
      zoomIn: "మ్యాప్ జూమ్ పెంచు",
      zoomOut: "మ్యాప్ జూమ్ తగ్గించు",
      legendMeeSeva: "మీసేవ",
      legendTahsildar: "తహసీల్దార్",
      legendMro: "MRO",
      legendCollectorate: "కలెక్టరేట్",
      sampleOfficeEntry: "నమూనా కార్యాలయ వివరం",
      mandalSuffix: "మండలం",
      districtSuffix: "జిల్లా",
      searchOnMaps: "Google Maps లో వెతకండి",
      sampleAddress: "నమూనా చిరునామా",
      landmarkPrefix: "గుర్తు:",
      workingHoursDemo: "పని వేళలు (డెమో)",
      helplinePlaceholder: "నమూనా హెల్ప్‌లైన్",
      servicesHandled: "ఇక్కడ అందే సేవలు",
    },
    checklist: {
      badge: "ఇంటరాక్టివ్ సంసిద్ధత సాధనం",
      ruleBadge: "నమూనా రాష్ట్ర & పత్ర నియమాలు",
      heading: "స్మార్ట్ డాక్యుమెంట్ చెక్‌లిస్ట్",
      subtitle:
        "మీ రాష్ట్రం, జిల్లా మరియు సర్టిఫికెట్ రకాన్ని ఎంచుకుని ప్రత్యేక సంసిద్ధత చెక్‌లిస్ట్‌ను రూపొందించండి. దరఖాస్తుకు ముందు సిద్ధం చేసిన పత్రాలను టిక్ చేయండి.",
      stateLabel: "రాష్ట్రం",
      districtLabel: "జిల్లా",
      docTypeLabel: "పత్రం రకం",
      selectDocPlaceholder: "పత్రాన్ని ఎంచుకోండి...",
      generateBtn: "చెక్‌లిస్ట్ రూపొందించండి",
      readinessSuffix: "సంసిద్ధత",
      itemsOf: "లో",
      itemsReady: "పత్రాలు సిద్ధం",
      completeSuffix: "% పూర్తి",
      requiredTitle: "అవసరమైన పత్రాల చెక్‌లిస్ట్",
      supportingTitle: "సహాయక పత్రాలు",
      originalsTitle: "తీసుకెళ్లాల్సిన ఒరిజినల్ పత్రాలు",
      onlineAvailability: "ఆన్‌లైన్ లభ్యత",
      relevantDept: "సంబంధిత ప్రభుత్వ శాఖ",
      applyOnPrefix: "దరఖాస్తు పోర్టల్:",
      readFullGuide: "పూర్తి 13-దశల మార్గదర్శి చదవండి →",
      unavailableTitle: "చెక్‌లిస్ట్ అందుబాటులో లేదు",
      unavailableDescPrefix: "ఈ పత్రం కోసం ప్రత్యేక చెక్‌లిస్ట్ కనుగొనబడలేదు:",
      unavailableDescSuffix:
        "పై జాబితా నుండి మద్దతు ఉన్న పత్రాన్ని ఎంచుకుని చెక్‌లిస్ట్ రూపొందించండి, లేదా పత్రాల డైరెక్టరీకి వెళ్ళండి.",
      browseDirectoryBtn: "పత్రాల డైరెక్టరీని చూడండి",
    },
    modal: {
      closeModal: "మోడల్ మూసివేయండి",
      demoSessionSuffix: "డెమో సెషన్",
      savedGuidesTitle: "సేవ్ చేసిన పత్రాల మార్గదర్శులు",
      noSavedGuides: "ఇంకా సేవ్ చేసిన మార్గదర్శులు లేవు. ఏదైనా పత్రాన్ని బుక్‌మార్క్ చేయండి.",
      openArrow: "తెరవండి →",
      signOutDemo: "డెమో సైన్ అవుట్",
      continueBrowsing: "బ్రౌజింగ్ కొనసాగించండి",
      demoPreviewBadge: "డెమో-మాత్రమే పౌర సమీక్ష",
      signInTitle: "డెమో వర్క్‌స్పేస్‌లో సైన్ ఇన్ చేయండి",
      signInDesc:
        "ఈ ఫ్రంటెండ్ ప్రోటోటైప్‌లో వ్యక్తిగత పత్రాల బుక్‌మార్క్‌లను చూడండి. అసలు వివరాలు సేవ్ చేయబడవు.",
      privacyPledgeTitle: "గోప్యతా హామీ:",
      privacyPledgeBody:
        "ఆధార్ సంఖ్యలు, పాన్ నంబర్లు, OTPలు లేదా సున్నితమైన వ్యక్తిగత వివరాలను నమోదు చేయవద్దు.",
      displayNameLabel: "ప్రదర్శన పేరు (డెమో మాత్రమే)",
      displayNamePlaceholder: "ఉదా. కార్తీక్ రెడ్డి",
      cityLabel: "నగరం / జిల్లా (ఐచ్ఛికం)",
      cityPlaceholder: "ఉదా. నెల్లూరు, ఆంధ్రప్రదేశ్",
      enterDemoBtn: "పౌర డెమోలోకి వెళ్ళండి",
    },
    footer: {
      description:
        "భారతీయులు ప్రభుత్వ పత్రాల అవసరాలు, అర్హత మరియు అధికారిక పోర్టల్‌లను సులభంగా అర్థం చేసుకోవడానికి రూపొందించిన స్వతంత్ర మార్గదర్శి ప్రోటోటైప్.",
      zeroPiiBadge: "వ్యక్తిగత డేటా సేకరణ లేదు. ఆధార్/పాన్ ఇన్‌పుట్ లేదు.",
      platformTools: "వేదిక సాధనాలు",
      officeLocatorLabel: "కార్యాలయాల శోధన (నెల్లూరు డెమో)",
      howItWorksFaqs: "ఎలా పనిచేస్తుంది & FAQలు",
      privacyDisclosures: "గోప్యతా విధానం & వివరణలు",
      popularGuides: "ప్రసిద్ధ మార్గదర్శులు",
      officialPortals: "అధికారిక ప్రభుత్వ పోర్టల్‌లు",
      disclaimerTitle: "సమాచార నిరాకరణ:",
      disclaimerBody:
        "Sarkaar Saathi ఒక స్వతంత్ర ఫ్రంటెండ్ ప్రోటోటైప్ మాత్రమే; ఇది భారత ప్రభుత్వం లేదా ఏ రాష్ట్ర ప్రభుత్వంతోనూ అనుబంధించబడలేదు. రుసుములు, సమయాలు, ఫోటోకాపీ అంచనాలు మరియు నెల్లూరు కార్యాలయ వివరాలు ప్రదర్శన డేటాగా గుర్తించబడ్డాయి. దరఖాస్తుకు ముందు అధికారిక పోర్టల్‌లో వివరాలను నిర్ధారించుకోండి.",
      copyright: "© 2026 Sarkaar Saathi ప్రోటోటైప్ • పౌర సమాచార మార్గదర్శి",
      privacyLink: "గోప్యతా విధానం",
      builtForIndia: "భారతదేశ పౌరులందరి కోసం",
    },
    common: {
      viewDetails: "వివరాలు చూడండి",
      demoDataBadge: "ప్రదర్శన డేటా (Demo)",
      officialPortal: "అధికారిక పోర్టల్",
      learnMore: "మరింత తెలుసుకోండి",
      backToDirectory: "పత్రాల డైరెక్టరీకి తిరిగి వెళ్ళండి",
      backToHome: "హోమ్‌కు తిరిగి వెళ్ళండి",
      generateChecklist: "చెక్‌లిస్ట్ రూపొందించండి",
      search: "శోధించండి",
      skipToContent: "ప్రధాన విషయానికి వెళ్ళండి",
      reset: "రీసెట్",
      print: "ప్రింట్",
      modes: {
        Online: "ఆన్‌లైన్",
        "Partially Online": "పాక్షిక ఆన్‌లైన్",
        Offline: "ఆఫ్‌లైన్",
      },
    },
  },
};
