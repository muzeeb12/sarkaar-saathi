import { Language } from "@/types/portal";

export const LANGUAGE_STORAGE_KEY = "sarkaar_saathi_language_v1";

export const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: Language;
  shortLabel: string;
  nativeLabel: string;
  ariaLabel: string;
}> = [
  {
    code: "en",
    shortLabel: "EN",
    nativeLabel: "English",
    ariaLabel: "Switch interface language to English",
  },
  {
    code: "te",
    shortLabel: "తెలుగు",
    nativeLabel: "తెలుగు",
    ariaLabel: "Switch interface language to Telugu",
  },
  {
    code: "hi",
    shortLabel: "हिन्दी",
    nativeLabel: "हिन्दी",
    ariaLabel: "Switch interface language to Hindi",
  },
];

/**
 * Selects the localized string or structure for the active UI language,
 * safely falling back to English if an optional translation is omitted.
 */
export function pickLocalized<T>(
  language: Language,
  en: T,
  te?: T,
  hi?: T
): T {
  if (language === "te") return te ?? en;
  if (language === "hi") return hi ?? en;
  return en;
}

/**
 * Returns a strongly-typed localization helper bound to the active language,
 * eliminating duplicated inline `L` closures across UI components.
 */
export function createLocalizer(language: Language) {
  return function localize<T>(en: T, te?: T, hi?: T): T {
    return pickLocalized(language, en, te, hi);
  };
}

/**
 * Cycles through English -> Telugu -> Hindi -> English cleanly for legacy toggle callers.
 */
export function getNextLanguage(current: Language): Language {
  if (current === "en") return "te";
  if (current === "te") return "hi";
  return "en";
}

export function isSupportedLanguage(val: unknown): val is Language {
  return val === "en" || val === "te" || val === "hi";
}
