"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LanguageContext } from "@/lib/language-context";
import { translations, type Language } from "@/lib/translations";
import { siteServices } from "@/lib/site-services";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import { WhatsAppIcon, CheckIcon, WrenchIcon, RefreshIcon, ClockIcon, DropletIcon, BuildingIcon, ShieldCheckIcon } from "./Icons";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "qurashdirma": WrenchIcon,
  "filtr-deyishimi": RefreshIcon,
  "texniki-baxis": ClockIcon,
  "su-analizi": DropletIcon,
  "sənaye-həlləri": BuildingIcon,
  "zəmanət-xidməti": ShieldCheckIcon,
};

export default function ClientServicesPage() {
  const [lang] = useState<Language>("az");
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang: () => {}, t }}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">

          {/* ── Hero ── */}
          <section className="bg-[#1A2820] py-[64px] lg:py-[80px]">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-[60%_40%] gap-8 items-center"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[2px] bg-[#2EA51A]" />
                    <span className="text-[12px] font-bold uppercase tracking-widest text-[#A8D8CF]">Xidmətlər</span>
                  </div>
                  <h1 className="text-[32px] lg:text-[44px] font-bold text-white tracking-tight leading-[1.1] mb-3">
                    Quraşdırmadan Sonra da<br />
                    <span className="text-[#39B54A]">Yanınızdayıq</span>
                  </h1>
                  <p className="text-[16px] text-white/50 max-w-lg leading-[1.7]">
                    Sistem satışı yalnız başlanğıcdır. Quraşdırma, texniki baxış, filtr dəyişimi,
                    zəmanət. Hamısı bizim komandamızdadır.
                  </p>
                </div>

                {/* Trust stats */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { num: "14+", label: "İl təcrübə" },
                    { num: "24 saat", label: "Reaksiya müddəti" },
                    { num: "Pulsuz", label: "Quraşdırma" },
                    { num: "Ömür boyu", label: "Servis dəstəyi" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/6 border border-white/10 rounded-[14px] p-4">
                      <p className="text-[20px] font-extrabold text-[#39B54A] leading-none mb-1">{stat.num}</p>
                      <p className="text-[12px] text-white/45">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── Services grid ── */}
          <section className="py-[64px] lg:py-[80px] bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {siteServices.map((service, i) => {
                  const Icon = serviceIcons[service.slug] ?? WrenchIcon;
                  return (
                    <motion.div
                      key={service.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.45, delay: i * 0.07 }}
                      className="group bg-white border border-[#DDE5DE] rounded-[20px] p-7 hover:border-[#C2E0BB] hover:shadow-[0_6px_32px_rgba(46,165,26,0.09)] transition-all duration-250 flex flex-col"
                    >
                      {/* Top row: icon + duration */}
                      <div className="flex items-start justify-between mb-5">
                        <div className="w-[52px] h-[52px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[14px] flex items-center justify-center">
                          <Icon className="w-6 h-6 text-[#2EA51A]" />
                        </div>
                        {service.duration && (
                          <span className="text-[11px] font-semibold text-[#7A9080] bg-[#F7FAF7] border border-[#DDE5DE] rounded-full px-3 py-1">
                            {service.duration}
                          </span>
                        )}
                      </div>

                      {/* Name + tagline */}
                      <h2 className="text-[19px] font-bold text-[#1A2820] mb-1.5 leading-snug">
                        {service.name}
                      </h2>
                      <p className="text-[13px] font-semibold text-[#2EA51A] mb-3">{service.tagline}</p>
                      <p className="text-[14px] text-[#3D4F42] leading-[1.65] mb-5 flex-1">
                        {service.shortDesc}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-2 mb-6">
                        {service.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <div className="flex-shrink-0 w-4 h-4 bg-[#2EA51A] rounded-full flex items-center justify-center mt-0.5">
                              <CheckIcon className="w-2 h-2 text-white" />
                            </div>
                            <span className="text-[13px] text-[#3D4F42]">{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-[#EEF2EE]">
                        <Link
                          href={`/xidmetler/${service.slug}`}
                          className="text-[14px] font-semibold text-[#2EA51A] hover:text-[#237D13] transition-colors group-hover:underline underline-offset-2"
                        >
                          Ətraflı →
                        </Link>
                        <a
                          href="https://wa.me/994705370202"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A9080] hover:text-[#25D366] transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          Müraciət et
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ── Bottom CTA ── */}
          <section className="py-[56px] bg-[#1A2820]">
            <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
              <p className="text-[20px] font-bold text-white mb-2">
                Hansı xidmətə ehtiyacınız var?
              </p>
              <p className="text-[15px] text-white/45 mb-7">
                Əmin deyilsinizsə, yazın. Mütəxəssisimiz pulsuz qiymətləndirəcək.
              </p>
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white px-7 py-[14px] rounded-[12px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(46,165,26,0.35)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp ilə Müraciət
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
