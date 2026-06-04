"use client";

import { useState, useEffect } from "react";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="https://wa.me/994705370202"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ilə əlaqə"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 wa-pulse hover:scale-110 transition-transform duration-200"
    >
      <WhatsAppIcon className="w-7 h-7 text-white" />
    </a>
  );
}
