"use client";

import { homepageEverydaySlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function EverydayUtility() {
  const products = getProductsBySlugs(homepageEverydaySlugs);

  return (
    <section className="bg-sand/40 py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Everyday utility"
          title="What you carry daily."
          subtitle="Wallets, organizers, and compact bags for the commute and the trailhead."
          viewMoreLink="/categories/everyday-carry"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
