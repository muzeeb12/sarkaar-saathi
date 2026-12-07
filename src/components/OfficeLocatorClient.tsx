"use client";

import { useMemo, useRef, useState } from "react";
import { DISTRICTS, OFFICES, OFFICE_TYPES } from "@/data/offices";
import {
  OFFICE_DISTRICT_TE,
  OFFICE_MANDAL_TE,
  OFFICE_TEXT_TE,
  OFFICE_TYPE_TE,
} from "@/data/officesTe";
import { OfficeLocation, OfficeType } from "@/types/portal";
import { usePortal } from "@/context/PortalContext";
import { DemoBadge } from "./StatusBadge";
import {
  Building2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
} from "lucide-react";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";

function pinColor(type: OfficeType) {
  switch (type) {
    case "District Collector Office":
      return "bg-[#0B1F3A] text-white ring-[#0B1F3A]/30";
    case "Tahsildar Office":
      return "bg-[#FF9933] text-[#0B1F3A] ring-orange-400/40";
    case "Mandal Revenue Office":
      return "bg-indigo-700 text-white ring-indigo-400/40";
    case "MeeSeva Centre":
      return "bg-[#138808] text-white ring-emerald-400/40";
  }
}

function typeBadgeStyle(type: OfficeType) {
  switch (type) {
    case "District Collector Office":
      return "bg-blue-50 text-[#0B1F3A] ring-blue-200";
    case "Tahsildar Office":
      return "bg-orange-50 text-orange-900 ring-orange-200";
    case "Mandal Revenue Office":
      return "bg-indigo-50 text-indigo-900 ring-indigo-200";
    case "MeeSeva Centre":
      return "bg-emerald-50 text-emerald-900 ring-emerald-200";
  }
}

