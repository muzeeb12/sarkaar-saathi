"use client";

import { ApplicationMode } from "@/types/portal";
import { CheckCircle2, Clock, Building2, Info } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function ModeBadge({ mode }: { mode: ApplicationMode }) {
  const { t } = usePortal();
  const label = t.common.modes[mode];

  if (mode === "Online") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-700/20">
        <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#138808]" />
        {label}
      </span>
    );
  }
  if (mode === "Partially Online") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-700/20">
        <Clock aria-hidden="true" className="h-3.5 w-3.5 text-amber-700" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-300">
      <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-slate-700" />
      {label}
    </span>
  );
}

export function DemoBadge({ label }: { label?: string }) {
  const { t } = usePortal();
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-900 ring-1 ring-orange-300">
      <Info aria-hidden="true" className="h-3 w-3 text-[#B45309]" />
      {label ?? t.common.demoDataBadge}
    </span>
  );
}
