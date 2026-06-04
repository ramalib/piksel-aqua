import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClientProductPage from "@/components/ClientProductPage";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Məhsul tapılmadı — Piksel Aqua" };
  return {
    title: `${product.name} — Piksel Aqua`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ClientProductPage product={product} />;
}
