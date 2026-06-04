"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon, PhoneIcon, HeadsetIcon, InstagramIcon } from "../Icons";

const contacts = [
  {
    href: "tel:+994999370202",
    Icon: PhoneIcon,
    label: "Telefon",
    value: "+994 99 937 02 02",
    sub: "Zəng edin",
    highlighted: false,
  },
  {
    href: "https://wa.me/994705370202",
    Icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "+994 70 537 02 02",
    sub: "Mesaj göndərin",
    highlighted: true,
    external: true,
  },
  {
    href: "tel:+994999370303",
    Icon: HeadsetIcon,
    label: "Servis Dəstəyi",
    value: "+994 99 937 03 03",
    sub: "Texniki dəstək",
    highlighted: false,
  },
  {
    href: "https://www.instagram.com/piksel.aqua",
    Icon: InstagramIcon,
    label: "Instagram",
    value: "@piksel.aqua",
    sub: "Bizi izləyin",
    highlighted: false,
    external: true,
  },
];

export default function AboutCTA() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
          <h2 className="text-[26px] lg:text-[34px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-4 max-w-xl">
            Təmiz və Etibarlı Su Həlləri üçün Yanınızdayıq
          </h2>
          <div className="space-y-2 max-w-lg">
            <p className="text-[16px] text-[#3D4F42] leading-[1.7]">
              İstər ev, istər müəssisə üçün uyğun su təmizləmə sistemi
              axtarırsınızsa, komandamız sizə kömək etməyə hazırdır.
            </p>
            <p className="text-[16px] text-[#3D4F42] leading-[1.7]">
              Məhsul seçimi, quraşdırma və texniki dəstək üçün bizimlə
              əlaqə saxlaya bilərsiniz.
            </p>
          </div>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {contacts.map(({ href, Icon, label, value, sub, highlighted, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group flex flex-col items-center text-center rounded-[16px] p-6 transition-all duration-200 ${
                highlighted
                  ? "bg-[#EDF7EA] border-[1.5px] border-[#C2E0BB] hover:shadow-[0_8px_24px_rgba(46,165,26,0.15)]"
                  : "bg-[#F7FAF7] border border-[#DDE5DE] hover:border-[#C2E0BB] hover:bg-[#EDF7EA]"
              }`}
            >
              <div className={`w-[48px] h-[48px] rounded-[12px] flex items-center justify-center mb-3.5 border transition-colors duration-200 ${
                highlighted
                  ? "bg-white border-[#C2E0BB]"
                  : "bg-[#EDF7EA] border-[#C2E0BB] group-hover:bg-white"
              }`}>
                <Icon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A9080] mb-1.5">
                {label}
              </p>
              <p className="text-[14px] font-bold text-[#1A2820] leading-snug mb-1">
                {value}
              </p>
              <p className="text-[12px] text-[#7A9080]">{sub}</p>
            </a>
          ))}
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href="https://wa.me/994705370202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white px-8 py-[15px] rounded-[12px] font-semibold text-[16px] transition-all duration-200 shadow-[0_6px_24px_rgba(46,165,26,0.28)] hover:shadow-[0_8px_32px_rgba(46,165,26,0.38)] hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WhatsApp ilə Yazın
          </a>
        </motion.div>

      </div>
    </section>
  );
}
