"use client";

import { useEffect, useState } from "react";
import type { UpdateUICopy } from "@/data/updateTranslations";
import { UPDATE_UI_COPY_CORE } from "@/data/updateTranslationsCore";
import type { OfficeTranslationBundle } from "@/lib/officeLocalization";
import { Language, SmartSearchHiTranslation } from "@/types/portal";
import { ReadinessRuleHiTranslation } from "@/types/readiness";
import {
  SchemeCategoryHi,
  SchemeCategorySlug,
  SchemeHiTranslation,
} from "@/types/schemes";

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const TELUGU_RE = /[\u0C00-\u0C7F]/;

/**
 * Lazily loads the Hindi smart-search synonym/title dataset on the client
 * only when Hindi UI or a Devanagari query is active.
 */
export function useSmartSearchHi(
  language: Language,
  query: string
): Record<string, SmartSearchHiTranslation> | undefined {
  const [hiMap, setHiMap] = useState<
    Record<string, SmartSearchHiTranslation> | undefined
  >(undefined);
  const needsHi = language === "hi" || DEVANAGARI_RE.test(query);

  useEffect(() => {
    if (!needsHi || hiMap) return;
    let active = true;
    void import("@/data/smartSearchIndexHi").then((mod) => {
      if (active) {
        setHiMap(mod.SMART_SEARCH_HI);
      }
    });
    return () => {
      active = false;
    };
  }, [needsHi, hiMap]);

  return hiMap;
}

export interface LazySchemesHiBundle {
  schemes: Record<string, SchemeHiTranslation>;
  categories: Record<SchemeCategorySlug, SchemeCategoryHi>;
}

/**
 * Lazily loads Hindi scheme translations only when Hindi UI or a Devanagari
 * search query is used on the Scheme Finder route.
 */
export function useSchemesHi(
  language: Language,
  query: string
): LazySchemesHiBundle | undefined {
  const [bundle, setBundle] = useState<LazySchemesHiBundle | undefined>(
    undefined
  );
  const needsHi = language === "hi" || DEVANAGARI_RE.test(query);

  useEffect(() => {
    if (!needsHi || bundle) return;
    let active = true;
    void import("@/data/schemesHi").then((mod) => {
      if (active) {
        setBundle({
          schemes: mod.SCHEMES_HI,
          categories: mod.SCHEME_CATEGORIES_HI,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [needsHi, bundle]);

  return bundle;
}

/**
 * Returns `UpdateUICopy` for EN/TE immediately and dynamically loads `UPDATE_UI_COPY_HI`
 * only when Hindi UI is selected so Update Explorer copy stays out of Home/Docs chunks.
 */
export function useUpdateUiCopy(language: Language): UpdateUICopy {
  const [hiCopy, setHiCopy] = useState<UpdateUICopy | undefined>(undefined);

  useEffect(() => {
    if (language !== "hi" || hiCopy) return;
    let active = true;
    void import("@/data/updateTranslationsHi").then((mod) => {
      if (active) {
        setHiCopy(mod.UPDATE_UI_COPY_HI);
      }
    });
    return () => {
      active = false;
    };
  }, [language, hiCopy]);

  if (language === "te") return UPDATE_UI_COPY_CORE.te;
  if (language === "hi") return hiCopy ?? UPDATE_UI_COPY_CORE.en;
  return UPDATE_UI_COPY_CORE.en;
}

/**
 * Lazily loads Telugu or Hindi office localization bundles only when needed
 * by language selection or script-specific search input.
 */
export function useOfficeTranslations(
  language: Language,
  query: string
): {
  teBundle?: OfficeTranslationBundle;
  hiBundle?: OfficeTranslationBundle;
} {
  const [teBundle, setTeBundle] = useState<OfficeTranslationBundle | undefined>(
    undefined
  );
  const [hiBundle, setHiBundle] = useState<OfficeTranslationBundle | undefined>(
    undefined
  );

  const needsTe = language === "te" || TELUGU_RE.test(query);
  const needsHi = language === "hi" || DEVANAGARI_RE.test(query);

  useEffect(() => {
    if (!needsTe || teBundle) return;
    let active = true;
    void import("@/data/officesTe").then((mod) => {
      if (active) {
        setTeBundle({
          types: mod.OFFICE_TYPE_TE,
          districts: mod.OFFICE_DISTRICT_TE,
          mandals: mod.OFFICE_MANDAL_TE,
          entries: mod.OFFICE_TEXT_TE,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [needsTe, teBundle]);

  useEffect(() => {
    if (!needsHi || hiBundle) return;
    let active = true;
    void import("@/data/officesHi").then((mod) => {
      if (active) {
        setHiBundle({
          types: mod.OFFICE_TYPE_HI,
          districts: mod.OFFICE_DISTRICT_HI,
          mandals: mod.OFFICE_MANDAL_HI,
          entries: mod.OFFICE_TEXT_HI,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [needsHi, hiBundle]);

  return { teBundle, hiBundle };
}

/**
 * Lazily loads Hindi translations for Citizen Readiness Checker rules
 * only when Hindi UI is active.
 */
export function useReadinessRulesHi(
  language: Language
): Record<string, ReadinessRuleHiTranslation> | undefined {
  const [hiRules, setHiRules] = useState<
    Record<string, ReadinessRuleHiTranslation> | undefined
  >(undefined);

  useEffect(() => {
    if (language !== "hi" || hiRules) return;
    let active = true;
    void import("@/data/readinessRulesHi").then((mod) => {
      if (active) {
        setHiRules(mod.READINESS_RULES_HI);
      }
    });
    return () => {
      active = false;
    };
  }, [language, hiRules]);

  return hiRules;
}

/**
 * Lazily loads Hindi scheme readiness question/option translation builder
 * only when Hindi UI is selected.
 */
export function useSchemeReadinessHi(
  language: Language
): typeof import("@/data/schemeReadinessHi").buildSchemeRuleHiTranslation | undefined {
  const [builder, setBuilder] = useState<
    typeof import("@/data/schemeReadinessHi").buildSchemeRuleHiTranslation | undefined
  >(undefined);

  useEffect(() => {
    if (language !== "hi" || builder) return;
    let active = true;
    void import("@/data/schemeReadinessHi").then((mod) => {
      if (active) {
        setBuilder(() => mod.buildSchemeRuleHiTranslation);
      }
    });
    return () => {
      active = false;
    };
  }, [language, builder]);

  return builder;
}

/**
 * Lazily loads Hindi checklist state-note resolver only when Hindi UI is selected,
 * keeping `checklistsHi.ts` (~25 KB) out of the initial EN/TE `/readiness` chunk.
 */
export function useChecklistStateNoteHi(
  language: Language
): ((docSlug: string, stateName: string) => string) | undefined {
  const [resolver, setResolver] = useState<
    ((docSlug: string, stateName: string) => string) | undefined
  >(undefined);

  useEffect(() => {
    if (language !== "hi" || resolver) return;
    let active = true;
    void import("@/data/checklistsHi").then((mod) => {
      if (active) {
        setResolver(() => mod.getChecklistStateNoteHi);
      }
    });
    return () => {
      active = false;
    };
  }, [language, resolver]);

  return resolver;
}
