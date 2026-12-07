"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-[#0B1F3A] p-6">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertTriangle className="mx-auto h-8 w-8 text-amber-700" aria-hidden="true" />
          <h1 className="mt-4 text-xl font-extrabold text-[#0B1F3A]">
            Application Recovery
          </h1>
          <p className="mt-2 text-sm text-slate-700">
            Sarkaar Saathi encountered an unexpected root error. Please reload this view.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reload View
          </button>
        </div>
      </body>
    </html>
  );
}
