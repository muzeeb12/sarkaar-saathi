"use client";

import { OFFICIAL_PORTALS, GENERAL_FAQS } from "@/data/portalsAndFaqs";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";
import { ExternalLink, Globe2, HelpCircle } from "lucide-react";
import { FaqAccordion } from "./FaqAccordion";

export function PortalsAndFaqSection() {
  const { t, language } = usePortal();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      {/* Government Portal Quick Links */}
      <section>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            {t.sections.officialLinksTag}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
            {t.sections.portalsTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t.sections.portalsSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0B1F3A] hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0B1F3A]">
                    <Globe2 className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
                    {pickLocalized(language, portal.category, portal.categoryTe, portal.categoryHi)}
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-600 group-hover:text-[#0B1F3A] transition" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#0B1F3A] group-hover:underline">
                  {portal.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pickLocalized(language, portal.description, portal.descriptionTe, portal.descriptionHi)}
                </p>
              </div>
              <div className="mt-4 text-[11px] font-mono text-slate-600 truncate">
                {portal.url.replace("https://", "")}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* General FAQ Section */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0B1F3A]">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0B1F3A]">
              {t.sections.faqTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {t.sections.faqSubtitle}
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={GENERAL_FAQS} idPrefix="general-faq" />
          </div>
        </div>
      </section>
    </div>
  );
}
