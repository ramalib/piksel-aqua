"use client";

import { motion } from "framer-motion";
import { ShieldCheckIcon } from "../Icons";

const certs = [
  { code: "ISO", label: "ISO 9001:2015", sub: "Keyfiyyət menecmenti" },
  { code: "CE",  label: "CE Marking",    sub: "Avropa uyğunluğu" },
  { code: "SX",  label: "Sanitary Cert", sub: "Sanitariya sertifikatı" },
  { code: "TY",  label: "Type Approval", sub: "Texniki təsdiq" },
];

export default function AboutCertsBadge() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#1A2820]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-white tracking-tight leading-[1.2] mb-4">
            Keyfiyyət və Sertifikatlar
          </h2>
          <div className="max-w-2xl space-y-3">
            <p className="text-[16px] text-white/65 leading-[1.7]">
              Piksel Aqua tərəfindən təqdim olunan məhsullar və xidmətlər
              müxtəlif sertifikatlar və texniki uyğunluq sənədləri ilə
              dəstəklənir.
            </p>
            <p className="text-[16px] text-white/65 leading-[1.7]">
              Şirkətimiz keyfiyyət, təhlükəsizlik və uzunmüddətli istifadə
              prinsiplərinə xüsusi önəm verir.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-3">
          {certs.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="flex items-center gap-3 bg-white/6 border border-white/10 rounded-[14px] px-5 py-4 hover:bg-white/10 hover:border-white/20 transition-colors duration-200"
            >
              <div className="w-9 h-9 rounded-[8px] bg-[#2EA51A]/20 border border-[#2EA51A]/30 flex items-center justify-center flex-shrink-0">
                <ShieldCheckIcon className="w-4 h-4 text-[#2EA51A]" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-white leading-none mb-0.5">
                  {c.label}
                </p>
                <p className="text-[12px] text-white/45">{c.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
