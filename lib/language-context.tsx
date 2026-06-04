"use client";

import { createContext, useContext } from "react";
import type { Language, Translations } from "./translations";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: "az",
  setLang: () => {},
  t: {} as Translations,
});

export const useLang = () => useContext(LanguageContext);
