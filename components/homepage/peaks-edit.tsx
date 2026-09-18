"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { homepagePeaksEditSlugs, peaksEdit } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PeaksEdit() {
  const products = getProductsBySlugs(homepagePeaksEditSlugs);

  return (
    <section className="border-y border-border bg-muted/40 py-16 md:py-24">
      <Container>
        <div className="mb-12 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">{peaksEdit.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{peaksEdit.title}</h2>
          <p className="mt-4 text-muted-foreground">{peaksEdit.description}</p>
        </div>

        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.li
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Link href={`/product/${product.slug}`} className="group grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-3xl font-bold text-muted-foreground/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 30vw"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold group-hover:text-accent">{product.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
                  <p className="mt-2 text-sm font-semibold">{formatPrice(product.salePrice ?? product.price)}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ol>

        <Button asChild size="lg" variant="outline" className="mt-12">
          <Link href={peaksEdit.ctaLink}>{peaksEdit.ctaText}</Link>
        </Button>
      </Container>
    </section>
  );
}
