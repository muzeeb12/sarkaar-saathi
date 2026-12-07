"use client";

import { usePortal } from "@/context/PortalContext";

export function SkipToContent() {
  const { t } = usePortal();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0B1F3A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
    >
      {t.common.skipToContent}
    </a>
  );
}
