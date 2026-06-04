"use client";

import { motion } from "framer-motion";
import { MapPinIcon, TruckIcon, PhoneIcon } from "../Icons";

const regions = [
  { name: "Bakı", note: "Mərkəzi ofis + servis", highlight: true },
  { name: "Sumqayıt", note: "Bölgə texniki dəstəyi" },
  { name: "Gəncə", note: "Bölgə texniki dəstəyi" },
  { name: "Lənkəran", note: "Çatdırılma + servis" },
  { name: "Şirvan", note: "Çatdırılma + servis" },
  { name: "Mingəçevir", note: "Çatdırılma + servis" },
  { name: "Naxçıvan", note: "Çatdırılma" },
  { name: "Digər rayonlar", note: "Ümumrespublika çatdırılma" },
];

export default function AboutCoverage() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#F7FAF7]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-[52%_48%] gap-12 lg:gap-20 items-center">

          {/* ── Left: Text + region list ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mb-5" />
            <h2 className="text-[28px] lg:text-[36px] font-bold text-[#1A2820] tracking-tight leading-[1.2] mb-4">
              Xidmət coğrafiyamız
            </h2>
            <p className="text-[16px] text-[#3D4F42] leading-[1.7] mb-8">
              Bakıda mərkəzləşmiş texniki komandamız bütün Azərbaycan üzrə
              çatdırılma və servis xidməti göstərir. Siz harada olursanız
              olun, biz çatırıq.
            </p>

            {/* Region chips */}
            <div className="flex flex-wrap gap-2.5">
              {regions.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className={`flex items-center gap-2 rounded-[10px] px-4 py-2.5 border text-[13px] font-medium ${
                    r.highlight
                      ? "bg-[#2EA51A] border-[#2EA51A] text-white"
                      : "bg-white border-[#DDE5DE] text-[#1A2820] hover:border-[#C2E0BB] transition-colors duration-150"
                  }`}
                >
                  <MapPinIcon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{r.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Coverage visual / stat cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-4"
          >
            {/* Stat: same day Baku */}
            <div className="bg-white border border-[#DDE5DE] rounded-[16px] p-6 flex items-start gap-5">
              <div className="w-[50px] h-[50px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center flex-shrink-0">
                <TruckIcon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <div>
                <p className="text-[22px] font-extrabold text-[#1A2820] leading-none mb-1">
                  Eyni gün
                </p>
                <p className="text-[14px] text-[#3D4F42] leading-[1.55]">
                  Bakı daxilindəki sifarişlər eyni gün çatdırılır.
                  Quraşdırma da müraciət günündə planlaşdırılır.
                </p>
              </div>
            </div>

            {/* Stat: free shipping */}
            <div className="bg-white border border-[#DDE5DE] rounded-[16px] p-6 flex items-start gap-5">
              <div className="w-[50px] h-[50px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center flex-shrink-0">
                <MapPinIcon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <div>
                <p className="text-[22px] font-extrabold text-[#1A2820] leading-none mb-1">
                  Pulsuz çatdırılma
                </p>
                <p className="text-[14px] text-[#3D4F42] leading-[1.55]">
                  Azərbaycanın bütün bölgələrinə çatdırılma ödənişsizdir.
                  Çatdırılma müddəti 1–3 iş günüdür.
                </p>
              </div>
            </div>

            {/* Stat: remote support */}
            <div className="bg-white border border-[#DDE5DE] rounded-[16px] p-6 flex items-start gap-5">
              <div className="w-[50px] h-[50px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center flex-shrink-0">
                <PhoneIcon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <div>
                <p className="text-[22px] font-extrabold text-[#1A2820] leading-none mb-1">
                  Uzaqdan texniki dəstək
                </p>
                <p className="text-[14px] text-[#3D4F42] leading-[1.55]">
                  Yerli texnik çatmasa belə, telefon və WhatsApp üzərindən
                  quraşdırma prosesini birlikdə keçirik.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
