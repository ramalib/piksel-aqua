"use client";

import { useState } from "react";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import Header from "./Header";
import WhatsAppButton from "./WhatsAppButton";
import Footer from "./Footer";
import HeroSection from "./sections/HeroSection";
import ProductCategoriesSection from "./sections/ProductCategoriesSection";
import SolutionsSection from "./sections/SolutionsSection";
import ProcessSection from "./sections/ProcessSection";
import WhySection from "./sections/WhySection";
import BenefitsSection from "./sections/BenefitsSection";
import ReviewsSection from "./sections/ReviewsSection";
import CTASection from "./sections/CTASection";

export default function ClientPage() {
  const [lang, setLang] = useState<Language>("az");
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          {/* 1. Hero */}
          <HeroSection />
          {/* 2. Product Categories */}
          <ProductCategoriesSection />
          {/* 3. Services (with after-sales strip) */}
          <SolutionsSection />
          {/* 4. How We Work */}
          <ProcessSection />
          {/* 5. Why Piksel Aqua */}
          <WhySection />
          {/* 6. Extra Benefits */}
          <BenefitsSection />
          {/* 7. Customer Reviews */}
          <ReviewsSection />
          {/* 8. Final CTA */}
          <CTASection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
