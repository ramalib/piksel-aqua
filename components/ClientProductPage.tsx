"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import type { Product } from "@/lib/products";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import { WhatsAppIcon, PhoneIcon, CheckIcon, ArrowRightIcon } from "./Icons";

function FilterSystemSVG() {
  return (
    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" aria-hidden="true">
      {/* Background */}
      <rect width="320" height="280" rx="16" fill="#EDF7EA" />

      {/* Stage labels */}
      {["PP", "C1", "RO", "C2", "UV"].map((label, i) => {
        const x = 30 + i * 54;
        return (
          <g key={label}>
            {/* Cylinder */}
            <rect x={x} y={70} width={36} height={110} rx={10} fill="white" stroke="#C2E0BB" strokeWidth="1.5" />
            {/* Cap */}
            <rect x={x} y={70} width={36} height={14} rx={7} fill={i === 2 ? "#2EA51A" : "#39B54A"} />
            {/* Layers inside */}
            {[0, 1, 2, 3, 4].map((j) => (
              <rect
                key={j}
                x={x + 5}
                y={90 + j * 14}
                width={26}
                height={3}
                rx={1.5}
                fill={`rgba(46,165,26,${0.2 + j * 0.12})`}
              />
            ))}
            {/* Label */}
            <text x={x + 18} y={200} textAnchor="middle" fontSize="9" fill="#3D4F42" fontFamily="sans-serif" fontWeight="700">{label}</text>
            {/* Connector pipe (not after last) */}
            {i < 4 && (
              <line x1={x + 36} y1={125} x2={x + 54} y2={125} stroke="#C2E0BB" strokeWidth="3" strokeLinecap="round" />
            )}
          </g>
        );
      })}

      {/* Input arrow */}
      <path d="M10 125 L30 125" stroke="#A8D8CF" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 118 L30 125 L22 132" stroke="#A8D8CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="6" y="115" fontSize="7.5" fill="#7A9080" fontFamily="sans-serif">Giriş</text>

      {/* Output arrow */}
      <path d="M300 125 L310 125" stroke="#2EA51A" strokeWidth="3" strokeLinecap="round" />
      <path d="M302 118 L310 125 L302 132" stroke="#2EA51A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="294" y="115" fontSize="7.5" fill="#2EA51A" fontFamily="sans-serif">Təmiz</text>

      {/* Storage tank below */}
      <rect x="110" y="220" width="100" height="44" rx="12" fill="white" stroke="#C2E0BB" strokeWidth="1.5" />
      <rect x="110" y="220" width="100" height="18" rx="6" fill="#EDF7EA" />
      <text x="160" y="232" textAnchor="middle" fontSize="8.5" fill="#3D4F42" fontFamily="sans-serif" fontWeight="600">Su çəni · 10 L</text>
      <text x="160" y="253" textAnchor="middle" fontSize="8" fill="#7A9080" fontFamily="sans-serif">Ehtiyat su saxlanır</text>
      {/* Connecting pipe */}
      <line x1="160" y1="180" x2="160" y2="220" stroke="#C2E0BB" strokeWidth="2" strokeDasharray="4 3" />

      {/* Certificate badge */}
      <rect x="220" y="16" width="90" height="38" rx="10" fill="white" stroke="#C2E0BB" strokeWidth="1.2" />
      <text x="265" y="31" textAnchor="middle" fontSize="7.5" fill="#2EA51A" fontFamily="sans-serif" fontWeight="700">ISO 9001</text>
      <text x="265" y="43" textAnchor="middle" fontSize="7" fill="#7A9080" fontFamily="sans-serif">Sertifikatlı</text>
    </svg>
  );
}

