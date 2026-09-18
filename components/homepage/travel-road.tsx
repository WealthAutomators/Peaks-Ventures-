"use client";

import { homepageTravelSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function TravelRoad() {
  const products = getProductsBySlugs(homepageTravelSlugs);

  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Travel + Road"
          title="Packed for the miles."
          subtitle="Duffels, organizers, and cases for overnight drives and longer trips."
          viewMoreLink="/categories/travel-road"
          className="[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/70 [&_a]:text-primary-foreground"
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <div key={product.id} className="bg-background p-2 text-foreground">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
