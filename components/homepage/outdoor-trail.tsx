"use client";

import Image from "next/image";
import Link from "next/link";
import { homepageOutdoorSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function OutdoorTrail() {
  const products = getProductsBySlugs(homepageOutdoorSlugs);
  const [hero, ...rest] = products;

  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Outdoor + Trail"
          title="Gear for the way out."
          subtitle="Packs, hydration, and trail tools that earn their weight."
          viewMoreLink="/categories/outdoor-trail"
        />
        {hero && (
          <div className="grid gap-6 lg:grid-cols-12">
            <Link href={`/product/${hero.slug}`} className="group relative overflow-hidden bg-muted lg:col-span-7">
              <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px]">
                <Image
                  src={hero.images[0]}
                  alt={hero.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white md:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Lead piece</p>
                  <h3 className="mt-1 font-display text-3xl font-bold">{hero.name}</h3>
                </div>
              </div>
            </Link>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {rest.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
