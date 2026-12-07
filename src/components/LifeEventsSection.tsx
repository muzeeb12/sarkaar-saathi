"use client";

import { useState } from "react";
import Link from "next/link";
import { LIFE_EVENTS } from "@/data/lifeEvents";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { usePortal } from "@/context/PortalContext";
import { PortalIcon } from "./CategoryIcon";
import { ModeBadge } from "./StatusBadge";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";

export function LifeEventsSection() {
  const { t, language } = usePortal();
  const [selectedId, setSelectedId] = useState<string>(LIFE_EVENTS[0].id);

  const activeEvent =
    LIFE_EVENTS.find((ev) => ev.id === selectedId) ?? LIFE_EVENTS[0];

  const recommendedDocs = activeEvent.recommendedDocSlugs
    .map((slug) => getDocumentSummaryBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const servicesList =
    language === "te" && activeEvent.additionalServicesTe
      ? activeEvent.additionalServicesTe
      : activeEvent.additionalServices;

  return (
    <section id="life-events" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
          {t.sections.milestonesTag}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
          {t.sections.lifeEventsTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          {t.sections.lifeEventsSubtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 9 Selectable Life Event Pills/Cards */}
        <div
          role="tablist"
          aria-label={t.sections.lifeEventsTitle}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"
        >
          {LIFE_EVENTS.map((ev) => {
            const isActive = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(ev.id)}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md shadow-[#0B1F3A]/15"
                    : "border-slate-200 bg-white text-[#0B1F3A] hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? "bg-white/15 text-[#FF9933]"
                        : "bg-slate-100 text-[#0B1F3A]"
                    }`}
                  >
                    <PortalIcon name={ev.iconName} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold">
                      {language === "te" ? ev.titleTe : ev.title}
                    </div>
                    <div
                      className={`truncate text-xs ${
                        isActive ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {language === "te" && ev.subtitleTe ? ev.subtitleTe : ev.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive ? "translate-x-0.5 text-[#FF9933]" : "text-slate-500"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Stage Details & Recommended Documents */}
        <div className="lg:col-span-7" role="tabpanel">
          <div
            key={activeEvent.id}
            className="h-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_32px_-12px_rgba(11,31,58,0.1)] animate-fade-in-up"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#FF9933]">
                  <PortalIcon name={activeEvent.iconName} className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#9A3412]">
                    {language === "te" && activeEvent.stageTagTe
                      ? activeEvent.stageTagTe
                      : activeEvent.stageTag}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-[#0B1F3A]">
                    {language === "te" ? activeEvent.titleTe : activeEvent.title}
                  </h3>
                </div>
              </div>

              <Link
                href={`/checklist?doc=${recommendedDocs[0]?.slug ?? "income-certificate"}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-200 transition"
              >
                <ClipboardCheck className="h-4 w-4 text-[#138808]" aria-hidden="true" />
                {t.sections.prepareChecklist}
              </Link>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {language === "te" && activeEvent.descriptionTe
                ? activeEvent.descriptionTe
                : activeEvent.description}
            </p>

            {/* Recommended Documents */}
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t.sections.essentialDocsHeading} ({recommendedDocs.length})
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {recommendedDocs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/documents/${doc.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-4 hover:border-[#0B1F3A]/40 hover:bg-white transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0B1F3A] group-hover:underline">
                          {language === "te" ? doc.nameTe : doc.name}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                        {language === "te" ? doc.issuingAuthorityTe : doc.issuingAuthority}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <ModeBadge mode={doc.mode} />
                      <span className="text-xs font-semibold text-[#0B1F3A]">
                        {t.sections.guideArrow}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t.sections.relatedServicesHeading}
              </h4>
              <ul className="mt-2.5 space-y-2">
                {servicesList.map((srv) => (
                  <li key={srv} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
