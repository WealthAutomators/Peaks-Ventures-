"use client";

import Image from "next/image";
import Link from "next/link";
import { homepageCampSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function HomeCamp() {
  const products = getProductsBySlugs(homepageCampSlugs);

  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Home + Camp"
          title="Evenings that stay outside."
          subtitle="Shelter, light, cookware, and a blanket for the ground."
          viewMoreLink="/categories/camp-outdoor-living"
        />
        <div className="grid gap-4 md:grid-cols-4">
          {products.map((product, index) =>
            index === 0 ? (
              <Link key={product.id} href={`/product/${product.slug}`} className="group relative md:col-span-2 md:row-span-2">
                <div className="relative aspect-square overflow-hidden bg-muted md:aspect-auto md:h-full">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute bottom-0 p-6 text-white">
                    <h3 className="font-display text-2xl font-bold">{product.name}</h3>
                  </div>
                </div>
              </Link>
            ) : (
              <ProductCard key={product.id} product={product} />
            )
          )}
        </div>
      </Container>
    </section>
  );
}
