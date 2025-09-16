import { Suspense } from "react";
import { AppWrapper } from "@/app/AppWrapper";
import { ProductsSection } from "@/app/products/components/ProductsSection";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <AppWrapper activeSection="products">
      <Suspense fallback={null}>
        <ProductsSection />
      </Suspense>
      <Footer />
    </AppWrapper>
  );
}
