"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/language-context";
import { MenuIcon, CloseIcon, PhoneIcon } from "./Icons";

export default function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: t.nav.residential, href: "/mehsullar" },
    { label: t.nav.industrial, href: "/xidmetler" },
    { label: t.nav.about, href: "/haqqimizda" },
    { label: t.nav.contact, href: "/elaqe" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-white ${
          scrolled
            ? "shadow-[0_2px_16px_rgba(0,0,0,0.07)] border-b border-[#DDE5DE]"
            : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center h-[72px]">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center flex-shrink-0"
              style={{ mixBlendMode: "multiply" }}
              onClick={() => setMobileOpen(false)}
            >
              <Image
                src="/logo.png"
                alt="Piksel Aqua"
                width={220}
                height={58}
                style={{ height: "44px", width: "auto" }}
                priority
              />
            </Link>

            {/* Desktop nav — centered */}
            <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-[14px] font-medium text-[#3D4F42] hover:text-[#2EA51A] rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop right: CTA */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <a
                href="tel:+994999370202"
                className="flex items-center gap-2 px-5 py-2.5 border-[1.5px] border-[#2EA51A] text-[#2EA51A] rounded-[8px] text-[14px] font-semibold hover:bg-[#2EA51A] hover:text-white transition-all duration-200 whitespace-nowrap"
              >
                <PhoneIcon className="w-4 h-4" />
                +994 99 937 02 02
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#3D4F42] hover:bg-[#F7FAF7] transition-colors ml-auto"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <CloseIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile menu panel — slides in from right */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[300px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EDF0ED]">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Piksel Aqua"
              width={160}
              height={42}
              style={{ height: "32px", width: "auto" }}
            />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-lg text-[#7A9080] hover:bg-[#F7FAF7] transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-4 py-3 text-[#3D4F42] hover:text-[#2EA51A] hover:bg-[#EDF7EA] rounded-xl font-medium transition-colors border-b border-[#EDF0ED] last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Panel footer */}
        <div className="p-4 border-t border-[#EDF0ED]">
          <a
            href="tel:+994999370202"
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#2EA51A] text-white rounded-xl font-semibold text-[15px] hover:bg-[#237D13] transition-colors"
          >
            <PhoneIcon className="w-5 h-5" />
            +994 99 937 02 02
          </a>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-[72px]" />
    </>
  );
}
