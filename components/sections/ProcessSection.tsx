"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import { PhoneIcon, FilterIcon, CheckCircleIcon, WrenchIcon, HeadsetIcon } from "../Icons";

const stepIcons = [PhoneIcon, FilterIcon, CheckCircleIcon, WrenchIcon, HeadsetIcon];

export default function ProcessSection() {
  const { t } = useLang();
  const steps = t.process.steps.slice(0, 5);

  return (
    <section className="py-[72px] lg:py-[80px] bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mx-auto mb-4" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-3">
            {t.process.headline}
          </h2>
          <p className="text-[17px] text-[#7A9080] leading-relaxed">
            {t.process.subheadline}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">

          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-[24px] left-[calc(10%+26px)] right-[calc(10%+26px)] h-px border-t-2 border-dashed border-[#C2E0BB] pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.09 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Number circle */}
                  <div className="relative mb-5">
                    {/* Step number badge */}
                    <div className="w-[52px] h-[52px] rounded-full bg-[#EDF7EA] border-2 border-[#C2E0BB] flex items-center justify-center relative z-10">
                      <span className="text-[18px] font-bold text-[#2EA51A]">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="w-[48px] h-[48px] bg-white border border-[#DDE5DE] rounded-[12px] flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5 text-[#2EA51A]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-[15px] font-semibold text-[#1A2820] mb-1.5 leading-snug px-2">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-[#7A9080] leading-relaxed max-w-[160px]">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
