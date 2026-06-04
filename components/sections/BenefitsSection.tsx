"use client";

import { motion } from "framer-motion";
import { TruckIcon, WrenchIcon, MapPinIcon, CreditCardIcon, LayersIcon, CycleIcon } from "../Icons";

const benefits = [
  { icon: TruckIcon,      label: "Pulsuz çatdırılma" },
  { icon: WrenchIcon,     label: "Pulsuz quraşdırma" },
  { icon: MapPinIcon,     label: "Bölgələrə göndəriş" },
  { icon: CreditCardIcon, label: "Kredit imkanı" },
  { icon: LayersIcon,     label: "Hissəli ödəniş" },
  { icon: CycleIcon,      label: "Ömürboyu servis dəstəyi" },
];

export default function BenefitsSection() {
  return (
    <section className="py-[56px] lg:py-[64px] bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-[24px] lg:text-[32px] font-bold text-[#1A2820] tracking-tight">
            Sizin Üçün Əlavə Üstünlüklər
          </h2>
        </motion.div>

        {/* 3×2 benefit grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="flex items-center gap-3.5 bg-[#F7FAF7] rounded-[12px] border border-[#DDE5DE] px-5 py-4 hover:border-[#C2E0BB] transition-colors duration-200"
            >
              <div className="flex-shrink-0 w-9 h-9 bg-[#EDF7EA] rounded-[8px] flex items-center justify-center">
                <Icon className="w-[18px] h-[18px] text-[#2EA51A]" />
              </div>
              <span className="text-[15px] font-semibold text-[#1A2820]">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
