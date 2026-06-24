"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { translations, type Lang } from "./ecommerce-data";
import { useLang } from "@/components/ui/lang-context";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Record<string, string>;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function EcommerceLangProvider({ children }: { children: ReactNode }) {
  const { lang: globalLang } = useLang();
  const lang: Lang = globalLang.startsWith("en") ? "en" : globalLang.startsWith("es") ? "es" : "pt";
  const setLang = () => {
    // Language is now controlled by the global footer/header
  };

  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useEcommerceLang() {
  return useContext(LangContext);
}
