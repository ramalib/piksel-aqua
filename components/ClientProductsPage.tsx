"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import { products, PRODUCT_CATEGORIES, getProductsByCategory } from "@/lib/products";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import { WhatsAppIcon, CheckIcon } from "./Icons";

function CategoryIcon({ category }: { category: string }) {
  const base = "w-10 h-10 text-[#2EA51A]";
  if (category === "Ev üçün") return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
  if (category === "Ofis / Biznes") return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
    </svg>
  );
  if (category === "Sənaye") return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
      <path d="M17 18h1M12 18h1M7 18h1" />
    </svg>
  );
  if (category === "Aksesuarlar") return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
  return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  );
}

export default function ClientProductsPage() {
  const [lang] = useState<Language>("az");
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<string>("Hamısı");
  const filtered = getProductsByCategory(activeCategory);

  return (
    <LanguageContext.Provider value={{ lang, setLang: () => {}, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">

          {/* ── Hero band ── */}
          <section className="bg-[#1A2820] py-[64px] lg:py-[80px]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-[2px] bg-[#2EA51A]" />
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#A8D8CF]">Məhsullar</span>
                </div>
                <h1 className="text-[32px] lg:text-[44px] font-bold text-white tracking-tight leading-[1.1] mb-3">
                  Su Təmizləmə Sistemləri
                </h1>
                <p className="text-[16px] text-white/50 max-w-xl leading-[1.7]">
                  Evdən sənayeyə, hər ehtiyac üçün sertifikatlı sistem. Qiymət öyrənmək üçün WhatsApp yazın.
                </p>
              </motion.div>
            </div>
          </section>

          {/* ── Category filter tabs ── */}
          <div className="sticky top-[72px] z-30 bg-white border-b border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="flex gap-1.5 overflow-x-auto py-3 scrollbar-hide">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`flex-shrink-0 px-4 py-2 rounded-[8px] text-[13px] font-semibold transition-all duration-150 ${
                      activeCategory === cat
                        ? "bg-[#2EA51A] text-white"
                        : "bg-[#F7FAF7] text-[#3D4F42] hover:bg-[#EDF7EA] hover:text-[#1A2820] border border-[#DDE5DE]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Product grid ── */}
          <section className="py-[64px] lg:py-[80px] bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="group bg-white border border-[#DDE5DE] rounded-[20px] overflow-hidden hover:border-[#C2E0BB] hover:shadow-[0_6px_32px_rgba(46,165,26,0.09)] transition-all duration-250"
                  >
                    {/* Thumbnail area */}
                    <div className="bg-[#F7FAF7] flex flex-col items-center justify-center py-10 px-6 border-b border-[#DDE5DE] relative">
                      <div className="w-[72px] h-[72px] bg-white border border-[#C2E0BB] rounded-[18px] flex items-center justify-center mb-0 shadow-sm">
                        <CategoryIcon category={product.category} />
                      </div>
                      {product.badge && (
                        <span className="absolute top-4 right-4 bg-[#2EA51A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Card body */}
                    <div className="p-6 flex flex-col flex-1">
                      {/* Category + name */}
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] mb-2">
                        {product.category}
                      </span>
                      <h2 className="text-[18px] font-bold text-[#1A2820] leading-snug mb-1.5">
                        {product.name}
                      </h2>
                      <p className="text-[14px] text-[#3D4F42] leading-[1.6] mb-5">
                        {product.description}
                      </p>

                      {/* Key specs row */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {product.specs.slice(0, 3).map((s) => (
                          <span
                            key={s.label}
                            className="text-[11px] font-medium text-[#3D4F42] bg-[#F7FAF7] border border-[#DDE5DE] rounded-full px-2.5 py-1"
                          >
                            {s.value}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#EEF2EE]">
                        <Link
                          href={`/mehsullar/${product.slug}`}
                          className="text-[14px] font-semibold text-[#2EA51A] hover:text-[#237D13] transition-colors group-hover:underline underline-offset-2"
                        >
                          Ətraflı bax →
                        </Link>
                        <a
                          href={`https://wa.me/994705370202?text=${encodeURIComponent(`Salam, ${product.name} haqqında məlumat almaq istəyirəm.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 bg-[#EDF7EA] border border-[#C2E0BB] rounded-full flex items-center justify-center hover:bg-[#2EA51A] hover:border-[#2EA51A] transition-all duration-200 group/wa"
                          title="WhatsApp ilə soruş"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover/wa:text-white transition-colors" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Empty state */}
              {filtered.length === 0 && (
                <div className="text-center py-20 text-[#7A9080]">
                  <p className="text-[16px]">Bu kateqoriyada məhsul tapılmadı.</p>
                </div>
              )}
            </div>
          </section>

          {/* ── Bottom CTA strip ── */}
          <section className="py-[56px] bg-[#F7FAF7] border-t border-[#DDE5DE]">
            <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
              <p className="text-[17px] font-semibold text-[#1A2820] mb-2">
                Hansı sistemin sizə uyğun olduğunu bilmirsiniz?
              </p>
              <p className="text-[15px] text-[#3D4F42] mb-6">
                WhatsApp ilə yazın. Mütəxəssisimiz pulsuz konsultasiya verəcək.
              </p>
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white px-7 py-[14px] rounded-[12px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(46,165,26,0.28)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Pulsuz Konsultasiya
              </a>
            </div>
          </section>

        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
