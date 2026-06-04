"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import { CheckIcon, WhatsAppIcon } from "../Icons";

/* ─── SVG illustration for the right panel ─── */
function ServiceIllustration() {
  return (
    <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Background panel */}
      <rect x="20" y="20" width="360" height="300" rx="16" fill="rgba(255,255,255,0.07)" />

      {/* Technician figure */}
      {/* Head */}
      <circle cx="200" cy="80" r="28" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
      <circle cx="200" cy="80" r="22" fill="rgba(255,255,255,0.2)" />
      {/* Helmet */}
      <path d="M178 72 Q178 54 200 54 Q222 54 222 72" fill="rgba(255,255,255,0.3)" />
      {/* Body */}
      <rect x="174" y="112" width="52" height="80" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      {/* Logo on shirt */}
      <rect x="188" y="122" width="24" height="18" rx="4" fill="rgba(255,255,255,0.15)" />
      <text x="200" y="134" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.7)" fontFamily="sans-serif" fontWeight="700">PA</text>
      {/* Arms */}
      <rect x="148" y="112" width="22" height="60" rx="8" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <rect x="230" y="112" width="22" height="60" rx="8" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      {/* Hands holding wrench */}
      <rect x="140" y="166" width="38" height="14" rx="7" fill="rgba(255,255,255,0.2)" />
      {/* Wrench tool */}
      <path d="M110 173 L145 173" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="108" cy="173" r="8" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" />
      <path d="M104 169 L112 177" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Legs */}
      <rect x="181" y="192" width="16" height="60" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <rect x="203" y="192" width="16" height="60" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

      {/* Filter unit being serviced */}
      <rect x="262" y="140" width="80" height="120" rx="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <rect x="262" y="140" width="80" height="18" rx="8" fill="rgba(255,255,255,0.2)" />
      {/* Filter stages inside */}
      {[0,1,2,3].map(j => (
        <rect key={j} x="276" y={170 + j * 16} width="52" height="8" rx="3" fill={`rgba(255,255,255,${0.08 + j * 0.03})`} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      ))}

      {/* Service checkmarks floating */}
      {[
        { x: 44, y: 65, label: "Quraşdırma" },
        { x: 44, y: 120, label: "Filtr Dəyişimi" },
        { x: 44, y: 175, label: "Texniki Servis" },
      ].map(({ x, y, label }, i) => (
        <g key={i}>
          <circle cx={x + 10} cy={y} r="9" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <polyline
            points={`${x + 5.5} ${y} ${x + 9} ${y + 3.5} ${x + 14.5} ${y - 5}`}
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text x={x + 24} y={y + 4.5} fontSize="9.5" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif" fontWeight="500">{label}</text>
        </g>
      ))}

      {/* 24/7 badge */}
      <rect x="290" y="50" width="80" height="36" rx="18" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
      <text x="330" y="68" textAnchor="middle" fontSize="13" fill="white" fontFamily="sans-serif" fontWeight="800">24/7</text>
    </svg>
  );
}

export default function SupportSection() {
  const { t } = useLang();

  return (
    <section id="support" className="py-[80px] lg:py-[88px] bg-[#2EA51A]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-14 items-center">

          {/* ── Left: Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="space-y-7"
          >
            {/* Label */}
            <span className="inline-block text-[12px] font-semibold uppercase tracking-widest text-white/70">
              SATIŞDAN SONRA
            </span>

            {/* Headline */}
            <h2 className="text-[28px] lg:text-[38px] font-bold text-white leading-[1.2] tracking-tight">
              {t.support.headline}
            </h2>

            {/* Body */}
            <p className="text-[17px] text-white/85 leading-[1.7]">
              {t.support.subheadline}
            </p>

            {/* Service checklist — 2-column */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {t.support.items.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-white/20 border border-white/30 flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="text-[15px] text-white font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            {/* CTA — white button */}
            <div className="pt-1">
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-[#2EA51A] hover:bg-[#F0FBF0] px-7 py-[15px] rounded-[10px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                {t.support.cta}
              </a>
            </div>
          </motion.div>

          {/* ── Right: Illustration ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="w-full max-w-[400px] aspect-[4/3]">
              <ServiceIllustration />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
