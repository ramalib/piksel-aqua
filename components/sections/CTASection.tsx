"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import { WhatsAppIcon, PhoneIcon, HeadsetIcon } from "../Icons";

export default function CTASection() {
  const { t } = useLang();

  return (
    <section id="contact" className="py-[80px] lg:py-[88px] bg-white">
      <div className="max-w-[800px] mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mx-auto mb-5" />
          <h2 className="text-[26px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-4">
            {t.cta.headline}
          </h2>
          <p className="text-[17px] text-[#7A9080] leading-relaxed">
            {t.cta.subheadline}
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          {/* Phone */}
          <a
            href="tel:+994999370202"
            className="group flex flex-col items-center text-center bg-[#F7FAF7] border border-[#DDE5DE] rounded-[16px] p-7 hover:border-[#C2E0BB] hover:bg-[#EDF7EA] transition-all duration-200"
          >
            <div className="w-[52px] h-[52px] bg-[#EDF7EA] group-hover:bg-white rounded-[12px] flex items-center justify-center mb-4 border border-[#C2E0BB] transition-colors duration-200">
              <PhoneIcon className="w-6 h-6 text-[#2EA51A]" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7A9080] mb-2">
              Telefon
            </p>
            <p className="text-[19px] font-bold text-[#1A2820] leading-none mb-1">
              +994 99 937 02 02
            </p>
            <p className="text-[13px] text-[#7A9080] mt-1">Zəng edin</p>
          </a>

          {/* WhatsApp — highlighted */}
          <a
            href="https://wa.me/994705370202"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center bg-[#EDF7EA] border-[1.5px] border-[#C2E0BB] rounded-[16px] p-7 hover:shadow-[0_8px_24px_rgba(46,165,26,0.15)] transition-all duration-200"
          >
            <div className="w-[52px] h-[52px] bg-white rounded-[12px] flex items-center justify-center mb-4 shadow-sm border border-[#C2E0BB]">
              <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7A9080] mb-2">
              WhatsApp
            </p>
            <p className="text-[19px] font-bold text-[#1A2820] leading-none mb-1">
              +994 70 537 02 02
            </p>
            <p className="text-[13px] text-[#7A9080] mt-1">Mesaj göndərin</p>
          </a>

          {/* Service line */}
          <a
            href="tel:+994999370303"
            className="group flex flex-col items-center text-center bg-[#F7FAF7] border border-[#DDE5DE] rounded-[16px] p-7 hover:border-[#C2E0BB] hover:bg-[#EDF7EA] transition-all duration-200"
          >
            <div className="w-[52px] h-[52px] bg-[#EDF7EA] group-hover:bg-white rounded-[12px] flex items-center justify-center mb-4 border border-[#C2E0BB] transition-colors duration-200">
              <HeadsetIcon className="w-6 h-6 text-[#2EA51A]" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7A9080] mb-2">
              Servis Dəstəyi
            </p>
            <p className="text-[19px] font-bold text-[#1A2820] leading-none mb-1">
              +994 99 937 03 03
            </p>
            <p className="text-[13px] text-[#7A9080] mt-1">Texniki dəstək</p>
          </a>
        </motion.div>

        {/* Primary CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center"
        >
          <a
            href="https://wa.me/994705370202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 w-full max-w-[420px] bg-[#2EA51A] hover:bg-[#237D13] text-white py-[18px] px-10 rounded-[12px] font-semibold text-[17px] transition-all duration-200 shadow-[0_6px_24px_rgba(46,165,26,0.28)] hover:shadow-[0_8px_32px_rgba(46,165,26,0.38)] hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-5 h-5" />
            {t.cta.cta_primary}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
