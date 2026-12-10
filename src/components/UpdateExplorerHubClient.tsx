"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { DocumentLifecycleAndUpdates } from "@/components/DocumentLifecycleAndUpdates";
import { usePortal } from "@/context/PortalContext";
import { pickLocalized } from "@/lib/i18n";
import { useUpdateUiCopy } from "@/lib/useLazyHindiData";
import { useLocationSearch } from "@/lib/useLocationSearch";
import {
  DocumentLifecycleBundle,
  DocumentLifecycleHiBundle,
  DocumentSummary,
} from "@/types/portal";

interface Props {
  summaries: DocumentSummary[];
  lifecycles?: Record<string, DocumentLifecycleBundle>;
  lifecyclesHi?: Record<string, DocumentLifecycleHiBundle>;
  updateCounts?: Record<string, number>;
  initialBundle?: DocumentLifecycleBundle;
  initialBundleHi?: DocumentLifecycleHiBundle;
}

const POPULAR_QUICK_JUMPS = [
  { docSlug: "aadhaar-card", updateId: "photograph", labelEn: "Aadhaar: Change Photograph", labelTe: "ఆధార్: ఫోటో మార్పు", labelHi: "आधार: फोटो बदलें" },
  { docSlug: "aadhaar-card", updateId: "mobile", labelEn: "Aadhaar: Update Mobile", labelTe: "ఆధార్: మొబైల్ మార్పు", labelHi: "आधार: मोबाइल अपडेट" },
  { docSlug: "aadhaar-card", updateId: "address", labelEn: "Aadhaar: Change Address", labelTe: "ఆధార్: చిరునామా మార్పు", labelHi: "आधार: पता बदलें" },
  { docSlug: "pan-card", updateId: "pan-name", labelEn: "PAN: Correct Name", labelTe: "పాన్: పేరు సవరణ", labelHi: "पैन: नाम सुधार" },
  { docSlug: "voter-id", updateId: "voter-replacement", labelEn: "Voter ID: Lost / Replace", labelTe: "ఓటర్ ఐడి: పోయిన కార్డ్ మార్పిడి", labelHi: "वोटर ID: खोया / बदलें" },
  { docSlug: "driving-licence", updateId: "dl-renew", labelEn: "Driving Licence: Renew", labelTe: "డ్రైవింగ్ లైసెన్స్: రెన్యూవల్", labelHi: "ड्राइविंग लाइसेंस: नवीनीकरण" },
];

