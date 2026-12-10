"use client";

import Link from "next/link";
import { ShieldCheck, ExternalLink, MapPin, ClipboardCheck, BookOpen } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { OFFICIAL_PORTALS } from "@/data/portalsAndFaqs";
import { DOCUMENT_SUMMARIES } from "@/data/documentSummaries";
import { pickLocalized } from "@/lib/i18n";

const POPULAR_FOOTER_SLUGS = [
  "income-certificate",
  "caste-certificate",
  "ews-certificate",
  "birth-certificate",
  "aadhaar-card",
];

export function Footer() {
  const { t, language } = usePortal();

  const popularDocs = POPULAR_FOOTER_SLUGS.map((slug) =>
    DOCUMENT_SUMMARIES.find((d) => d.slug === slug)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#071528] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                <span className="text-sm font-black tracking-tight">SS</span>
              </div>
              <div>
                <div className="text-base font-extrabold text-white">{t.brandName}</div>
                <div className="text-[11px] text-slate-300">{t.tagline}</div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {t.footer.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-[11px] text-emerald-300 ring-1 ring-white/15">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{t.footer.zeroPiiBadge}</span>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.platformTools}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/assistant" className="text-slate-200 hover:text-white transition">
                  {pickLocalized(language, "Saathi AI Assistant", "సాథీ AI సహాయకుడు", "साथी AI सहायक (Saathi AI)")}
                </Link>
              </li>
              <li>
                <Link href="/journey" className="text-slate-200 hover:text-white transition">
                  {pickLocalized(language, "Citizen Journey Engine", "పౌర ప్రయాణ మార్గదర్శి", "नागरिक यात्रा इंजन (Citizen Journey)")}
                </Link>
              </li>
              <li>
                <Link href="/schemes" className="text-slate-200 hover:text-white transition">
                  {pickLocalized(language, "Government Scheme Finder", "ప్రభుత్వ పథకాల అన్వేషణ", "सरकारी योजना खोजकर्ता (Scheme Finder)")}
                </Link>
              </li>
              <li>
                <Link href="/documents" className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition">
                  <BookOpen className="h-3.5 w-3.5 text-[#FF9933]" aria-hidden="true" />
                  {t.nav.documents}
                </Link>
              </li>
              <li>
                <Link href="/updates" className="text-slate-200 hover:text-white transition">
                  {t.nav.updates}
                </Link>
              </li>
              <li>
                <Link href="/checklist" className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition">
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#FF9933]" aria-hidden="true" />
                  {t.nav.checklist}
                </Link>
              </li>
              <li>
                <Link href="/offices" className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition">
                  <MapPin className="h-3.5 w-3.5 text-[#FF9933]" aria-hidden="true" />
                  {t.footer.officeLocatorLabel}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-200 hover:text-white transition">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-slate-200 hover:text-white transition">
                  {t.footer.howItWorksFaqs}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-200 hover:text-white transition">
                  {t.footer.privacyDisclosures}
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Guides */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.popularGuides}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularDocs.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    href={`/documents/${doc.slug}`}
                    className="text-slate-200 hover:text-white transition"
                  >
                    <span>{pickLocalized(language, doc.name, doc.nameTe, doc.nameHi)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Government Portals */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.officialPortals}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {OFFICIAL_PORTALS.slice(0, 5).map((portal) => (
                <li key={portal.url}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition"
                  >
                    <span>{portal.shortName}</span>
                    <ExternalLink className="h-3 w-3 text-slate-300" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Trust Disclaimer */}
        <div className="mt-10 rounded-xl border border-white/15 bg-white/[0.04] p-4 text-xs leading-relaxed text-slate-200">
          <strong className="text-white">{t.footer.disclaimerTitle}</strong>{" "}
          {t.footer.disclaimerBody}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>{t.footer.copyright}</p>
            <span aria-hidden="true">•</span>
            <Link
              href="/privacy"
              className="text-slate-200 hover:text-white underline underline-offset-2 transition"
            >
              {t.footer.privacyLink}
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF9933]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#138808]" aria-hidden="true" />
            <span className="ml-1">{t.footer.builtForIndia}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
