"use client";

import { useEffect, useRef, useState } from "react";
import { usePortal } from "@/context/PortalContext";
import { X, ShieldCheck, UserCheck, Bookmark, LogOut, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { getDocumentSummaryBySlug } from "@/data/documentSummaries";
import { clampInput, detectSensitiveInput, INPUT_LIMITS } from "@/lib/inputSafety";
import { pickLocalized } from "@/lib/i18n";

export function DemoLoginModal() {
  const {
    language,
    t,
    isLoginModalOpen,
    setIsLoginModalOpen,
    demoUser,
    loginAsDemoUser,
    logoutDemoUser,
  } = usePortal();
  const [name, setName] = useState("Karthik Reddy");
  const [city, setCity] = useState("Nellore, Andhra Pradesh");

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isLoginModalOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsLoginModalOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isLoginModalOpen, setIsLoginModalOpen]);

  if (!isLoginModalOpen) return null;

  const nameCheck = detectSensitiveInput(name);
  const cityCheck = detectSensitiveInput(city);
  const sensitiveWarning = nameCheck.warningMessage ?? cityCheck.warningMessage;
  const hasSensitiveInput = nameCheck.isSensitive || cityCheck.isSensitive;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/55 p-4 backdrop-blur-sm animate-fade-in-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-login-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsLoginModalOpen(false);
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-[#0B1F3A] to-[#138808]" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setIsLoginModalOpen(false)}
          aria-label={t.modal.closeModal}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="p-6 sm:p-7">
          {demoUser ? (
            <div>
              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white font-bold text-lg">
                  {demoUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h2 id="demo-login-title" className="truncate text-lg font-bold text-[#0B1F3A]">
                    {demoUser.name}
                  </h2>
                  <p className="truncate text-xs text-slate-600">
                    {demoUser.city} • {t.modal.demoSessionSuffix}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <Bookmark className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                  {t.modal.savedGuidesTitle} ({demoUser.savedDocs.length})
                </div>
                {demoUser.savedDocs.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600">
                    {t.modal.noSavedGuides}
                  </p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {demoUser.savedDocs.map((slug) => {
                      const doc = getDocumentSummaryBySlug(slug);
                      if (!doc) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/documents/${slug}`}
                            onClick={() => setIsLoginModalOpen(false)}
                            className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#0B1F3A] ring-1 ring-slate-200 hover:border-[#0B1F3A] transition"
                          >
                            <span>{pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}</span>
                            <span className="text-xs font-semibold text-slate-600">
                              {t.modal.openArrow}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    logoutDemoUser();
                    setIsLoginModalOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  {t.modal.signOutDemo}
                </button>
                <button
                  type="button"
                  onClick={() => setIsLoginModalOpen(false)}
                  className="rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158] transition cursor-pointer"
                >
                  {t.modal.continueBrowsing}
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0B1F3A]">
                <UserCheck className="h-3.5 w-3.5 text-[#138808]" aria-hidden="true" />
                {t.modal.demoPreviewBadge}
              </div>
              <h2 id="demo-login-title" className="mt-3 text-xl font-bold text-[#0B1F3A]">
                {t.modal.signInTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {t.modal.signInDesc}
              </p>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#138808] mt-0.5" aria-hidden="true" />
                <span>
                  <strong>{t.modal.privacyPledgeTitle}</strong> {t.modal.privacyPledgeBody}
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (hasSensitiveInput) return;
                  loginAsDemoUser(
                    clampInput(name.trim(), INPUT_LIMITS.demoName) || "Citizen (Demo)",
                    clampInput(city.trim(), INPUT_LIMITS.demoCity) || "India"
                  );
                }}
                className="mt-4 space-y-3.5"
              >
                {sensitiveWarning && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-900 flex items-start gap-2"
                  >
                    <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                    <span>{sensitiveWarning}</span>
                  </div>
                )}
                <div>
                  <label
                    htmlFor="demo-display-name"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    {t.modal.displayNameLabel}
                  </label>
                  <input
                    id="demo-display-name"
                    type="text"
                    maxLength={INPUT_LIMITS.demoName}
                    value={name}
                    onChange={(e) => setName(clampInput(e.target.value, INPUT_LIMITS.demoName))}
                    placeholder={t.modal.displayNamePlaceholder}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:border-[#0B1F3A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-city-district"
                    className="block text-xs font-semibold text-slate-800 mb-1"
                  >
                    {t.modal.cityLabel}
                  </label>
                  <input
                    id="demo-city-district"
                    type="text"
                    maxLength={INPUT_LIMITS.demoCity}
                    value={city}
                    onChange={(e) => setCity(clampInput(e.target.value, INPUT_LIMITS.demoCity))}
                    placeholder={t.modal.cityPlaceholder}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-500 focus:border-[#0B1F3A]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={hasSensitiveInput}
                  className="w-full rounded-xl bg-[#0B1F3A] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#133158] disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {t.modal.enterDemoBtn}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
