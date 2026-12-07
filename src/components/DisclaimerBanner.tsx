"use client";

import { ShieldAlert } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function DisclaimerBanner() {
  const { t } = usePortal();

  return (
    <div className="relative bg-[#071528] text-slate-200 border-b border-white/10">
      {/* Subtle 2px tricolor accent line */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#FF9933] via-white/80 to-[#138808]" />
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-[11px] sm:text-xs font-medium tracking-wide">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#FF9933]" />
        <span>{t.disclaimerBanner}</span>
      </div>
    </div>
  );
}
