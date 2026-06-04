import type { Metadata } from "next";
import ClientServicesPage from "@/components/ClientServicesPage";

export const metadata: Metadata = {
  title: "Xidmətlər — Piksel Aqua",
  description:
    "Su filtrasiya sistemlərinin quraşdırılması, texniki baxış, filtr dəyişimi, su analizi, sənaye həlləri və zəmanət xidməti. Peşəkar komanda, 14 illik təcrübə.",
};

export default function ServicesPage() {
  return <ClientServicesPage />;
}
