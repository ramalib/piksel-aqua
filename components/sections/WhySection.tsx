"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import { ClockIcon, ShieldCheckIcon, WrenchIcon, CycleIcon } from "../Icons";

const icons = [ClockIcon, ShieldCheckIcon, WrenchIcon, CycleIcon];

export default function WhySection() {
  const { t } = useLang();
  const items = t.why.items.slice(0, 4);

  return (
    <section className="py-[72px] lg:py-[80px] bg-[#F7FAF7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-12 lg:mb-14"
        >
          {/* Green accent line */}
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mx-auto mb-4" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-4">
            {t.why.headline}
          </h2>
          <p className="text-[17px] text-[#7A9080] leading-relaxed">
            {t.why.subheadline}
          </p>
        </motion.div>

        {/* 4-card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white rounded-2xl p-7 border border-[#DDE5DE] hover:border-[#C2E0BB] hover:shadow-[0_8px_32px_rgba(46,165,26,0.08)] transition-all duration-250"
              >
                {/* Icon container */}
                <div className="w-[56px] h-[56px] bg-[#EDF7EA] rounded-[12px] flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-[#2EA51A]" />
                </div>

                <h3 className="text-[18px] font-semibold text-[#1A2820] mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#3D4F42] leading-[1.65]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
