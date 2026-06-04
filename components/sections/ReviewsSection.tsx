"use client";

import { motion } from "framer-motion";

function FilledStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#F5A623" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

const reviews = [
  {
    initials: "LH",
    name: "Leyla Hüseynova",
    role: "Ev sahibi, Bakı",
    text: "Sistemin quraşdırılması çox peşəkarcasına aparıldı. Texniki hər şeyi ətraflı izah etdi. İndiki suyun keyfiyyəti daha əvvəl heç vaxt bu qədər yaxşı olmamışdı.",
  },
  {
    initials: "MƏ",
    name: "Mübariz Əliyev",
    role: "Restoran sahibi",
    text: "Restoranımız üçün sənaye sistemi aldıq. Quraşdırma eyni gün oldu, heç bir problem olmadı. Müştərilər suyun keyfiyyətini hiss edir.",
  },
  {
    initials: "GM",
    name: "Gülnar Məmmədova",
    role: "Ofis meneceri",
    text: "Ofisimiz üçün dispenser quraşdırıldı. Servis çox operativdir. Filtr dəyişimi üçün özləri xatırladır, vaxtında gəlirlər.",
  },
  {
    initials: "RQ",
    name: "Rauf Qasımov",
    role: "Mənzil sahibi, Bayıl",
    text: "İki ildir ki, istifadə edirik. Texniki baxış zamanında aparılır, sistem mükəmməl işləyir. Tövsiyyə edirəm.",
  },
  {
    initials: "SN",
    name: "Sevinc Nəcəfova",
    role: "Ailə sahibi",
    text: "Körpəm var idi, su keyfiyyəti prioritet idi. Quraşdırmadan sonra TDS 8 ppm-ə endi. Ailə olaraq çox məmnunuq.",
  },
  {
    initials: "EB",
    name: "Elnur Babayev",
    role: "Müəssisə direktoru",
    text: "Müəssisəmiz üçün böyük həcmli sistem quraşdırdılar. Peşəkar yanaşma, sürətli icra. Qiymət-keyfiyyət nisbəti əla.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-[80px] lg:py-[88px] bg-[#1A2820]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <div className="w-10 h-[3px] bg-[#2EA51A] rounded-full mx-auto mb-4" />
          <h2 className="text-[28px] lg:text-[36px] font-bold text-white tracking-tight leading-[1.2] mb-3">
            Müştərilərimiz Nə Deyir
          </h2>
          <p className="text-[17px] text-white/55 leading-relaxed">
            Bakı və ətraf rayonlardan yüzlərlə məmnun müştəri.
          </p>
        </motion.div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex flex-col gap-4 bg-white/[0.06] border border-white/[0.1] rounded-[20px] p-7 hover:bg-white/[0.08] transition-colors duration-200"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <FilledStar key={s} className="w-4 h-4" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[14px] text-white/70 leading-[1.75] flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/[0.08]">
                <div className="w-9 h-9 rounded-full bg-[#2EA51A]/20 border border-[#2EA51A]/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[11px] font-bold text-[#A8D8CF]">{review.initials}</span>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-white leading-none mb-0.5">{review.name}</p>
                  <p className="text-[12px] text-white/45">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Aggregate rating */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex items-center justify-center gap-3 mt-10"
        >
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <FilledStar key={i} className="w-5 h-5" />
            ))}
          </div>
          <p className="text-white/55 text-[14px]">
            <span className="text-white font-semibold">4.9 / 5.0</span>&ensp;&middot;&ensp;200+ rəy əsasında
          </p>
        </motion.div>

      </div>
    </section>
  );
}
