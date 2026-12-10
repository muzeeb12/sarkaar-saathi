"use client";

import { MapPin, Navigation, ZoomIn, ZoomOut } from "lucide-react";
import { UIStrings } from "@/data/translations";
import { createLocalizer } from "@/lib/i18n";
import {
  OfficeTranslationBundle,
  resolveDistrictLabel,
  resolveLocalizedOffice,
} from "@/lib/officeLocalization";
import { Language, OfficeLocation, OfficeType } from "@/types/portal";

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

export function OfficeMapCanvas({
  offices,
  selectedDistrict,
  selectedOffice,
  mapZoom,
  onZoomChange,
  onSelectOffice,
  language,
  t,
  teBundle,
  hiBundle,
}: {
  offices: OfficeLocation[];
  selectedDistrict: string;
  selectedOffice?: OfficeLocation;
  mapZoom: number;
  onZoomChange: (updater: (z: number) => number) => void;
  onSelectOffice: (id: string) => void;
  language: Language;
  t: UIStrings;
  teBundle?: OfficeTranslationBundle;
  hiBundle?: OfficeTranslationBundle;
}) {
  const L = createLocalizer(language);
  const localizedDistrictTitle = resolveDistrictLabel(
    selectedDistrict,
    language,
    teBundle,
    hiBundle
  );
  const schematicSubLabel =
    selectedDistrict === "Nellore"
      ? L(
          "Nellore Region (Illustrative Demo Pins)",
          "నెల్లూరు ప్రాంతం (నమూనా మ్యాప్)",
          "नेल्लोर क्षेत्र (नमूना मानचित्र)"
        )
      : selectedDistrict === "Tirupati"
        ? L(
            "Tirupati Region (Illustrative Demo Pins)",
            "తిరుపతి ప్రాంతం (నమూనా మ్యాప్)",
            "तिरुपति क्षेत्र (नमूना मानचित्र)"
          )
        : selectedDistrict === "Guntur"
          ? L(
              "Guntur Region (Illustrative Demo Pins)",
              "గుంటూరు ప్రాంతం (నమూనా మ్యాప్)",
              "गुंटूर क्षेत्र (नमूना मानचित्र)"
            )
          : L(
              "Andhra Pradesh Sample Districts (Illustrative)",
              "ఆంధ్రప్రదేశ్ నమూనా జిల్లాలు (ప్రదర్శన)",
              "आंध्र प्रदेश नमूना जिले (प्रदर्शन)"
            );

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#EAF0F6] shadow-xs">
      {/* Map Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
          <Navigation className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
          <span>
            {t.offices.mapPreviewLabel} · {localizedDistrictTitle}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              onZoomChange((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))
            }
            aria-label={t.offices.zoomOut}
            className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              onZoomChange((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))
            }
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
            {selectedDistrict === "Nellore" && (
              <>
                <text x="130" y="120" fill="#475569" fontSize="12" fontWeight="700">
                  ATMAKUR CORRIDOR
                </text>
                <text x="580" y="65" fill="#475569" fontSize="12" fontWeight="700">
                  KAVALI / NH-16
                </text>
                <text x="410" y="198" fill="#0369A1" fontSize="11" fontWeight="600">
                  Pennar Basin (Illustrative)
                </text>
              </>
            )}
            <text
              x="400"
              y="250"
              textAnchor="middle"
              fill="#0B1F3A"
              fontSize="13"
              fontWeight="800"
              opacity="0.72"
            >
              {schematicSubLabel.toUpperCase()}
            </text>
          </svg>

          {offices.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-center text-xs font-semibold text-[#0B1F3A] shadow-sm">
                {L(
                  `No sample offices displayed for ${localizedDistrictTitle}. Check verified official locators below.`,
                  `${localizedDistrictTitle} కోసం నమూనా కార్యాలయాలు కనపడలేదు.`,
                  `${localizedDistrictTitle} के लिए कोई नमूना कार्यालय नहीं मिला।`
                )}
              </div>
            </div>
          )}

          {/* Accessible Interactive Map Markers */}
          {offices.map((office) => {
            const isSelected = selectedOffice?.id === office.id;
            const loc = resolveLocalizedOffice(
              office,
              language,
              teBundle,
              hiBundle
            );
            return (
              <button
                key={office.id}
                type="button"
                aria-label={`${loc.name} (${loc.type}, ${loc.mandal}, ${loc.district})`}
                aria-pressed={isSelected}
                onClick={() => onSelectOffice(office.id)}
                style={{
                  left: `${office.coordinates.x}%`,
                  top: `${office.coordinates.y}%`,
                }}
                title={loc.name}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold shadow-md ring-4 transition-all cursor-pointer ${pinColor(
                  office.type
                )} ${isSelected ? "z-20 scale-115 ring-[#FF9933]/70" : "z-10 hover:scale-105"}`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline max-w-[115px] truncate">
                  {loc.mandal}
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
  );
}
