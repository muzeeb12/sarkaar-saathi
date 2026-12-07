"use client";

import Link from "next/link";
import { Search, FileCheck2, Building2, ArrowRight } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function HowItWorksSection() {
  const { t } = usePortal();

  const steps = [
    {
      num: "01",
      title: t.steps.step1Title,
      desc: t.steps.step1Desc,
      icon: Search,
      accent: "border-t-[#FF9933]",
      badgeBg: "bg-orange-50 text-[#9A3412]",
    },
    {
      num: "02",
      title: t.steps.step2Title,
      desc: t.steps.step2Desc,
      icon: FileCheck2,
      accent: "border-t-[#0B1F3A]",
      badgeBg: "bg-blue-50 text-[#0B1F3A]",
    },
    {
      num: "03",
      title: t.steps.step3Title,
      desc: t.steps.step3Desc,
      icon: Building2,
      accent: "border-t-[#138808]",
      badgeBg: "bg-emerald-50 text-emerald-800",
    },
  ];

  return (
    <section id="how-it-works" className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0B1F3A]">
            {t.sections.threeStepTag}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
            {t.sections.howItWorksTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t.sections.howItWorksSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className={`rounded-2xl border border-slate-200 border-t-4 ${step.accent} bg-[#F8FAFC] p-6 shadow-xs`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${step.badgeBg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-slate-600" aria-hidden="true">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0B1F3A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Smart Checklist Callout Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-[#102A4C] to-[#133158] p-6 sm:p-8 text-white shadow-lg md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FF9933]">
              {t.sections.interactiveToolTag}
            </span>
            <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">
              {t.sections.checklistPromoTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-200">
              {t.sections.checklistPromoSubtitle}
            </p>
          </div>
          <Link
            href="/checklist"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#ffaa52] transition"
          >
            <span>{t.sections.launchChecklistBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
