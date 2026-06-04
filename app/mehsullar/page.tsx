import type { Metadata } from "next";
import ClientProductsPage from "@/components/ClientProductsPage";

export const metadata: Metadata = {
  title: "Məhsullar — Piksel Aqua",
  description:
    "Su təmizləmə sistemləri, UV sterilizatorlar, ofis dispenserləri, sənaye filtrasiya həlləri və aksesuarlar. Evdən sənayeyə, hər ehtiyac üçün sertifikatlı sistem.",
};

export default function ProductsPage() {
  return <ClientProductsPage />;
}
