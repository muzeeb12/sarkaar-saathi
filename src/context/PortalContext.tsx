"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Language } from "@/types/portal";
import { UI_COPY, UIStrings } from "@/data/translations";

interface DemoUser {
  name: string;
  city: string;
  savedDocs: string[];
}

interface PortalContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: UIStrings;
  demoUser: DemoUser | null;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  loginAsDemoUser: (name?: string, city?: string) => void;
  logoutDemoUser: () => void;
  toggleSavedDoc: (slug: string) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [demoUser, setDemoUser] = useState<DemoUser | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "te" : "en"));
  };

  const loginAsDemoUser = (name = "Aarav Sharma (Demo)", city = "Nellore, AP") => {
    setDemoUser({
      name,
      city,
      savedDocs: ["income-certificate", "aadhaar-card"],
    });
    setIsLoginModalOpen(false);
  };

  const logoutDemoUser = () => {
    setDemoUser(null);
  };

  const toggleSavedDoc = (slug: string) => {
    if (!demoUser) {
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
  };

  return (
    <PortalContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: UI_COPY[language],
        demoUser,
        isLoginModalOpen,
        setIsLoginModalOpen,
        loginAsDemoUser,
        logoutDemoUser,
        toggleSavedDoc,
      }}
    >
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
