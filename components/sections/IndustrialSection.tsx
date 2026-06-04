"use client";

import { motion } from "framer-motion";
import { FactoryIcon, HomeIcon, HeadsetIcon, WrenchIcon, ArrowRightIcon } from "../Icons";

const industryTypes = [
  { icon: FactoryIcon, label: "İstehsal sahələri" },
  { icon: HomeIcon,    label: "Restoranlar və otellər" },
  { icon: HeadsetIcon, label: "Kommersiya binaları" },
  { icon: WrenchIcon,  label: "Müəssisələr" },
];

/* ─── Industrial system illustration ─── */
function IndustrialIllustration() {
  return (
    <svg viewBox="0 0 440 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Background */}
      <rect width="440" height="360" fill="#F7FAF7" />

      {/* Floor */}
      <rect x="0" y="290" width="440" height="70" fill="#E8EDE8" />
      {/* Floor line */}
      <line x1="0" y1="290" x2="440" y2="290" stroke="#D4DDD4" strokeWidth="2" />

      {/* ── Large tank 1 ── */}
      <rect x="30" y="130" width="80" height="160" rx="10" fill="white" stroke="#C2D4C2" strokeWidth="2" />
      <rect x="30" y="130" width="80" height="22" rx="8" fill="#2EA51A" />
      <text x="70" y="146" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="700">TANK 1</text>
      {/* water level */}
      <rect x="40" y="175" width="60" height="100" rx="4" fill="#EDF7EA" />
      <rect x="40" y="235" width="60" height="40" rx="4" fill="#C2E0BB" />
      {/* gauge */}
      <circle cx="70" cy="200" r="16" fill="white" stroke="#C2E0BB" strokeWidth="1.5" />
      <path d="M70 190 L70 200 L78 205" stroke="#2EA51A" strokeWidth="2" strokeLinecap="round" />
      <text x="70" y="225" textAnchor="middle" fontSize="7" fill="#7A9080" fontFamily="sans-serif">78%</text>

      {/* ── Large tank 2 ── */}
      <rect x="130" y="110" width="80" height="180" rx="10" fill="white" stroke="#C2D4C2" strokeWidth="2" />
      <rect x="130" y="110" width="80" height="22" rx="8" fill="#237D13" />
      <text x="170" y="126" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="700">TANK 2</text>
      <rect x="140" y="155" width="60" height="120" rx="4" fill="#EDF7EA" />
      <rect x="140" y="215" width="60" height="60" rx="4" fill="#A9DAA0" />
      <circle cx="170" cy="195" r="16" fill="white" stroke="#C2E0BB" strokeWidth="1.5" />
      <path d="M170 185 L170 195 L162 200" stroke="#2EA51A" strokeWidth="2" strokeLinecap="round" />
      <text x="170" y="220" textAnchor="middle" fontSize="7" fill="#7A9080" fontFamily="sans-serif">92%</text>

      {/* ── Filter column ── */}
      <rect x="230" y="80" width="60" height="210" rx="10" fill="white" stroke="#C2D4C2" strokeWidth="2" />
      <rect x="230" y="80" width="60" height="22" rx="8" fill="#1A5B0E" />
      <text x="260" y="96" textAnchor="middle" fontSize="8.5" fill="white" fontFamily="sans-serif" fontWeight="700">FILTR</text>
      {/* filter media layers */}
      {[0,1,2,3,4,5].map(j => (
        <rect key={j} x="244" y={116 + j * 22} width="32" height="14" rx="4" fill={`rgba(46,165,26,${0.12 + j * 0.05})`} stroke="#C2E0BB" strokeWidth="1" />
      ))}
      {/* bottom output */}
      <rect x="250" y="285" width="20" height="8" rx="4" fill="#2EA51A" />

      {/* ── Control panel ── */}
      <rect x="315" y="100" width="100" height="140" rx="8" fill="white" stroke="#C2D4C2" strokeWidth="2" />
      <rect x="315" y="100" width="100" height="20" rx="6" fill="#1A2820" />
      <text x="365" y="114" textAnchor="middle" fontSize="8" fill="white" fontFamily="sans-serif" fontWeight="600">PANEL</text>
      {/* LED indicators */}
      {[0,1,2].map(j => (
        <g key={j}>
          <circle cx="332" cy={134 + j * 22} r="5" fill={j === 0 ? "#2EA51A" : j === 1 ? "#39B54A" : "#7CC870"} />
          <rect x="344" y={130 + j * 22} width="60" height="8" rx="3" fill="#F7FAF7" />
        </g>
      ))}
      {/* Display screen */}
      <rect x="325" y="202" width="80" height="28" rx="5" fill="#EDF7EA" stroke="#C2E0BB" strokeWidth="1.5" />
      <text x="365" y="212" textAnchor="middle" fontSize="7" fill="#2EA51A" fontFamily="sans-serif" fontWeight="700">SİSTEM AKTİV</text>
      <text x="365" y="222" textAnchor="middle" fontSize="6" fill="#7A9080" fontFamily="sans-serif">pH: 7.2 | TDS: 48 ppm</text>

      {/* ── Connecting pipes ── */}
      <path d="M110 200 L130 200" stroke="#A9DAA0" strokeWidth="4" strokeLinecap="round" />
      <path d="M210 200 L230 200" stroke="#A9DAA0" strokeWidth="4" strokeLinecap="round" />
      <path d="M290 200 L315 200" stroke="#A9DAA0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="200" r="5" fill="#2EA51A" />
      <circle cx="210" cy="200" r="5" fill="#237D13" />
      <circle cx="290" cy="200" r="5" fill="#2EA51A" />

      {/* ── Piksel Aqua label ── */}
      <rect x="30" y="50" width="120" height="32" rx="8" fill="#2EA51A" />
      <text x="90" y="62" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="700">PIKSEL AQUA</text>
      <text x="90" y="74" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Sənaye Sistemi</text>

      {/* ── Certified badge ── */}
      <rect x="320" y="50" width="100" height="32" rx="8" fill="white" stroke="#C2E0BB" strokeWidth="1.5" />
      <text x="370" y="62" textAnchor="middle" fontSize="7" fill="#237D13" fontFamily="sans-serif" fontWeight="700">✓ Sertifikatlı</text>
      <text x="370" y="73" textAnchor="middle" fontSize="6.5" fill="#7A9080" fontFamily="sans-serif">ISO 9001:2015</text>
    </svg>
  );
}

