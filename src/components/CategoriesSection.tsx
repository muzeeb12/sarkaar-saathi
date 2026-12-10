"use client";

import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";
import { PortalIcon } from "./CategoryIcon";
import { ChevronRight } from "lucide-react";

export function CategoriesSection() {
  const { t, language } = usePortal();

  const accentBadge = (accent: "navy" | "saffron" | "green") => {
    if (accent === "saffron") return "bg-orange-50 text-[#9A3412] ring-orange-200/80";
    if (accent === "green") return "bg-emerald-50 text-emerald-800 ring-emerald-200/80";
    return "bg-blue-50 text-[#0B1F3A] ring-blue-200/80";
  };

  return (
    <section id="categories" className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            {t.sections.tenDomainsTag}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
            {t.sections.categoriesTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t.sections.categoriesSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const count = DOCUMENT_SUMMARIES.filter((d) => d.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/documents?category=${cat.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 hover:border-[#0B1F3A]/40 hover:bg-white hover:shadow-[0_10px_28px_-10px_rgba(11,31,58,0.12)] transition-all"
              >
                <div>
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${accentBadge(
                      cat.accentColor
                    )}`}
                  >
                    <PortalIcon name={cat.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F3A] group-hover:text-[#1d4477]">
                    {pickLocalized(language, cat.name, cat.nameTe, cat.nameHi)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pickLocalized(language, cat.description, cat.descriptionTe, cat.descriptionHi)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 text-xs font-semibold text-slate-600 group-hover:text-[#0B1F3A]">
                  <span>
                    {count > 0 ? `${count} ${t.sections.guidesSuffix}` : t.sections.browseHub}
                  </span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
