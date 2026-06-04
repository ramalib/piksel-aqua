import type { Metadata } from "next";
import ClientContactPage from "@/components/ClientContactPage";

export const metadata: Metadata = {
  title: "Əlaqə — Piksel Aqua",
  description:
    "Piksel Aqua ilə əlaqə saxlayın. WhatsApp, telefon ya da ofisimizə gəlin. Su filtrasiyası üzrə pulsuz konsultasiya üçün bizimlə əlaqə saxlayın.",
};

export default function ContactPage() {
  return <ClientContactPage />;
}
