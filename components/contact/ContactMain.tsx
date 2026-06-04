"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon, PhoneIcon, HeadsetIcon, MapPinIcon, ClockIcon } from "../Icons";

const contacts = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    sublabel: "Əsas kanal · 15 dəq cavab",
    value: "+994 70 537 02 02",
    href: "https://wa.me/994705370202",
    action: "Mesaj göndər →",
    highlight: true,
    external: true,
  },
  {
    icon: PhoneIcon,
    label: "Telefon",
    sublabel: "Birbaşa zəng",
    value: "+994 99 937 02 02",
    href: "tel:+994999370202",
    action: "Zəng et →",
    highlight: false,
    external: false,
  },
  {
    icon: HeadsetIcon,
    label: "Servis Dəstəyi",
    sublabel: "Texniki xidmət",
    value: "+994 99 937 03 03",
    href: "tel:+994999370303",
    action: "Zəng et →",
    highlight: false,
    external: false,
  },
];

const hours = [
  { day: "Bazar ertəsi – Cümə", time: "09:00 – 18:00", closed: false },
  { day: "Şənbə", time: "10:00 – 15:00", closed: false },
  { day: "Bazar", time: "Bağlı", closed: true },
];

export default function ContactMain() {
  return (
    <section className="py-[80px] lg:py-[96px] bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* ── LEFT: contact methods + info ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#2EA51A]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[#7A9080]">
                Əlaqə kanalları
              </span>
            </div>

            {/* Contact cards */}
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className={`group flex items-center gap-4 rounded-[16px] p-5 border transition-all duration-200 ${
                    c.highlight
                      ? "bg-[#EDF7EA] border-[#C2E0BB] hover:border-[#2EA51A] hover:shadow-[0_4px_20px_rgba(46,165,26,0.12)]"
                      : "bg-[#F7FAF7] border-[#DDE5DE] hover:border-[#C2E0BB] hover:bg-[#EDF7EA]"
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-[46px] h-[46px] rounded-[12px] flex items-center justify-center flex-shrink-0 border ${
                    c.highlight
                      ? "bg-white border-[#C2E0BB]"
                      : "bg-white border-[#DDE5DE] group-hover:border-[#C2E0BB]"
                  } transition-colors duration-200`}>
                    <Icon className={`w-5 h-5 ${c.highlight ? "text-[#25D366]" : "text-[#2EA51A]"}`} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] mb-0.5">
                      {c.label}
                      {c.highlight && (
                        <span className="ml-2 normal-case tracking-normal font-medium text-[#2EA51A]">· {c.sublabel.split("·")[1]?.trim()}</span>
                      )}
                    </p>
                    <p className="text-[17px] font-bold text-[#1A2820] truncate">{c.value}</p>
                  </div>

                  {/* Action */}
                  <span className="text-[13px] font-semibold text-[#7A9080] group-hover:text-[#2EA51A] transition-colors duration-200 flex-shrink-0 group-hover:translate-x-0.5 transition-transform">
                    {c.action}
                  </span>
                </a>
              );
            })}

            {/* Divider */}
            <div className="pt-3 pb-1 border-t border-[#EEF2EE]" />

            {/* Address */}
            <div className="flex items-start gap-4 px-1 py-2">
              <div className="w-[46px] h-[46px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPinIcon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] mb-1">Ofisimiz</p>
                <p className="text-[15px] font-semibold text-[#1A2820] leading-[1.5]">
                  Bakı, Nərimanov rayonu,<br />Atatürk prospekti 100
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 px-1 py-2">
              <div className="w-[46px] h-[46px] bg-[#EDF7EA] border border-[#C2E0BB] rounded-[12px] flex items-center justify-center flex-shrink-0 mt-0.5">
                <ClockIcon className="w-5 h-5 text-[#2EA51A]" />
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A9080] mb-2">İş saatları</p>
                <div className="space-y-1.5">
                  {hours.map((h, i) => (
                    <div key={i} className="flex justify-between gap-6">
                      <span className="text-[13px] text-[#3D4F42]">{h.day}</span>
                      <span className={`text-[13px] font-semibold ${h.closed ? "text-[#7A9080]" : "text-[#1A2820]"}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[12px] text-[#7A9080] leading-[1.5]">
                  WhatsApp sorğularına iş saatlarından kənar da cavab veririk.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Google Maps embed ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#2EA51A]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[#7A9080]">
                Xəritədə tap
              </span>
            </div>

            {/* Map */}
            <div className="rounded-[20px] overflow-hidden border border-[#DDE5DE] shadow-sm" style={{ minHeight: "400px" }}>
              <iframe
                title="Piksel Aqua - Bakı, Nərimanov"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d49.8826!3d40.4074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d6df8e7a10b%3A0x1b59d4ffb8d0ac75!2sNarimanov%20District%2C%20Baku%2C%20Azerbaijan!5e0!3m2!1sen!2saz!4v1"
                width="100%"
                height="400"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Address chip below map */}
            <a
              href="https://maps.google.com/?q=Narimanov+District+Baku+Azerbaijan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#F7FAF7] border border-[#DDE5DE] rounded-[12px] px-4 py-3 hover:border-[#C2E0BB] hover:bg-[#EDF7EA] transition-all duration-200 group"
            >
              <MapPinIcon className="w-4 h-4 text-[#2EA51A] flex-shrink-0" />
              <span className="text-[13px] font-medium text-[#1A2820] flex-1">
                Bakı, Nərimanov rayonu, Atatürk prospekti 100
              </span>
              <span className="text-[12px] font-semibold text-[#2EA51A] group-hover:translate-x-0.5 transition-transform duration-200">
                Google Maps →
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
