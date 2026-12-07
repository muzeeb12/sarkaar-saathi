"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePortal } from "@/context/PortalContext";
import { Languages, LogIn, Menu, UserCheck, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { language, toggleLanguage, t, demoUser, setIsLoginModalOpen } = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/documents", label: t.nav.documents },
    { href: "/services", label: t.nav.services },
    { href: "/offices", label: t.nav.offices },
    { href: "/how-it-works", label: t.nav.howItWorks },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo (Independent modern geometric mark — no govt emblem) */}
        <Link href="/" className="flex items-center gap-3 group min-w-0">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <rect x="4" y="5" width="14" height="18" rx="2.5" stroke="white" strokeWidth="1.8" />
              <path d="M10 10H14M10 14H14M10 18H12.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="21" cy="8.5" r="3" fill="#FF9933" />
              <circle cx="21" cy="19.5" r="3" fill="#138808" />
            </svg>
          </div>
          <div className="leading-tight min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-base sm:text-lg font-extrabold tracking-tight text-[#0B1F3A]">
                {t.brandName}
              </span>
              <span className="hidden sm:inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-700">
                Beta
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-600 hidden sm:block truncate">
              {t.tagline}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#0B1F3A]/10 text-[#0B1F3A]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* English / Telugu Language Switcher */}
          <button
            onClick={toggleLanguage}
            type="button"
            aria-label={
              language === "en"
                ? "Switch interface language to Telugu"
                : "Switch interface language to English"
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1F3A] hover:border-slate-400 hover:bg-slate-100 transition cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
            <span className={language === "en" ? "font-extrabold text-[#0B1F3A]" : "text-slate-600"}>
              EN
            </span>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <span className={language === "te" ? "font-extrabold text-[#0B1F3A]" : "text-slate-600"}>
              తెలుగు
            </span>
          </button>

          {/* Login (Demo Only) */}
          <button
            type="button"
            onClick={() => setIsLoginModalOpen(true)}
            className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#133158] transition cursor-pointer"
          >
            {demoUser ? (
              <>
                <UserCheck className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
                <span>{demoUser.name.split(" ")[0]}</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.login}</span>
              </>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t.nav.toggleMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[40px] min-w-[40px] lg:hidden items-center justify-center rounded-xl border border-slate-300 p-2 text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden animate-fade-in-up"
        >
          <div className="flex flex-col space-y-1.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-[#0B1F3A] text-white"
                      : "text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/checklist"
              aria-current={pathname.startsWith("/checklist") ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                pathname.startsWith("/checklist")
                  ? "bg-[#0B1F3A] text-white"
                  : "text-slate-800 hover:bg-slate-100"
              }`}
            >
              {t.nav.checklist}
            </Link>
            <Link
              href="/privacy"
              aria-current={pathname.startsWith("/privacy") ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                pathname.startsWith("/privacy")
                  ? "bg-[#0B1F3A] text-white"
                  : "text-slate-800 hover:bg-slate-100"
              }`}
            >
              {t.nav.privacy}
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setIsLoginModalOpen(true);
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {demoUser ? demoUser.name : t.nav.login}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
