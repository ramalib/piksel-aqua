"use client";

import { motion } from "framer-motion";

export default function AboutMission() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2]">
            Biz Kimik?
          </h2>
        </motion.div>

        {/* Lead statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="border-l-[3px] border-[#2EA51A] pl-6 mb-10"
        >
          <p className="text-[18px] lg:text-[20px] text-[#1A2820] font-medium leading-[1.75]">
            Piksel Aqua su təmizləmə sahəsində fəaliyyət göstərən və
            müştərilərinə daha keyfiyyətli içməli su həlləri təqdim edən
            yerli şirkətdir.
          </p>
        </motion.div>

        {/* Supporting text */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="grid lg:grid-cols-2 gap-x-16 gap-y-5"
        >
          <p className="text-[16px] text-[#3D4F42] leading-[1.7]">
            Fəaliyyətimiz boyunca əsas məqsədimiz yalnız məhsul satmaq
            deyil, müştərilərimiz üçün uzunmüddətli və etibarlı həllər
            təqdim etmək olmuşdur.
          </p>
          <p className="text-[16px] text-[#3D4F42] leading-[1.7]">
            Bu səbəbdən quraşdırma, texniki servis, filtr yenilənməsi və
            ehtiyat hissələri də daxil olmaqla tam dəstək xidməti
            göstəririk.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
