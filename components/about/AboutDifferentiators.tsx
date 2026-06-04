"use client";

import { motion } from "framer-motion";
import { AwardIcon, HeadsetIcon, ShieldCheckIcon, CreditCardIcon } from "../Icons";

const panels = [
  {
    icon: AwardIcon,
    title: "Təcrübə və Etibar",
    body: "14 illik təcrübə ilə formalaşmış praktik bilik və peşəkar yanaşma.",
  },
  {
    icon: HeadsetIcon,
    title: "Satışdan Sonra Dəstək",
    body: "Müştərilərimiz üçün texniki servis və davamlı dəstək xidməti.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Sertifikatlı Məhsullar",
    body: "Keyfiyyəti təsdiqlənmiş su təmizləmə sistemləri və avadanlıqlar.",
  },
  {
    icon: CreditCardIcon,
    title: "Sərfəli Qiymətlər",
    body: "Əlavə vasitəçi xərcləri olmadan daha uyğun qiymət siyasəti.",
  },
];

export default function AboutDifferentiators() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#F7FAF7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2]">
            Bizi Fərqləndirən Nədir?
          </h2>
          <p className="mt-3 text-[16px] text-[#3D4F42] max-w-lg leading-[1.7]">
            Bazarda çox şirkət var. Aşağıdakılar bizim fərqimizi konkret göstərir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {panels.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.09 }}
                className="bg-white border border-[#DDE5DE] rounded-[20px] p-8 hover:border-[#C2E0BB] hover:shadow-[0_4px_24px_rgba(46,165,26,0.08)] transition-all duration-200"
              >
                <div className="w-[52px] h-[52px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#2EA51A]" />
                </div>
                <h3 className="text-[18px] font-bold text-[#1A2820] mb-2.5 leading-snug">
                  {p.title}
                </h3>
                <p className="text-[15px] text-[#3D4F42] leading-[1.65]">
                  {p.body}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
