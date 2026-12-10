"use client";

import { Building2, Clock, ExternalLink, Phone } from "lucide-react";
import { DemoBadge } from "@/components/StatusBadge";
import { UIStrings } from "@/data/translations";
import { createLocalizer } from "@/lib/i18n";
import {
  OfficeTranslationBundle,
  resolveLocalizedOffice,
} from "@/lib/officeLocalization";
import { Language, OfficeLocation, OfficeType } from "@/types/portal";

export function officeTypeBadgeStyle(type: OfficeType) {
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

export function OfficeDetailPanel({
  office,
  language,
  t,
  teBundle,
  hiBundle,
  panelRef,
}: {
  office: OfficeLocation;
  language: Language;
  t: UIStrings;
  teBundle?: OfficeTranslationBundle;
  hiBundle?: OfficeTranslationBundle;
  panelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const L = createLocalizer(language);
  const loc = resolveLocalizedOffice(office, language, teBundle, hiBundle);
  const selType = loc.type;
  const selMandal = loc.mandal;
  const selDistrict = loc.district;
  const selName = loc.name;
  const selAddress = loc.address;
  const selLandmark = loc.landmark;
  const selTimings = loc.timings;
  const selServices = loc.services;

  return (
    <div
      ref={panelRef}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs animate-fade-in-up"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold ring-1 ${officeTypeBadgeStyle(
                office.type
              )}`}
            >
              {selType}
            </span>
            <DemoBadge label={t.offices.sampleOfficeEntry} />
            <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {L(
                "Unverified Illustrative Data",
                "అసలు చిరునామా పోర్టల్‌లో తనిఖీ చేయండి",
                "असत्यापित उदाहरण विवरण"
              )}
            </span>
          </div>
          <h2 className="mt-2.5 text-xl font-extrabold text-[#0B1F3A]">{selName}</h2>
          <p className="mt-0.5 text-xs font-semibold text-slate-600">
            {selMandal} {t.offices.mandalSuffix} • {selDistrict}{" "}
            {t.offices.districtSuffix}
          </p>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${office.type} ${office.mandal} ${office.district} Andhra Pradesh`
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
              <p className="font-semibold text-[#0B1F3A]">
                {t.offices.workingHoursDemo}
              </p>
              <p className="text-xs text-slate-600">{selTimings}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#B45309] mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0B1F3A]">
                {t.offices.helplinePlaceholder}
              </p>
              <p className="text-xs text-slate-600">{office.contactPhone}</p>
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
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#138808]"
                  aria-hidden="true"
                />
                <span>{srv}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
