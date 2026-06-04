"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { WrenchIcon, CycleIcon, ShieldCheckIcon, HeadsetIcon, ArrowRightIcon } from "../Icons";

const services = [
  {
    Icon: WrenchIcon,
    tag: "Eyni Gün",
    title: "Peşəkar Quraşdırma",
    desc: "Mütəxəssis texniklər tərəfindən evinizə uyğun sistemin quraşdırılması. Eyni gün xidmət, bütün işlər pulsuz.",
    href: "/xidmetler/qurashdirma",
  },
  {
    Icon: CycleIcon,
    tag: "Hər 6 Ayda",
    title: "Filtr Dəyişimi",
    desc: "Vaxtında dəyişim sistemin effektivliyini tam qoruyur. SMS xatırlatma, ev çıxışı, 30 dəqiqədə tamamlama.",
    href: "/xidmetler/filtr-deyishimi",
  },
  {
    Icon: ShieldCheckIcon,
    tag: "İllik Planlı",
    title: "Texniki Baxış",
    desc: "İllik tam müayinə: bütün hissələrin yoxlanması, göstəricilərin tənzimlənməsi, erkən aşkarlama.",
    href: "/xidmetler/texniki-baxis",
  },
  {
    Icon: HeadsetIcon,
    tag: "Ömür Boyu",
    title: "Zəmanət & Dəstək",
    desc: "Alışdan sonra da yanınızdayıq. Ömür boyu texniki dəstək, sürətli müdaxilə, tam zəmanət əhatəsi.",
    href: "/xidmetler/zemanyet-xidmeti",
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-[80px] lg:py-[88px] bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-4" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-3">
            Satın Aldınız. Xidmət Başlandı.
          </h2>
          <p className="text-[17px] text-[#7A9080] leading-relaxed max-w-lg">
            Quraşdırma, texniki baxış, filtr dəyişimi. Hər addımda peşəkar komanda yanınızda.
          </p>
        </motion.div>

        {/* 2×2 service cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {services.map(({ Icon, tag, title, desc, href }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.09 }}
              className="group bg-[#F7FAF7] rounded-[20px] border border-[#DDE5DE] p-8 hover:border-[#C2E0BB] hover:shadow-[0_8px_32px_rgba(46,165,26,0.07)] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-[56px] h-[56px] bg-[#EDF7EA] rounded-[12px] border border-[#C2E0BB] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 text-[#2EA51A]" />
                </div>
                <span className="text-[11px] font-bold text-[#237D13] bg-[#EDF7EA] border border-[#C2E0BB] px-3 py-1 rounded-full tracking-wider uppercase whitespace-nowrap">
                  {tag}
                </span>
              </div>

              <h3 className="text-[19px] font-semibold text-[#1A2820] mb-2.5 tracking-tight">
                {title}
              </h3>
              <p className="text-[15px] text-[#3D4F42] leading-[1.65] mb-5">
                {desc}
              </p>

              <Link
                href={href}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2EA51A] hover:text-[#237D13] transition-colors group-hover:gap-2.5 duration-200"
              >
                Ətraflı bax
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* After-sales strip — incorporates Satışdan Sonra messaging */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 rounded-[20px] bg-[#2EA51A] px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70 mb-1">
              SATIŞDAN SONRA DA
            </p>
            <h3 className="text-[20px] lg:text-[22px] font-bold text-white leading-snug">
              Alışdan sonra da yanınızdayıq
            </h3>
            <p className="text-[14px] text-white/80 mt-1.5 leading-relaxed">
              Zəmanət, servis, sürətli müdaxilə. Bunlar hər Piksel Aqua alışının ayrılmaz hissəsidir.
            </p>
          </div>
          <Link
            href="/xidmetler"
            className="inline-flex items-center gap-2 bg-white text-[#2EA51A] hover:bg-[#F0FBF0] px-6 py-3 rounded-[10px] font-semibold text-[14px] transition-all duration-200 whitespace-nowrap flex-shrink-0 shadow-[0_2px_12px_rgba(0,0,0,0.1)]"
          >
            Bütün xidmətlər
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
