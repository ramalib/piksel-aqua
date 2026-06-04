"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HomeIcon, BuildingIcon, FactoryIcon, FilterIcon, ArrowRightIcon } from "../Icons";

const categories = [
  {
    Icon: HomeIcon,
    label: "Ev üçün",
    desc: "Ailə üçün xüsusi dizayn olunmuş içməli su sistemləri. Quraşdırma pulsuz, texniki dəstək ömür boyu.",
    badge: "12+ model",
  },
  {
    Icon: BuildingIcon,
    label: "Ofis / Biznes",
    desc: "Komandanız üçün kompakt dispenser və nasos sistemləri. Az qulluq, yüksək effektivlik.",
    badge: "8+ model",
  },
  {
    Icon: FactoryIcon,
    label: "Sənaye",
    desc: "Müəssisələr üçün yüksək həcmli filtrasiya sistemləri. Xüsusi layihələndirmə xidməti ilə.",
    badge: "Xüsusi həll",
  },
  {
    Icon: FilterIcon,
    label: "Aksesuarlar",
    desc: "Orijinal filtrlər, kartuclar, ehtiyat hissələri. Sürətli çatdırılma, zəmanətli keyfiyyət.",
    badge: "20+ məhsul",
  },
];

export default function ProductCategoriesSection() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#F7FAF7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-4" />
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-2">
                Evinizə Uyğun Sistemi Tapın
              </h2>
              <p className="text-[17px] text-[#7A9080] leading-relaxed">
                Ev, ofis və sənaye üçün geniş çeşid. Hər büdcəyə, hər tələbə uyğun həll.
              </p>
            </div>
            <Link
              href="/mehsullar"
              className="hidden sm:inline-flex items-center gap-2 text-[14px] font-semibold text-[#2EA51A] hover:text-[#237D13] transition-colors whitespace-nowrap"
            >
              Bütün məhsullar
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map(({ Icon, label, desc, badge }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href="/mehsullar"
                className="group flex flex-col h-full bg-white rounded-[20px] border border-[#DDE5DE] p-7 hover:border-[#C2E0BB] hover:shadow-[0_8px_32px_rgba(46,165,26,0.07)] transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-[56px] h-[56px] bg-[#EDF7EA] rounded-[14px] flex items-center justify-center">
                    <Icon className="w-7 h-7 text-[#2EA51A]" />
                  </div>
                  <span className="text-[11px] font-bold text-[#237D13] bg-[#EDF7EA] border border-[#C2E0BB] px-2.5 py-1 rounded-full">
                    {badge}
                  </span>
                </div>

                <h3 className="text-[18px] font-semibold text-[#1A2820] mb-2 tracking-tight">
                  {label}
                </h3>
                <p className="text-[14px] text-[#3D4F42] leading-[1.65] flex-1">
                  {desc}
                </p>

                <div className="flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-[#2EA51A] group-hover:gap-3 transition-all duration-200">
                  Baxın
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-7 sm:hidden"
        >
          <Link
            href="/mehsullar"
            className="inline-flex items-center gap-2 border-[1.5px] border-[#DDE5DE] text-[#3D4F42] hover:border-[#2EA51A] hover:text-[#2EA51A] px-7 py-3 rounded-[10px] font-semibold text-[14px] transition-all duration-200"
          >
            Bütün məhsullar
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