export function UpdateExplorerHubClient({
  summaries,
  lifecycles,
  lifecyclesHi,
  updateCounts,
  initialBundle,
  initialBundleHi,
}: Props) {
  const { language } = usePortal();
  const copy = useUpdateUiCopy(language);

  const locationSearch = useLocationSearch();

  const [userSlug, setUserSlug] = useState<string | null>(null);
  const [userUpdateId, setUserUpdateId] = useState<string | undefined>(
    undefined
  );

  const [bundleCache, setBundleCache] = useState<
    Record<string, DocumentLifecycleBundle>
  >(() => ({
    ...(lifecycles ?? {}),
    ...(initialBundle ? { [initialBundle.docSlug]: initialBundle } : {}),
  }));

  const [bundleHiCache, setBundleHiCache] = useState<
    Record<string, DocumentLifecycleHiBundle>
  >(() => ({
    ...(lifecyclesHi ?? {}),
    ...(initialBundle && initialBundleHi
      ? { [initialBundle.docSlug]: initialBundleHi }
      : {}),
  }));

  const [fetchErrorState, setFetchErrorState] = useState<{
    slug: string;
    message: string;
  } | null>(null);

  const { urlDocParam, urlUpdateParam } = useMemo(() => {
    const searchParams = new URLSearchParams(locationSearch);
    return {
      urlDocParam: searchParams.get("doc"),
      urlUpdateParam: searchParams.get("update") ?? undefined,
    };
  }, [locationSearch]);

  const knownSlugs = useMemo(
    () => new Set(summaries.map((s) => s.slug)),
    [summaries]
  );

  const selectedSlug =
    userSlug ??
    (urlDocParam && knownSlugs.has(urlDocParam)
      ? urlDocParam
      : initialBundle?.docSlug ?? summaries[0]?.slug ?? "aadhaar-card");
  const selectedUpdateId = userSlug ? userUpdateId : urlUpdateParam;

  const activeSummary =
    summaries.find((d) => d.slug === selectedSlug) ?? summaries[0];
  const activeBundle = bundleCache[selectedSlug];
  const activeBundleHi = bundleHiCache[selectedSlug];
  const activeFetchError =
    fetchErrorState?.slug === selectedSlug ? fetchErrorState.message : null;
  const isLoadingSelected = Boolean(
    selectedSlug && !activeBundle && !activeFetchError
  );

  useEffect(() => {
    if (!selectedSlug || bundleCache[selectedSlug]) return;

    const controller = new AbortController();

    fetch(`/api/updates?doc=${encodeURIComponent(selectedSlug)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Failed to load document update rules.");
        }
        return (await res.json()) as {
          bundle: DocumentLifecycleBundle;
          bundleHi: DocumentLifecycleHiBundle | null;
        };
      })
      .then((payload) => {
        if (controller.signal.aborted) return;
        setBundleCache((prev) => ({
          ...prev,
          [selectedSlug]: payload.bundle,
        }));
        if (payload.bundleHi) {
          setBundleHiCache((prev) => ({
            ...prev,
            [selectedSlug]: payload.bundleHi as DocumentLifecycleHiBundle,
          }));
        }
        setFetchErrorState((prev) => (prev?.slug === selectedSlug ? null : prev));
      })
      .catch((err) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setFetchErrorState({
          slug: selectedSlug,
          message: pickLocalized(
            language,
            "Unable to load update rules for this document right now. Please try again.",
            "ఈ పత్రం అప్‌డేట్ నియమాలను లోడ్ చేయడంలో సమస్య వచ్చింది.",
            "अभी इस दस्तावेज़ के अपडेट नियम लोड नहीं हो सके। कृपया पुनः प्रयास करें।"
          ),
        });
      });

    return () => controller.abort();
  }, [selectedSlug, bundleCache, language]);

  const totalRules = useMemo(() => {
    if (updateCounts) {
      return Object.values(updateCounts).reduce((sum, count) => sum + count, 0);
    }
    return Object.values(bundleCache).reduce(
      (sum, b) => sum + b.updateOptions.length,
      0
    );
  }, [updateCounts, bundleCache]);

  const handleSelectQuickJump = (docSlug: string, updateId: string) => {
    setUserSlug(docSlug);
    setUserUpdateId(updateId);
    const target = document.getElementById("update-explorer");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold text-[#9A3412]">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.hub.aadhaarHighlightLabel}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                {copy.hub.title}
              </h1>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                {copy.hub.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-center">
                <p className="text-2xl font-extrabold text-[#0B1F3A]">
                  {totalRules}
                </p>
                <p className="text-xs font-semibold text-slate-600">
                  {copy.hub.totalOptionsLabel}
                </p>
              </div>
              <Link
                href="/documents"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a3a66]"
              >
                <span>
                  {pickLocalized(
                    language,
                    "All Document Guides",
                    "అన్ని పత్రాల డైరెక్టరీ",
                    "सभी दस्तावेज़ गाइड"
                  )}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Popular Quick Jumps */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
              {copy.hub.quickJumpLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_QUICK_JUMPS.map((jump) => (
                <button
                  key={`${jump.docSlug}-${jump.updateId}`}
                  type="button"
                  onClick={() => handleSelectQuickJump(jump.docSlug, jump.updateId)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedSlug === jump.docSlug &&
                    selectedUpdateId === jump.updateId
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                      : "border-slate-300 bg-white text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-slate-50"
                  }`}
                >
                  {pickLocalized(language, jump.labelEn, jump.labelTe, jump.labelHi)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Document Selector */}
        <section aria-labelledby="select-doc-heading" className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="select-doc-heading"
              className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]"
            >
              {copy.hub.selectDocLabel} ({summaries.length})
            </h2>
            {activeSummary && (
              <Link
                href={`/documents/${activeSummary.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] underline underline-offset-2 hover:text-[#9A3412]"
              >
                {pickLocalized(
                  language,
                  `Open Full ${activeSummary.name} Guide`,
                  `${activeSummary.nameTe} పూర్తి గైడ్ పేజీ చూడండి`,
                  `${activeSummary.nameHi ?? activeSummary.name} पूरा गाइड खोलें`
                )}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
            {summaries.map((doc) => {
              const cachedBundle = bundleCache[doc.slug];
              const ruleCount =
                updateCounts?.[doc.slug] ??
                cachedBundle?.updateOptions.length ??
                0;
              const isSelected = doc.slug === selectedSlug;
              return (
                <button
                  key={doc.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setUserSlug(doc.slug);
                    setUserUpdateId(cachedBundle?.updateOptions[0]?.id);
                  }}
                  className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md"
                      : "border-slate-200 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/60"
                  }`}
                >
                  <span className="text-xs font-bold leading-snug">
                    {pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}
                  </span>
                  <span
                    className={`mt-2 text-[11px] font-medium ${
                      isSelected ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {ruleCount}{" "}
                    {pickLocalized(
                      language,
                      "update rules",
                      "అప్‌డేట్ నియమాలు",
                      "अपडेट नियम"
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Document Lifecycle & Update Explorer */}
        {isLoadingSelected ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-600"
          >
            {pickLocalized(
              language,
              "Loading verified document update rules...",
              "ధృవీకరించబడిన అప్‌డేట్ నియమాలను లోడ్ చేస్తోంది...",
              "सत्यापित दस्तावेज़ अपडेट नियम लोड हो रहे हैं..."
            )}
          </div>
        ) : activeFetchError && !activeBundle ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-900"
          >
            {activeFetchError}
          </div>
        ) : (
          activeBundle && (
            <DocumentLifecycleAndUpdates
              key={`${selectedSlug}-${selectedUpdateId ?? "default"}`}
              bundle={activeBundle}
              bundleHi={activeBundleHi}
              initialUpdateId={selectedUpdateId}
            />
          )
        )}

        {/* Independent Disclaimer Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{copy.hub.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
