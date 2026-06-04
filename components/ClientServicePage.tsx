"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import type { SiteService } from "@/lib/site-services";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import { WhatsAppIcon, PhoneIcon, CheckIcon } from "./Icons";

export default function ClientServicePage({ service }: { service: SiteService }) {
  const [lang] = useState<Language>("az");
  const t = translations[lang];

  const waMessage = encodeURIComponent(`Salam, ${service.name} xidməti haqqında məlumat almaq istəyirəm.`);

  return (
    <LanguageContext.Provider value={{ lang, setLang: () => {}, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">

          {/* ── Hero ── */}
          <section className="bg-[#1A2820]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8 py-[64px] lg:py-[80px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-[58%_42%] gap-10 items-center"
              >
                {/* Left: text */}
                <div>
                  {/* Breadcrumb */}
                  <nav className="flex items-center gap-2 text-[12px] text-white/35 mb-5">
                    <Link href="/" className="hover:text-white/60 transition-colors">Ana Səhifə</Link>
                    <span>/</span>
                    <Link href="/xidmetler" className="hover:text-white/60 transition-colors">Xidmətlər</Link>
                    <span>/</span>
                    <span className="text-white/55">{service.name}</span>
                  </nav>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[2px] bg-[#2EA51A]" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#A8D8CF]">Xidmət</span>
                  </div>
                  <h1 className="text-[30px] lg:text-[42px] font-bold text-white tracking-tight leading-[1.12] mb-3">
                    {service.name}
                  </h1>
                  <p className="text-[17px] text-[#39B54A] font-semibold mb-4">{service.tagline}</p>
                  <p className="text-[15px] text-white/50 leading-[1.75] max-w-lg">
                    {service.shortDesc}
                  </p>

                  {/* Duration chip */}
                  {service.duration && (
                    <div className="inline-flex items-center gap-2 mt-5 bg-white/8 border border-white/12 rounded-full px-4 py-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2EA51A]" />
                      <span className="text-[13px] text-white/70 font-medium">{service.duration}</span>
                    </div>
                  )}
                </div>

                {/* Right: CTA card */}
                <div className="bg-white/5 border border-white/10 rounded-[20px] p-7 space-y-4">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-white/40 mb-2">Müraciət et</p>
                  <a
                    href={`https://wa.me/994705370202?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full bg-[#2EA51A] hover:bg-[#237D13] text-white py-[14px] rounded-[12px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(46,165,26,0.35)]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    WhatsApp ilə Yaz
                  </a>
                  <a
                    href="tel:+994999370202"
                    className="flex items-center justify-center gap-2 w-full border border-white/15 text-white/75 hover:text-white hover:border-white/30 py-[13px] rounded-[12px] font-medium text-[14px] transition-all duration-200"
                  >
                    <PhoneIcon className="w-4 h-4" />
                    +994 99 937 02 02
                  </a>
                  <p className="text-[12px] text-white/30 text-center">
                    Pulsuz qiymətləndirmə · Öhdəlik tələb edilmir
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── How it works ── */}
          <section className="py-[64px] lg:py-[80px] bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="grid lg:grid-cols-[42%_58%] gap-12 lg:gap-20 items-start">

                {/* Left: heading */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
                  <h2 className="text-[24px] lg:text-[32px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-4">
                    Necə işləyir?
                  </h2>
                  <p className="text-[15px] text-[#3D4F42] leading-[1.7]">
                    Müraciətdən tamamlanmaya qədər hər addım aydındır. Heç bir sürpriz, heç bir gizli addım.
                  </p>
                </motion.div>

                {/* Right: steps */}
                <div className="space-y-6">
                  {service.steps.map((step, i) => (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.09 }}
                      className="flex items-start gap-5"
                    >
                      <span className="text-[34px] font-extrabold text-[#C2E0BB] leading-none flex-shrink-0 w-10 text-right mt-[-2px]">
                        {step.num}
                      </span>
                      <div className="flex-1 border-l-2 border-[#EEF2EE] pl-5">
                        <h3 className="text-[16px] font-bold text-[#1A2820] mb-1">{step.title}</h3>
                        <p className="text-[14px] text-[#3D4F42] leading-[1.65]">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── What's included + When needed ── */}
          <section className="py-[64px] lg:py-[80px] bg-[#F7FAF7] border-t border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

                {/* Included */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
                  <h2 className="text-[22px] font-bold text-[#1A2820] mb-6">Bu xidmətə nə daxildir?</h2>
                  <ul className="space-y-3">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 bg-[#2EA51A] rounded-full flex items-center justify-center mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5 text-white" />
                        </div>
                        <span className="text-[14px] text-[#1A2820] font-medium leading-[1.5]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* When needed */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                >
                  <div className="w-10 h-[3px] bg-[#DDE5DE] rounded-full mb-5" />
                  <h2 className="text-[22px] font-bold text-[#1A2820] mb-6">Bu xidmət nə vaxt lazımdır?</h2>
                  <ul className="space-y-3">
                    {service.whenNeeded.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#7A9080] mt-[7px]" />
                        <span className="text-[14px] text-[#3D4F42] leading-[1.6]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ── Back link ── */}
          <div className="py-7 bg-white border-t border-[#DDE5DE]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <Link
                href="/xidmetler"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#3D4F42] hover:text-[#2EA51A] transition-colors"
              >
                ← Bütün xidmətlərə qayıt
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
