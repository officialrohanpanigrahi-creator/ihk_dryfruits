"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProductDetailHeader from "@/components/ProductDetailHeader";
import ProductDetailBody from "@/components/ProductDetailBody";
import RelatedItemsSection from "@/components/RelatedItemsSection";
import FooterSection from "@/components/FooterSection";
import { getIhkProductBySlug, IHK_PRODUCTS } from "@/lib/ihk-data";

function ProductContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("item");
  const product = getIhkProductBySlug(slug);
  const relatedItems = IHK_PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    2
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C140D]">
      <Navbar variant="solid" />
      <main id="ihk-main-content" className="-mt-[1px]">
        <ProductDetailHeader
          eyebrowLabel={`All ${product.categoryLabel}`}
          eyebrowHref={`/gallery?category=${product.category}`}
          originBadge={product.originBadge}
          title={product.title}
        />
        <ProductDetailBody key={product.slug} product={product} />
        <RelatedItemsSection
          heading="Pair With These Fresh Harvests"
          items={relatedItems}
        />
      </main>
      <FooterSection />
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <ProductContent />
    </Suspense>
  );
}
