import type { Metadata } from "next";
import ClientAboutPage from "@/components/ClientAboutPage";

export const metadata: Metadata = {
  title: "Haqqımızda — Piksel Aqua",
  description:
    "14 illik təcrübə ilə su təmizləmə sistemlərinin satışı, quraşdırılması və texniki servisi. Piksel Aqua haqqında daha çox məlumat əldə edin.",
};

export default function AboutPage() {
  return <ClientAboutPage />;
}
