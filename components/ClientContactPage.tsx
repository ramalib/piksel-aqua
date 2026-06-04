"use client";

import { useState } from "react";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import ContactHero from "./contact/ContactHero";
import ContactMain from "./contact/ContactMain";
import ContactHow from "./contact/ContactHow";

export default function ClientContactPage() {
  const [lang, setLang] = useState<Language>("az");
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <ContactHero />
          <ContactMain />
          <ContactHow />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