export function OfficeLocatorClient() {
  const { t, language } = usePortal();
  const isTe = language === "te";
  const [district, setDistrict] = useState<string>("Nellore");
  const [mandal, setMandal] = useState<string>("All Mandals");
  const [officeType, setOfficeType] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(OFFICES[0].id);
  const [mapZoom, setMapZoom] = useState<number>(1);
  const detailsPanelRef = useRef<HTMLDivElement>(null);

  const availableMandals = useMemo(() => {
    const set = new Set<string>();
    OFFICES.forEach((o) => {
      if (district === "All Districts" || o.district === district) {
        set.add(o.mandal);
      }
    });
    return ["All Mandals", ...Array.from(set)];
  }, [district]);

  const sensitiveCheck = detectSensitiveInput(query);

  const filteredOffices = useMemo(() => {
    const q = sensitiveCheck.isSensitive ? "" : query.trim().toLowerCase();
    return OFFICES.filter((office) => {
      const matchDistrict =
        district === "All Districts" || office.district === district;
      const matchMandal =
        mandal === "All Mandals" || office.mandal === mandal;
      const matchType = officeType === "All" || office.type === officeType;
      const matchQuery =
        !q ||
        office.name.toLowerCase().includes(q) ||
        office.mandal.toLowerCase().includes(q) ||
        office.address.toLowerCase().includes(q) ||
        office.services.some((s) => s.toLowerCase().includes(q));
      return matchDistrict && matchMandal && matchType && matchQuery;
    });
  }, [district, mandal, officeType, query, sensitiveCheck.isSensitive]);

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
    setSelectedId(OFFICES[0].id);
    setMapZoom(1);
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
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d === "All Districts"
                    ? t.offices.allDistricts
                    : isTe
                      ? OFFICE_DISTRICT_TE[d] ?? d
                      : d}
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
                    : isTe
                      ? OFFICE_MANDAL_TE[m] ?? m
                      : m}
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
                    : isTe
                      ? OFFICE_TYPE_TE[typeOption] ?? typeOption
                      : typeOption}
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
                onChange={(e) => setQuery(clampInput(e.target.value, INPUT_LIMITS.search))}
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

      {/* Main Split View: Location Cards + Interactive Map Placeholder */}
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
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-bold text-[#0B1F3A]">{t.offices.noOfficesTitle}</p>
              <p className="mt-1 text-xs text-slate-600">{t.offices.noOfficesDesc}</p>
            </div>
          ) : (
            filteredOffices.map((office) => {
              const active = selectedOffice?.id === office.id;
              const teOffice = isTe ? OFFICE_TEXT_TE[office.id] : undefined;
              const displayName = teOffice?.name ?? office.name;
              const displayAddress = teOffice?.address ?? office.address;
              const displayServices = teOffice?.services ?? office.services;
              const displayType = isTe ? OFFICE_TYPE_TE[office.type] : office.type;
              const displayMandal = isTe ? OFFICE_MANDAL_TE[office.mandal] ?? office.mandal : office.mandal;
              const displayDistrict = isTe
                ? OFFICE_DISTRICT_TE[office.district] ?? office.district
                : office.district;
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
                      className={`inline-block rounded-lg px-2.5 py-0.5 text-[11px] font-bold ring-1 ${typeBadgeStyle(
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
          {/* Interactive Stylized Map Canvas */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#EAF0F6] shadow-xs">
            {/* Map Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
                <Navigation className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>{t.offices.mapPreviewLabel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                  aria-label={t.offices.zoomOut}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                  aria-label={t.offices.zoomIn}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Map Canvas */}
            <div
              role="region"
              aria-label="Interactive Office Map"
              className="relative h-[320px] sm:h-[380px] w-full overflow-hidden"
            >
              <div
                className="relative h-full w-full transition-transform duration-300"
                style={{ transform: `scale(${mapZoom})` }}
              >
                <svg
                  viewBox="0 0 800 450"
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                >
                  <rect width="800" height="450" fill="#EDF2F7" />
                  <g stroke="#DCE4EE" strokeWidth="1">
                    <path d="M0 90H800M0 180H800M0 270H800M0 360H800" />
                    <path d="M160 0V450M320 0V450M480 0V450M640 0V450" />
                  </g>
                  <ellipse cx="180" cy="140" rx="110" ry="60" fill="#DCFCE7" opacity="0.65" />
                  <ellipse cx="640" cy="330" rx="130" ry="70" fill="#DCFCE7" opacity="0.55" />
                  <path
                    d="M0 215 Q 210 180, 390 205 T 800 185"
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M580 0 L430 220 L380 450"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="9"
                  />
                  <path
                    d="M580 0 L430 220 L380 450"
                    fill="none"
                    stroke="#F8FAFC"
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                  <path
                    d="M80 120 L430 220 L740 245"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="5"
                  />
                  <text x="130" y="120" fill="#475569" fontSize="12" fontWeight="700">
                    ATMAKUR CORRIDOR
                  </text>
                  <text x="580" y="65" fill="#475569" fontSize="12" fontWeight="700">
                    KAVALI / NH-16
                  </text>
                  <text x="410" y="198" fill="#0369A1" fontSize="11" fontWeight="600">
                    Pennar River (Illustrative)
                  </text>
                  <text x="395" y="250" fill="#0B1F3A" fontSize="13" fontWeight="800" opacity="0.75">
                    NELLORE URBAN HUB
                  </text>
                </svg>

                {/* Accessible Interactive Map Markers */}
                {filteredOffices.map((office) => {
                  const isSelected = selectedOffice?.id === office.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      aria-label={`${office.name} (${office.type}, ${office.mandal}, ${office.district})`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedId(office.id);
                        detailsPanelRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest",
                        });
                      }}
                      style={{
                        left: `${office.coordinates.x}%`,
                        top: `${office.coordinates.y}%`,
                      }}
                      title={office.name}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold shadow-md ring-4 transition-all cursor-pointer ${pinColor(
                        office.type
                      )} ${isSelected ? "z-20 scale-115 ring-[#FF9933]/70" : "z-10 hover:scale-105"}`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline max-w-[115px] truncate">
                        {office.mandal}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 rounded-xl bg-white/95 px-3 py-2 text-[11px] font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 backdrop-blur-sm">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#138808]" aria-hidden="true" />
                  {t.offices.legendMeeSeva}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF9933]" aria-hidden="true" />
                  {t.offices.legendTahsildar}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-700" aria-hidden="true" />
                  {t.offices.legendMro}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0B1F3A]" aria-hidden="true" />
                  {t.offices.legendCollectorate}
                </span>
              </div>
            </div>
          </div>

          {/* Selected Office Details Panel */}
          {selectedOffice && (() => {
            const teSel = isTe ? OFFICE_TEXT_TE[selectedOffice.id] : undefined;
            const selType = isTe ? OFFICE_TYPE_TE[selectedOffice.type] : selectedOffice.type;
            const selMandal = isTe
              ? OFFICE_MANDAL_TE[selectedOffice.mandal] ?? selectedOffice.mandal
              : selectedOffice.mandal;
            const selDistrict = isTe
              ? OFFICE_DISTRICT_TE[selectedOffice.district] ?? selectedOffice.district
              : selectedOffice.district;
            const selName = teSel?.name ?? selectedOffice.name;
            const selAddress = teSel?.address ?? selectedOffice.address;
            const selLandmark = teSel?.landmark ?? selectedOffice.landmark;
            const selTimings = teSel?.timings ?? selectedOffice.timings;
            const selServices = teSel?.services ?? selectedOffice.services;
            return (
              <div
                ref={detailsPanelRef}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs animate-fade-in-up"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold ring-1 ${typeBadgeStyle(
                          selectedOffice.type
                        )}`}
                      >
                        {selType}
                      </span>
                      <DemoBadge label={t.offices.sampleOfficeEntry} />
                    </div>
                    <h2 className="mt-2.5 text-xl font-extrabold text-[#0B1F3A]">
                      {selName}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600">
                      {selMandal} {t.offices.mandalSuffix} • {selDistrict}{" "}
                      {t.offices.districtSuffix}
                    </p>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${selectedOffice.type} ${selectedOffice.mandal} ${selectedOffice.district} Andhra Pradesh`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133158] transition"
                  >
                    <span>{t.offices.searchOnMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FF9933]" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2.5 text-sm text-slate-700">
                    <div className="flex items-start gap-2.5">
                      <Building2 className="h-4 w-4 shrink-0 text-[#0B1F3A] mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">{t.offices.sampleAddress}</p>
                        <p className="text-xs text-slate-600">{selAddress}</p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {t.offices.landmarkPrefix} {selLandmark}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">{t.offices.workingHoursDemo}</p>
                        <p className="text-xs text-slate-600">{selTimings}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#B45309] mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">{t.offices.helplinePlaceholder}</p>
                        <p className="text-xs text-slate-600">{selectedOffice.contactPhone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200/70">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {t.offices.servicesHandled}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
                      {selServices.map((srv) => (
                        <li key={srv} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#138808]" aria-hidden="true" />
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
