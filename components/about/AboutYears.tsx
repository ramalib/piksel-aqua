"use client";

import { motion } from "framer-motion";
import { CheckIcon } from "../Icons";

const services = [
  "Ev üçün su təmizləmə sistemləri",
  "Sənaye tipli sistemlər",
  "Su yumşaltma sistemləri",
  "Filtr və kartric yenilənməsi",
  "Texniki servis və təmir",
  "Quraşdırma xidmətləri",
  "Ehtiyat hissələri və aksesuarlar",
];

export default function AboutYears() {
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
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-3">
            Təklif Etdiyimiz Həllər
          </h2>
          <p className="text-[16px] text-[#3D4F42] leading-[1.7] max-w-lg">
            Piksel Aqua müxtəlif ehtiyaclara uyğun su təmizləmə və su
            yumşaltma sistemləri təqdim edir.
          </p>
        </motion.div>

        {/* Service grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-4 bg-[#F7FAF7] border border-[#DDE5DE] rounded-[12px] px-5 py-4 hover:border-[#C2E0BB] hover:bg-[#EDF7EA] transition-colors duration-200"
            >
              <div className="flex-shrink-0 w-7 h-7 bg-white border border-[#C2E0BB] rounded-full flex items-center justify-center">
                <CheckIcon className="w-3 h-3 text-[#2EA51A]" />
              </div>
              <span className="text-[15px] font-medium text-[#1A2820]">
                {item}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
