"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/language-context";
import {
  InstagramIcon,
  ArrowRightIcon,
  HomeIcon,
  FactoryIcon,
  DropletIcon,
  FilterIcon,
  WrenchIcon,
  HeadsetIcon,
} from "../Icons";

const tileConfig = [
  {
    label: "Mətbəx Filtrasiyası",
    typeLabel: "Məişət",
    Icon: HomeIcon,
    bgClass: "bg-brand-50",
    iconBgClass: "bg-brand-100",
    iconColorClass: "text-brand-600",
    borderClass: "border-brand-100",
    tall: false,
  },
  {
    label: "Sənaye Sistemi",
    typeLabel: "Sənaye",
    Icon: FactoryIcon,
    bgClass: "bg-slate-50",
    iconBgClass: "bg-slate-200",
    iconColorClass: "text-slate-600",
    borderClass: "border-slate-200",
    tall: true,
  },
  {
    label: "Su Yumşaldıcı",
    typeLabel: "Yumşaldıcı",
    Icon: DropletIcon,
    bgClass: "bg-teal-50",
    iconBgClass: "bg-teal-100",
    iconColorClass: "text-teal-600",
    borderClass: "border-teal-100",
    tall: false,
  },
  {
    label: "Ofis Sistemi",
    typeLabel: "Kommersiya",
    Icon: FilterIcon,
    bgClass: "bg-cyan-50",
    iconBgClass: "bg-cyan-100",
    iconColorClass: "text-cyan-600",
    borderClass: "border-cyan-100",
    tall: false,
  },
  {
    label: "Quraşdırma",
    typeLabel: "Texniki",
    Icon: WrenchIcon,
    bgClass: "bg-amber-50",
    iconBgClass: "bg-amber-100",
    iconColorClass: "text-amber-600",
    borderClass: "border-amber-100",
    tall: false,
  },
  {
    label: "Servis Dəstəyi",
    typeLabel: "Servis",
    Icon: HeadsetIcon,
    bgClass: "bg-violet-50",
    iconBgClass: "bg-violet-100",
    iconColorClass: "text-violet-600",
    borderClass: "border-violet-100",
    tall: false,
  },
];

export default function GallerySection() {
  const { t } = useLang();

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy tracking-tight mb-3">
              {t.gallery.headline}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-lg">
              {t.gallery.subheadline}
            </p>
          </div>
          <a
            href="https://www.instagram.com/piksel.aqua"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-200 rounded-xl text-sm font-semibold text-slate-700 hover:text-brand-600 transition-all duration-200"
          >
            <InstagramIcon className="w-4 h-4" />
            @piksel.aqua
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {tileConfig.map((tile, i) => {
            const Icon = tile.Icon;
            return (
              <motion.a
                key={i}
                href="https://www.instagram.com/piksel.aqua"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`relative rounded-2xl ${tile.bgClass} border ${tile.borderClass} overflow-hidden group cursor-pointer ${
                  i === 1 ? "row-span-2" : ""
                }`}
              >
                {/* Content area */}
                <div
                  className={`flex flex-col items-center justify-center gap-4 p-6 relative z-10 ${
                    i === 1 ? "h-full min-h-[320px]" : "aspect-[4/3]"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl ${tile.iconBgClass} ${tile.iconColorClass} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Labels */}
                  <div className="text-center space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      {tile.typeLabel}
                    </p>
                    <p className="text-sm font-bold text-navy leading-snug">
                      {tile.label}
                    </p>
                  </div>
                </div>

                {/* Instagram hover overlay */}
                <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4 z-20">
                  <div className="w-10 h-10 bg-white/10 border border-white/30 rounded-full flex items-center justify-center">
                    <InstagramIcon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-white text-xs font-semibold text-center leading-snug">
                    Real layihələrə
                    <br />
                    Instagram-da baxın
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm text-slate-400 mt-6"
        >
          {t.gallery.note}
        </motion.p>
      </div>
    </section>
  );
}
