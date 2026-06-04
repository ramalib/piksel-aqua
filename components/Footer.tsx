"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/language-context";
import { PhoneIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t.nav.residential, href: "/mehsullar" },
    { label: t.nav.industrial, href: "/xidmetler" },
    { label: t.nav.about, href: "/haqqimizda" },
    { label: t.nav.contact, href: "/elaqe" },
  ];

  const serviceLinks = [
    "Quraşdırma",
    "Filtr Dəyişimi",
    "Texniki Servis",
    "Təmir",
    "Baxım",
  ];

  return (
    <footer className="bg-[#1A2820] border-t border-white/5">

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Brand column ── */}
          <div className="space-y-4 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center hover:opacity-80 transition-opacity duration-200"
            >
              <Image
                src="/logo.png"
                alt="Piksel Aqua"
                width={180}
                height={48}
                style={{ height: "38px", width: "auto", filter: "invert(1) saturate(0) brightness(4)", mixBlendMode: "screen" }}
              />
            </Link>

            <p className="text-[#7A9080] text-[14px] leading-relaxed">
              {t.footer.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/piksel.aqua"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-[10px] bg-white/8 hover:bg-white/15 border border-white/10 hover:border-white/20 flex items-center justify-center text-[#7A9080] hover:text-white transition-all duration-200"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/994705370202"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-[10px] bg-white/8 hover:bg-[#25D366]/20 border border-white/10 hover:border-[#25D366]/30 flex items-center justify-center text-[#7A9080] hover:text-[#25D366] transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Quick links ── */}
          <div>
            <h4 className="text-white text-[12px] font-semibold uppercase tracking-wider mb-5">
              Keçidlər
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#7A9080] hover:text-white text-[14px] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div>
            <h4 className="text-white text-[12px] font-semibold uppercase tracking-wider mb-5">
              Xidmətlər
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <span className="text-[#7A9080] text-[14px]">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="text-white text-[12px] font-semibold uppercase tracking-wider mb-5">
              Əlaqə
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <PhoneIcon className="w-3.5 h-3.5 text-[#A8D8CF]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/40 font-medium mb-0.5">Əsas xətt</p>
                  <a href="tel:+994999370202" className="text-[#B0C8B0] hover:text-white text-[14px] font-medium transition-colors">
                    +994 99 937 02 02
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/40 font-medium mb-0.5">WhatsApp</p>
                  <a href="https://wa.me/994705370202" target="_blank" rel="noopener noreferrer" className="text-[#B0C8B0] hover:text-white text-[14px] font-medium transition-colors">
                    +994 70 537 02 02
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <PhoneIcon className="w-3.5 h-3.5 text-[#A8D8CF]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/40 font-medium mb-0.5">Servis xətti</p>
                  <a href="tel:+994999370303" className="text-[#B0C8B0] hover:text-white text-[14px] font-medium transition-colors">
                    +994 99 937 03 03
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/40 font-medium mb-0.5">Instagram</p>
                  <a href="https://www.instagram.com/piksel.aqua" target="_blank" rel="noopener noreferrer" className="text-[#B0C8B0] hover:text-white text-[14px] font-medium transition-colors">
                    @piksel.aqua
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#7A9080]/60 text-[12px]">
            © {year} Piksel Aqua. {t.footer.rights}
          </p>
          <p className="text-[#7A9080]/40 text-[12px]">
            Bakı, Azərbaycan
          </p>
        </div>
      </div>
    </footer>
  );
}
