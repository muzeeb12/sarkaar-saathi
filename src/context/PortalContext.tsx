"use client";

import React, {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Language } from "@/types/portal";
import { UI_COPY_CORE, type UIStrings } from "@/data/translationsCore";
import {
  createLocalizer,
  getNextLanguage,
  isSupportedLanguage,
  LANGUAGE_STORAGE_KEY,
} from "@/lib/i18n";
import { NextSearchParamsBridge } from "@/lib/useLocationSearch";

interface DemoUser {
  name: string;
  city: string;
  savedDocs: string[];
}

interface PortalContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  localize: <T>(en: T, te?: T, hi?: T) => T;
  t: UIStrings;
  demoUser: DemoUser | null;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  loginAsDemoUser: (name?: string, city?: string) => void;
  logoutDemoUser: () => void;
  toggleSavedDoc: (slug: string) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);
const LANG_CHANGE_EVENT = "sarkaar-saathi-lang-change";

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(
    subscribeToLanguage,
    getLanguageSnapshot,
    () => "en"
  );
  const [demoUser, setDemoUser] = useState<DemoUser | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [hiCopy, setHiCopy] = useState<UIStrings | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (language !== "hi" || hiCopy) return;
    let active = true;
    void import("@/data/translationsHi").then((mod) => {
      if (active) {
        setHiCopy(mod.UI_COPY_HI);
      }
    });
    return () => {
      active = false;
    };
  }, [language, hiCopy]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore private-mode storage restrictions cleanly
    }
    document.documentElement.lang = lang;
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(getNextLanguage(getLanguageSnapshot()));
  }, [setLanguage]);

  const loginAsDemoUser = useCallback(
    (name = "Aarav Sharma (Demo)", city = "Nellore, AP") => {
      setDemoUser({
        name,
        city,
        savedDocs: ["income-certificate", "aadhaar-card"],
      });
      setIsLoginModalOpen(false);
    },
    []
  );

  const logoutDemoUser = useCallback(() => {
    setDemoUser(null);
  }, []);

  const hasDemoUser = demoUser !== null;

  const toggleSavedDoc = useCallback(
    (slug: string) => {
      if (!hasDemoUser) {
        setIsLoginModalOpen(true);
        return;
      }
      setDemoUser((prev) => {
        if (!prev) return prev;
        const exists = prev.savedDocs.includes(slug);
        return {
          ...prev,
          savedDocs: exists
            ? prev.savedDocs.filter((d) => d !== slug)
            : [...prev.savedDocs, slug],
        };
      });
    },
    [hasDemoUser]
  );

  const localize = useMemo(() => createLocalizer(language), [language]);

  const activeCopy =
    language === "te"
      ? UI_COPY_CORE.te
      : language === "hi"
        ? hiCopy ?? UI_COPY_CORE.en
        : UI_COPY_CORE.en;

  const contextValue = useMemo<PortalContextType>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      localize,
      t: activeCopy,
      demoUser,
      isLoginModalOpen,
      setIsLoginModalOpen,
      loginAsDemoUser,
      logoutDemoUser,
      toggleSavedDoc,
    }),
    [
      language,
      activeCopy,
      setLanguage,
      toggleLanguage,
      localize,
      demoUser,
      isLoginModalOpen,
      loginAsDemoUser,
      logoutDemoUser,
      toggleSavedDoc,
    ]
  );

  return (
    <PortalContext.Provider value={contextValue}>
      <Suspense fallback={null}>
        <NextSearchParamsBridge />
      </Suspense>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within a PortalProvider");
  }
  return ctx;
}
