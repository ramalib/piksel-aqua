"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import { ArrowRightIcon } from "../Icons";

const certData = [
  {
    name: "ISO 9001:2015",
    subtitle: "Keyfiyyət İdarəetmə",
    color: "#2EA51A",
    bg: "#EDF7EA",
    border: "#C2E0BB",
    ribbon: "#2EA51A",
    initials: "ISO",
  },
  {
    name: "Uyğunluq Sertifikatı",
    subtitle: "Conformity Certificate",
    color: "#237D13",
    bg: "#E4F5F2",
    border: "#A8D8CF",
    ribbon: "#237D13",
    initials: "CE",
  },
  {
    name: "Satış Sonrası Xidmət",
    subtitle: "After-Sales Service",
    color: "#1A5B0E",
    bg: "#EDF7EA",
    border: "#C2E0BB",
    ribbon: "#1A5B0E",
    initials: "SX",
  },
  {
    name: "Texniki Yoxlama",
    subtitle: "Technical Inspection",
    color: "#237D13",
    bg: "#E4F5F2",
    border: "#A8D8CF",
    ribbon: "#237D13",
    initials: "TY",
  },
];

function CertCard({
  cert,
  index,
}: {
  cert: (typeof certData)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.09 }}
      className="group relative bg-white rounded-[16px] border-[1.5px] overflow-hidden hover:shadow-[0_8px_28px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-250 cursor-pointer flex-shrink-0"
      style={{ borderColor: cert.border, width: 200, minWidth: 200 }}
    >
      {/* Top ribbon */}
      <div className="h-[5px]" style={{ backgroundColor: cert.ribbon }} />

      {/* Certificate preview area */}
      <div
        className="flex flex-col items-center justify-center gap-3 p-6 pt-8"
        style={{ background: cert.bg, minHeight: 180 }}
      >
        {/* Emblem */}
        <div
          className="w-[64px] h-[64px] rounded-[14px] flex items-center justify-center shadow-sm"
          style={{ background: "white", border: `2px solid ${cert.border}` }}
        >
          <span
            className="text-[18px] font-extrabold tracking-tight"
            style={{ color: cert.color }}
          >
            {cert.initials}
          </span>
        </div>

        {/* Verified mark */}
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full border"
          style={{
            background: "rgba(255,255,255,0.7)",
            borderColor: cert.border,
          }}
        >
          <div
            className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: cert.color }}
          >
            <svg className="w-2 h-2 text-white" viewBox="0 0 8 8" fill="none">
              <polyline
                points="1.5 4 3 5.5 6.5 2"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-[10px] font-semibold text-[#3D4F42]">
            Təsdiqlənmiş
          </span>
        </div>
      </div>

      {/* Name strip */}
      <div className="px-4 py-3 bg-white border-t" style={{ borderColor: cert.border }}>
        <p className="text-[13px] font-bold text-[#1A2820] leading-snug">
          {cert.name}
        </p>
        <p className="text-[11px] text-[#7A9080] mt-0.5">{cert.subtitle}</p>
      </div>
    </motion.div>
  );
}

export default function CertificationsSection() {
  const { t } = useLang();

  return (
    <section
      id="certifications"
      className="py-[72px] lg:py-[80px] bg-[#F7FAF7]"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mx-auto mb-4" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-3">
            {t.certifications.headline}
          </h2>
          <p className="text-[17px] text-[#7A9080] leading-relaxed">
            {t.certifications.subheadline}
          </p>
        </motion.div>

        {/* Certificate cards — desktop: flex row, mobile: scroll snap */}
        <div className="flex gap-5 overflow-x-auto pb-4 justify-center snap-x snap-mandatory lg:overflow-visible">
          {certData.map((cert, i) => (
            <div key={i} className="snap-start">
              <CertCard cert={cert} index={i} />
            </div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-[14px] text-[#7A9080] italic mt-5 mb-8"
        >
          {t.certifications.note}
        </motion.p>

        {/* CTA */}
        <div className="flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-[1.5px] border-[#DDE5DE] text-[#3D4F42] hover:border-[#2EA51A] hover:text-[#2EA51A] hover:bg-[#EDF7EA] px-8 py-[14px] rounded-[10px] font-semibold text-[15px] transition-all duration-200"
          >
            Bütün Sertifikatlara Baxın
            <ArrowRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
