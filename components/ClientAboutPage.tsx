"use client";

import { useState } from "react";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import AboutHero from "./about/AboutHero";
import AboutMission from "./about/AboutMission";
import AboutDifferentiators from "./about/AboutDifferentiators";
import AboutYears from "./about/AboutYears";
import AboutCertsBadge from "./about/AboutCertsBadge";
import AboutCTA from "./about/AboutCTA";

export default function ClientAboutPage() {
  const [lang, setLang] = useState<Language>("az");
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <AboutHero />
          <AboutMission />
          <AboutDifferentiators />
          <AboutYears />
          <AboutCertsBadge />
          <AboutCTA />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
