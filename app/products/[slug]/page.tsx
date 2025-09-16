import { AppWrapper } from "@/app/AppWrapper";
import { Footer } from "@/components/Footer";
import { mockProducts } from "@/lib/mockData";
import ProductDetailClient from "./ProductDetailClient";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = mockProducts.find(p => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <AppWrapper activeSection="products">
      <ProductDetailClient product={product} />
      <Footer />
    </AppWrapper>
  );
}
