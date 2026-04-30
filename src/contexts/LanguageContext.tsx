"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { en } from "@/locales/en";
import { ur } from "@/locales/ur";

type Language = "en" | "ur";
type Dictionary = typeof en;

interface LanguageContextType {
  language: Language;
  t: Dictionary;
  setLanguage: (lang: Language) => void;
  isUrdu: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en"); // Default to Urdu

  useEffect(() => {
    // Check local storage for saved language
    const saved = localStorage.getItem("language") as Language;
    if (saved && (saved === "en" || saved === "ur")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = language === "en" ? en : ur;
  const isUrdu = language === "ur";

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage, isUrdu }}>
      <div dir={isUrdu ? "rtl" : "ltr"} className={isUrdu ? "font-urdu" : "font-sans"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
