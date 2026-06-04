"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="bg-[#1A2820] py-[72px] lg:py-[88px]">
      <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-5"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-[2px] bg-[#2EA51A]" />
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#A8D8CF]">
              Əlaqə
            </span>
            <div className="w-8 h-[2px] bg-[#2EA51A]" />
          </div>

          {/* Headline */}
          <h1 className="text-[36px] lg:text-[48px] font-bold text-white leading-[1.1] tracking-tight">
            Sualınız var?{" "}
            <span className="text-[#39B54A]">Yazın.</span>
            <br />
            Biz buradayıq.
          </h1>

          <p className="text-[17px] text-white/50 leading-[1.75] max-w-xl mx-auto">
            Form doldurmaq lazım deyil. WhatsApp, telefon ya da birbaşa
            ofisimizə gəlin. Hansı yol rahatdırsa, seçin.
          </p>

          {/* Trust pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              "⚡ 15 dəq ərzində cavab",
              "Pulsuz konsultasiya",
              "Heç bir öhdəlik yoxdur",
            ].map((pill) => (
              <span
                key={pill}
                className="text-[13px] font-medium text-white/65 bg-white/10 border border-white/15 rounded-full px-4 py-1.5"
              >
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
