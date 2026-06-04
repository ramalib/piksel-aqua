"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="grid lg:grid-cols-[42%_58%]">

        {/* ── Left: Dark identity panel ── */}
        <div className="bg-[#1A2820] flex flex-col justify-center px-10 py-16 lg:px-14 lg:py-20 min-h-[320px]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#2EA51A]" />
              <span className="text-[12px] font-semibold uppercase tracking-widest text-[#A8D8CF]">
                Haqqımızda
              </span>
            </div>

            <h1 className="text-[32px] lg:text-[40px] font-bold text-white leading-[1.15] tracking-tight">
              14 İllik Təcrübə ilə{" "}
              <span className="text-[#39B54A]">Təmiz Su Həlləri</span>
            </h1>

            <div className="inline-flex items-center gap-3 bg-white/8 border border-white/12 rounded-[12px] px-5 py-3 mt-2">
              <span className="text-[28px] font-extrabold text-[#2EA51A] leading-none">
                2010
              </span>
              <div className="w-px h-8 bg-white/15" />
              <p className="text-[13px] text-white/65 leading-snug">
                İldən bəri<br />Azərbaycanda
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Right: Intro text — bg-white so it flows into the section below ── */}
        <div className="bg-white flex flex-col justify-center px-10 py-16 lg:px-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-xl space-y-5"
          >
            <p className="text-[18px] text-[#1A2820] font-medium leading-[1.75]">
              Piksel Aqua olaraq evlər və müəssisələr üçün su təmizləmə
              sistemləri, texniki servis və uzunmüddətli dəstək xidmətləri
              təqdim edirik.
            </p>
            <p className="text-[16px] text-[#3D4F42] leading-[1.7]">
              İllərin təcrübəsinə əsaslanaraq müştərilərimizə keyfiyyətli
              məhsullar, peşəkar quraşdırma və etibarlı servis xidməti
              təqdim etməyə çalışırıq.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
