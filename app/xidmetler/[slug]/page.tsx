import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClientServicePage from "@/components/ClientServicePage";
import { getService, siteServices } from "@/lib/site-services";

export function generateStaticParams() {
  return siteServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Xidmət tapılmadı — Piksel Aqua" };
  return {
    title: `${service.name} — Piksel Aqua`,
    description: service.shortDesc,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <ClientServicePage service={service} />;
}
