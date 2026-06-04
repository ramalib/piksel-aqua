import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Piksel Aqua — Təmiz və Etibarlı Su Həlləri",
  description:
    "14 illik təcrübə ilə ev və sənaye üçün su filtrasiyası, yumşaldıcı sistemlər, quraşdırma və texniki servis xidmətləri.",
  keywords: "su filtri, su filtrasiyası, su yumşaldıcı, Bakı, Azərbaycan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className={`${jakarta.variable} antialiased scroll-smooth`}>
      <body className="bg-white text-navy min-h-screen">{children}</body>
    </html>
  );
}
