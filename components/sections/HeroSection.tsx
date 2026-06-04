"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/language-context";
import { CheckIcon, WhatsAppIcon, ArrowRightIcon } from "../Icons";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section className="relative bg-white overflow-hidden pt-14 pb-0 lg:pt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-16 lg:pb-20">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-12 items-center">

          {/* ── Left: Content ── */}
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.09 }}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 bg-[#EDF7EA] text-[#237D13] text-[13px] font-semibold px-4 py-1.5 rounded-full border border-[#A8D8CF] tracking-wide uppercase">
                {t.hero.badge}
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold text-[#1A2820] leading-[1.1] tracking-tight"
            >
              {t.hero.headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className="text-[17px] text-[#3D4F42] leading-[1.7] max-w-lg"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* Trust checklist */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"
            >
              {t.hero.trust.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="flex-shrink-0 w-[20px] h-[20px] bg-[#2EA51A] rounded-full flex items-center justify-center">
                    <CheckIcon className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="text-[15px] text-[#1A2820] font-medium">{item.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#2EA51A] hover:bg-[#237D13] text-white px-7 py-[15px] rounded-[10px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_16px_rgba(46,165,26,0.28)] hover:shadow-[0_6px_24px_rgba(46,165,26,0.38)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                {t.hero.cta_primary}
              </a>
              <Link
                href="/mehsullar"
                className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#DDE5DE] text-[#3D4F42] hover:border-[#2EA51A] hover:text-[#2EA51A] px-7 py-[15px] rounded-[10px] font-semibold text-[15px] transition-all duration-200 hover:bg-[#EDF7EA]"
              >
                {t.hero.cta_secondary}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right: Image ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="hidden lg:block"
          >
            {/* box-shadow offset creates a layered frame without overflow issues */}
            <div
              className="relative rounded-[24px] overflow-hidden bg-[#EDF7EA]"
              style={{
                height: "520px",
                boxShadow: "20px 20px 0 0 #C2E0BB, 0 24px 64px rgba(0,0,0,0.09)",
              }}
            >
              <Image
                src="/hero-image.jpg"
                alt="Piksel Aqua su filtrasiya sistemi"
                fill
                className="object-cover object-center"
                priority
              />

              {/* Bottom fade — dissolves image into section bg */}
              <div
                className="absolute inset-x-0 bottom-0 pointer-events-none"
                style={{
                  height: "140px",
                  background: "linear-gradient(to top, white 0%, transparent 100%)",
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Section bottom gradient — bridges hero white → product categories #F7FAF7 */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: "72px",
          background: "linear-gradient(to bottom, transparent 0%, #F7FAF7 100%)",
        }}
      />
    </section>
  );
}
