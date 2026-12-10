"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Globe,
  MapPin,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  OfficeDetailPanel,
  officeTypeBadgeStyle,
} from "@/components/offices/OfficeDetailPanel";
import { OfficeMapCanvas } from "@/components/offices/OfficeMapCanvas";
import { DemoBadge } from "@/components/StatusBadge";
import { usePortal } from "@/context/PortalContext";
import { OFFICE_DISTRICTS, OFFICE_TYPES } from "@/data/officeMeta";
import { createLocalizer } from "@/lib/i18n";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";
import {
  OFFICIAL_OFFICE_LOCATORS,
  resolveDistrictLabel,
  resolveLocalizedOffice,
  resolveMandalLabel,
  resolveOfficeTypeLabel,
} from "@/lib/officeLocalization";
import { useOfficeTranslations } from "@/lib/useLazyHindiData";
import { OfficeLocation } from "@/types/portal";

export function OfficeLocatorClient({
  offices = [],
}: { offices?: OfficeLocation[] } = {}) {
  const { t, language } = usePortal();
  const L = createLocalizer(language);
  const [district, setDistrict] = useState<string>("Nellore");
  const [mandal, setMandal] = useState<string>("All Mandals");
  const [officeType, setOfficeType] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(offices[0]?.id ?? "");
  const [mapZoom, setMapZoom] = useState<number>(1);
  const detailsPanelRef = useRef<HTMLDivElement>(null);

  const { teBundle, hiBundle } = useOfficeTranslations(language, query);

  const availableMandals = useMemo(() => {
    const set = new Set<string>();
    offices.forEach((o) => {
      if (district === "All Districts" || o.district === district) {
        set.add(o.mandal);
      }
    });
    return ["All Mandals", ...Array.from(set)];
  }, [offices, district]);

  const sensitiveCheck = detectSensitiveInput(query);

  const filteredOffices = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : query.trim().toLowerCase();
    return offices.filter((office) => {
      const matchDistrict =
        district === "All Districts" || office.district === district;
      const matchMandal =
        mandal === "All Mandals" || office.mandal === mandal;
      const matchType = officeType === "All" || office.type === officeType;

      if (!q) {
        return matchDistrict && matchMandal && matchType;
      }

      const teOffice = teBundle?.entries[office.id];
      const hiOffice = hiBundle?.entries[office.id];
      const teDistrict = teBundle?.districts[office.district] ?? "";
      const hiDistrict = hiBundle?.districts[office.district] ?? "";
      const teMandal = teBundle?.mandals[office.mandal] ?? "";
      const hiMandal = hiBundle?.mandals[office.mandal] ?? "";

      const matchQuery =
        office.name.toLowerCase().includes(q) ||
        office.mandal.toLowerCase().includes(q) ||
        office.district.toLowerCase().includes(q) ||
        office.address.toLowerCase().includes(q) ||
        office.services.some((s) => s.toLowerCase().includes(q)) ||
        (teOffice?.name.toLowerCase().includes(q) ?? false) ||
        (teOffice?.address.toLowerCase().includes(q) ?? false) ||
        (teOffice?.services.some((s) => s.toLowerCase().includes(q)) ?? false) ||
        (hiOffice?.name.toLowerCase().includes(q) ?? false) ||
        (hiOffice?.address.toLowerCase().includes(q) ?? false) ||
        (hiOffice?.services.some((s) => s.toLowerCase().includes(q)) ?? false) ||
        teDistrict.toLowerCase().includes(q) ||
        hiDistrict.toLowerCase().includes(q) ||
        teMandal.toLowerCase().includes(q) ||
        hiMandal.toLowerCase().includes(q);

      return matchDistrict && matchMandal && matchType && matchQuery;
    });
  }, [
    offices,
    district,
    mandal,
    officeType,
    query,
    sensitiveCheck.isSensitive,
    teBundle,
    hiBundle,
  ]);

  const selectedOffice: OfficeLocation | undefined =
    filteredOffices.find((o) => o.id === selectedId) ?? filteredOffices[0];

  const handleDistrictChange = (val: string) => {
    setDistrict(val);
    setMandal("All Mandals");
  };

  const resetAll = () => {
    setDistrict("Nellore");
    setMandal("All Mandals");
    setOfficeType("All");
    setQuery("");
    setSelectedId(offices[0]?.id ?? "");
    setMapZoom(1);
  };

  const handleSelectMarker = (id: string) => {
    setSelectedId(id);
    detailsPanelRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t.offices.badge}
              </span>
              <DemoBadge />
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              {t.offices.heading}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.offices.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t.offices.resetDemoBtn}
          </button>
        </div>

        {/* Explicit Sample vs Verified Notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]"
            aria-hidden="true"
          />
          <span>
            {L(
              "Unverified Sample Directory Notice: The office cards and schematic coordinates below are illustrative Andhra Pradesh demonstration entries — not verified real-world addresses or live phone numbers. Always use the Verified Official Locators below (CSC, UIDAI, Passport Seva, MeeSeva) before visiting an office.",
              "అన్-వెరిఫైడ్ నమూనా డేటా గమనిక: క్రింద చూపిన కార్యాలయాల చిరునామాలు మరియు ఫోన్ నంబర్లు నమూనా ప్రదర్శన మాత్రమే (ధృవీకరించినవి కావు). అసలు కేంద్రాలను క్రింది అధికారిక లోకేటర్ పోర్టల్స్‌లో తనిఖీ చేయండి.",
              "असत्यापित नमूना डेटा सूचना: नीचे दिखाए गए कार्यालय कार्ड और निर्देशांक केवल आंध्र प्रदेश के उदाहरण हैं — ये सत्यापित वास्तविक पते या हेल्पलाइन नंबर नहीं हैं। कार्यालय जाने से पहले नीचे दिए गए आधिकारिक CSC, UIDAI, पासपोर्ट सेवा और मीसेवा लोकेटर अवश्य जांचें।"
            )}
          </span>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* District Filter */}
          <div>
            <label
              htmlFor="office-district-select"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.offices.districtLabel}
            </label>
            <select
              id="office-district-select"
              value={district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              {OFFICE_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d === "All Districts"
                    ? t.offices.allDistricts
                    : resolveDistrictLabel(d, language, teBundle, hiBundle)}
                </option>
              ))}
            </select>
          </div>

          {/* Mandal Filter */}
          <div>
            <label
              htmlFor="office-mandal-select"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.offices.mandalLabel}
            </label>
            <select
              id="office-mandal-select"
              value={mandal}
              onChange={(e) => setMandal(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              {availableMandals.map((m) => (
                <option key={m} value={m}>
                  {m === "All Mandals"
                    ? t.offices.allMandals
                    : resolveMandalLabel(m, language, teBundle, hiBundle)}
                </option>
              ))}
            </select>
          </div>

          {/* Office Category Filter */}
          <div>
            <label
              htmlFor="office-type-select"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.offices.officeTypeLabel}
            </label>
            <select
              id="office-type-select"
              value={officeType}
              onChange={(e) => setOfficeType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:bg-white"
            >
              {OFFICE_TYPES.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption === "All"
                    ? t.offices.allOfficeTypes
                    : resolveOfficeTypeLabel(
                        typeOption,
                        language,
                        teBundle,
                        hiBundle
                      )}
                </option>
              ))}
            </select>
          </div>

          {/* Keyword Search */}
          <div>
            <label
              htmlFor="office-search-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t.offices.searchLabel}
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2.5 focus-within:border-[#0B1F3A] focus-within:bg-white">
              <Search className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <input
                id="office-search-input"
                type="text"
                maxLength={INPUT_LIMITS.search}
                value={query}
                onChange={(e) =>
                  setQuery(clampInput(e.target.value, INPUT_LIMITS.search))
                }
                placeholder={t.offices.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            {sensitiveCheck.warningMessage && (
              <div
                role="alert"
                className="mt-2 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-900"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                <span>{sensitiveCheck.warningMessage}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Split View: Location Cards + Interactive Map Canvas */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Office List (5 cols) */}
        <div className="lg:col-span-5 space-y-3 lg:max-h-[680px] lg:overflow-y-auto pr-1">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold text-slate-600">
            <span>
              {filteredOffices.length} {t.offices.foundSuffix}
            </span>
            <span>{t.offices.clickCardHint}</span>
          </div>

          {filteredOffices.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
              <p className="font-bold text-[#0B1F3A]">{t.offices.noOfficesTitle}</p>
              <p className="text-xs text-slate-600">{t.offices.noOfficesDesc}</p>
              <p className="text-xs font-medium text-slate-700">
                {L(
                  "No verified local office matches your current filter in our sample data. Check your exact PIN code using the verified CSC or UIDAI locators below.",
                  "మీ ఫిల్టర్‌కు సరిపోయే నమూనా కార్యాలయం లేదు. దయచేసి క్రింది అధికారిక CSC / UIDAI లోకేటర్ల ద్వారా తనిఖీ చేయండి.",
                  "वर्तमान फ़िल्टर से कोई नमूना कार्यालय नहीं मिला। कृपया नीचे दिए गए आधिकारिक CSC या UIDAI लोकेटर पोर्टल का उपयोग करें।"
                )}
              </p>
            </div>
          ) : (
            filteredOffices.map((office) => {
              const active = selectedOffice?.id === office.id;
              const locOffice = resolveLocalizedOffice(
                office,
                language,
                teBundle,
                hiBundle
              );
              const displayName = locOffice.name;
              const displayAddress = locOffice.address;
              const displayServices = locOffice.services;
              const displayType = locOffice.type;
              const displayMandal = locOffice.mandal;
              const displayDistrict = locOffice.district;
              return (
                <button
                  key={office.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(office.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#0B1F3A] bg-white shadow-md ring-2 ring-[#0B1F3A]/15"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span
                      className={`inline-block rounded-lg px-2.5 py-0.5 text-[11px] font-bold ring-1 ${officeTypeBadgeStyle(
                        office.type
                      )}`}
                    >
                      {displayType}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      {displayMandal}, {displayDistrict}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-base font-bold text-[#0B1F3A]">
                    {displayName}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {displayAddress}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {displayServices.slice(0, 2).map((srv) => (
                      <span
                        key={srv}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Interactive Map Interface + Selected Office Drawer (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <OfficeMapCanvas
            offices={filteredOffices}
            selectedDistrict={district}
            selectedOffice={selectedOffice}
            mapZoom={mapZoom}
            onZoomChange={setMapZoom}
            onSelectOffice={handleSelectMarker}
            language={language}
            t={t}
            teBundle={teBundle}
            hiBundle={hiBundle}
          />

          {selectedOffice && (
            <OfficeDetailPanel
              office={selectedOffice}
              language={language}
              t={t}
              teBundle={teBundle}
              hiBundle={hiBundle}
              panelRef={detailsPanelRef}
            />
          )}
        </div>
      </div>

      {/* Verified Official National & State Office Locators */}
      <section
        aria-labelledby="official-locators-heading"
        className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#138808] ring-1 ring-emerald-200">
              <Globe className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="official-locators-heading"
                className="text-lg font-extrabold text-[#0B1F3A] sm:text-xl"
              >
                {L(
                  "Verified National & State Office Discovery Portals",
                  "ధృవీకరించిన జాతీయ & రాష్ట్ర కార్యాలయ పోర్టల్స్",
                  "सत्यापित राष्ट्रीय और राज्य कार्यालय खोज पोर्टल"
                )}
              </h2>
              <p className="text-xs text-slate-600">
                {L(
                  "Use these official government portals to locate verified live CSC, Aadhaar, Passport, and MeeSeva centres by PIN code or district.",
                  "పిన్ కోడ్ లేదా జిల్లా ద్వారా అసలైన CSC, ఆధార్, పాస్‌పోర్ట్ మరియు మీసేవ కేంద్రాలను కనుగొనడానికి క్రింది అధికారిక పోర్టల్స్ ఉపయోగించండి.",
                  "पिन कोड या जिले के अनुसार वास्तविक CSC, आधार, पासपोर्ट और मीसेवा केंद्र खोजने के लिए नीचे दिए गए आधिकारिक सरकारी पोर्टल उपयोग करें।"
                )}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-900">
            {L(
              "Official Verified Links",
              "అధికారిక ధృవీకరించబడిన లింక్‌లు",
              "सत्यापित आधिकारिक लिंक"
            )}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_OFFICE_LOCATORS.map((portal) => (
            <a
              key={portal.id}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 hover:border-[#0B1F3A] hover:bg-white transition-all"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  {portal.authority}
                </p>
                <h3 className="mt-1.5 text-sm font-extrabold text-[#0B1F3A] group-hover:underline">
                  {L(portal.title, portal.titleTe, portal.titleHi)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {L(
                    portal.description,
                    portal.descriptionTe,
                    portal.descriptionHi
                  )}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#9A3412]">
                {L(
                  "Open Official Locator",
                  "అధికారిక లోకేటర్ తెరవండి",
                  "आधिकारिक लोकेटर खोलें"
                )}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
