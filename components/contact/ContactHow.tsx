"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "../Icons";

const steps = [
  {
    num: "01",
    title: "WhatsApp-dan yazırsınız",
    body: "Bir mesaj kifayətdir. Eviniz üçün, müəssisəniz üçün, ya sadəcə məlumat üçün. Fərqi yoxdur.",
  },
  {
    num: "02",
    title: "Mütəxəssisimiz cavab verir",
    body: "15 dəqiqə ərzində, iş saatları daxilində. Suallar verir, sizə uyğun sistemi müəyyən edir.",
  },
  {
    num: "03",
    title: "Pulsuz konsultasiya",
    body: "Heç bir öhdəlik, heç bir satış təzyiqi. Öyrənin, qərarı öz vaxtınızda verin.",
  },
];

export default function ContactHow() {
  return (
    <section className="py-[80px] lg:py-[96px] bg-[#F7FAF7]">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">

        <div className="bg-white border border-[#DDE5DE] rounded-[24px] p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-[36%_64%] gap-10 lg:gap-16 items-center">

            {/* ── Left: heading + CTA ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
              <h2 className="text-[24px] lg:text-[30px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-3">
                Sonra nə baş verir?
              </h2>
              <p className="text-[15px] text-[#3D4F42] leading-[1.7] mb-8">
                Yazandan pulsuz konsultasiyaya qədər üç addım. Sadə, sürətli, heç bir öhdəlik olmadan.
              </p>
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white px-6 py-4 rounded-[12px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(46,165,26,0.28)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                İndi başlayın
              </a>
            </motion.div>

            {/* ── Right: 3 steps ── */}
            <div className="space-y-6">
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="flex items-start gap-5"
                >
                  {/* Number */}
                  <span className="text-[36px] font-extrabold text-[#C2E0BB] leading-none flex-shrink-0 mt-[-4px] w-12 text-right">
                    {s.num}
                  </span>

                  {/* Content */}
                  <div className="flex-1 pt-1 border-l-2 border-[#EEF2EE] pl-5">
                    <h3 className="text-[16px] font-bold text-[#1A2820] mb-1">
                      {s.title}
                    </h3>
                    <p className="text-[14px] text-[#3D4F42] leading-[1.65]">
                      {s.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
