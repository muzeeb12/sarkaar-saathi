"use client";

import { Languages } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { LANGUAGE_OPTIONS } from "@/lib/i18n";

export function LanguageSelector({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, setLanguage } = usePortal();

  return (
    <div
      role="group"
      aria-label="Interface language selector"
      className={`inline-flex items-center rounded-xl border border-slate-300 bg-slate-50 p-0.5 ${
        compact ? "min-h-[40px]" : "min-h-[40px] bg-white"
      }`}
    >
      <Languages
        className="mx-1.5 h-3.5 w-3.5 shrink-0 text-[#B45309]"
        aria-hidden="true"
      />
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-label={opt.ariaLabel}
            aria-pressed={active}
            className={`min-h-[34px] rounded-lg px-2 py-1 text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              active
                ? "bg-[#0B1F3A] text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-200/70 hover:text-[#0B1F3A]"
            }`}
          >
            {compact ? opt.shortLabel : opt.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