export default function ClientProductPage({ product }: { product: Product }) {
  const [lang] = useState<Language>("az");
  const t = translations[lang];

  const waMessage = encodeURIComponent(`Salam, ${product.name} haqqında məlumat almaq istəyirəm.`);

  return (
    <LanguageContext.Provider value={{ lang, setLang: () => {}, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">

          {/* ── Breadcrumb ── */}
          <div className="bg-[#F7FAF7] border-b border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8 py-3">
              <nav className="flex items-center gap-2 text-[13px] text-[#7A9080]">
                <Link href="/" className="hover:text-[#2EA51A] transition-colors">Ana Səhifə</Link>
                <span>/</span>
                <Link href="/mehsullar" className="hover:text-[#2EA51A] transition-colors">Məhsullar</Link>
                <span>/</span>
                <span className="text-[#1A2820] font-medium truncate max-w-[200px]">{product.name}</span>
              </nav>
            </div>
          </div>

          {/* ── Main product section ── */}
          <section className="py-[56px] lg:py-[80px] bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-[48%_52%] gap-10 lg:gap-16 items-start">

                {/* ── Left: visual ── */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55 }}
                >
                  <div className="bg-[#F7FAF7] rounded-[24px] border border-[#DDE5DE] p-8">
                    <FilterSystemSVG />
                  </div>

                  {/* Suitable locations */}
                  <div className="mt-5 px-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] mb-3">Uyğun olduğu yerlər</p>
                    <div className="flex flex-wrap gap-2">
                      {product.suitable.map((s) => (
                        <span key={s} className="text-[13px] font-medium text-[#1A2820] bg-[#F7FAF7] border border-[#DDE5DE] rounded-full px-3 py-1.5">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* ── Right: product info ── */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="space-y-6"
                >
                  {/* Category + badge */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] bg-[#F7FAF7] border border-[#DDE5DE] rounded-full px-3 py-1">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-[#2EA51A] rounded-full px-3 py-1">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Name + tagline */}
                  <div>
                    <h1 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.15] mb-2">
                      {product.name}
                    </h1>
                    <p className="text-[18px] text-[#3D4F42] font-medium leading-[1.5]">
                      {product.tagline}
                    </p>
                  </div>

                  <p className="text-[15px] text-[#3D4F42] leading-[1.75]">
                    {product.longDesc}
                  </p>

                  {/* Specs table */}
                  <div className="border border-[#DDE5DE] rounded-[16px] overflow-hidden">
                    <div className="px-5 py-3 bg-[#F7FAF7] border-b border-[#DDE5DE]">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080]">Texniki parametrlər</p>
                    </div>
                    {product.specs.map((s, i) => (
                      <div key={s.label} className={`flex justify-between items-center px-5 py-3 text-[14px] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFCFA]"}`}>
                        <span className="text-[#7A9080]">{s.label}</span>
                        <span className="font-semibold text-[#1A2820]">{s.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={`https://wa.me/994705370202?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white py-[14px] px-6 rounded-[12px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(46,165,26,0.28)] hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      Qiymət soruşun
                    </a>
                    <a
                      href="tel:+994999370202"
                      className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#DDE5DE] text-[#1A2820] hover:border-[#2EA51A] hover:text-[#2EA51A] py-[14px] px-6 rounded-[12px] font-semibold text-[15px] transition-all duration-200"
                    >
                      <PhoneIcon className="w-4 h-4" />
                      Zəng et
                    </a>
                  </div>

                  <p className="text-[12px] text-[#7A9080]">
                    Pulsuz konsultasiya · Heç bir öhdəlik tələb edilmir
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ── What's included ── */}
          <section className="py-[64px] lg:py-[80px] bg-[#F7FAF7] border-t border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
                <h2 className="text-[24px] lg:text-[30px] font-bold text-[#1A2820] tracking-tight mb-8">
                  Bu sistemə nə daxildir?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {product.includes.map((item) => (
                    <div key={item} className="flex items-start gap-3 bg-white border border-[#DDE5DE] rounded-[12px] p-4">
                      <div className="flex-shrink-0 w-5 h-5 bg-[#2EA51A] rounded-full flex items-center justify-center mt-0.5">
                        <CheckIcon className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-[14px] text-[#1A2820] font-medium leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── Back to catalog ── */}
          <div className="py-8 bg-white border-t border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <Link
                href="/mehsullar"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#3D4F42] hover:text-[#2EA51A] transition-colors"
              >
                ← Bütün məhsullara qayıt
              </Link>
            </div>
          </div>

        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