export default function IndustrialSection() {
  return (
    <section id="industrial" className="py-[80px] lg:py-[88px] bg-white">
      <div className="max-w-[1100px] mx-auto px-5 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="rounded-[24px] overflow-hidden border border-[#DDE5DE] shadow-[0_4px_32px_rgba(0,0,0,0.06)]"
        >
          <div className="grid lg:grid-cols-[45%_55%]">

            {/* ── Left: Illustration ── */}
            <div className="hidden lg:flex items-center justify-center bg-[#F7FAF7] p-8 min-h-[380px]">
              <div className="w-full h-full max-h-[340px]">
                <IndustrialIllustration />
              </div>
            </div>

            {/* ── Right: Dark content panel ── */}
            <div className="bg-[#1A2820] p-10 lg:p-12 flex flex-col justify-center space-y-6">

              {/* Label */}
              <span className="text-[12px] font-semibold uppercase tracking-widest text-[#A8D8CF]">
                SƏNAYE HƏLLƏRİ
              </span>

              {/* Headline */}
              <h2 className="text-[26px] lg:text-[32px] font-bold text-white leading-[1.25] tracking-tight">
                Sənaye Obyektləri üçün Həllər
              </h2>

              {/* Body */}
              <p className="text-[16px] text-white/80 leading-[1.7]">
                Müxtəlif müəssisələr və istehsal sahələri üçün su təmizləmə
                və su yumşaltma sistemlərinin layihələndirilməsi,
                quraşdırılması və texniki dəstəyi.
              </p>

              {/* Industry type list */}
              <div className="space-y-3">
                {industryTypes.map(({ icon: Icon, label }, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[8px] bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#A8D8CF]" />
                    </div>
                    <span className="text-[14px] font-medium text-white/75">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#2EA51A] hover:bg-[#39B54A] text-white px-7 py-[14px] rounded-[10px] font-semibold text-[15px] transition-all duration-200 shadow-[0_4px_16px_rgba(46,165,26,0.3)]"
                >
                  Sənaye Həllərinə Baxın
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
