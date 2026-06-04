"use client";

import { motion } from "framer-motion";
import { ShieldCheckIcon, AwardIcon, HeadsetIcon, CheckCircleIcon } from "../Icons";

const values = [
  {
    icon: ShieldCheckIcon,
    title: "Keyfiyyət",
    body: "Satdığımız hər avadanlıq beynəlxalq standartlara uyğundur. Keyfiyyət bizim üçün slogan yox, iş prinsipidir.",
  },
  {
    icon: AwardIcon,
    title: "Etibarlılıq",
    body: "14 ildir eyni standartlarla işləyirik. Müştəri bizə etibar edir. Biz bu etimadı qorumağı hər şeydən üstün tuturuq.",
  },
  {
    icon: HeadsetIcon,
    title: "Davamlı Dəstək",
    body: "Quraşdırma ilə işimiz bitmir. Texniki komandamız hər zaman sizinlə əlaqə saxlamağa hazırdır.",
  },
  {
    icon: CheckCircleIcon,
    title: "Şəffaflıq",
    body: "Qiymət, xidmət şərtləri, avadanlıq xüsusiyyətləri: hamısı açıqdır. Gizli ödəniş yoxdur.",
  },
];

export default function AboutValues() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#F7FAF7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2]">
            Dəyərlərimiz
          </h2>
          <p className="mt-3 text-[16px] text-[#3D4F42] max-w-lg leading-[1.7]">
            Bu prinsiplər reklamda deyil, hər gün gördüyümüz işdə özünü göstərir.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.09 }}
                className="bg-white border border-[#DDE5DE] rounded-[18px] p-7 hover:border-[#C2E0BB] hover:shadow-[0_4px_24px_rgba(46,165,26,0.08)] transition-all duration-200"
              >
                <div className="w-[52px] h-[52px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#2EA51A]" />
                </div>
                <h3 className="text-[17px] font-bold text-[#1A2820] mb-2.5">
                  {v.title}
                </h3>
                <p className="text-[14px] text-[#3D4F42] leading-[1.65]">
                  {v.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
