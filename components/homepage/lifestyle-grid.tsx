"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { lifestyleCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function LifestyleGrid() {
  const featured = lifestyleCollections.filter((c) => c.featured);
  const rest = lifestyleCollections.filter((c) => !c.featured);
  const [lead, ...side] = featured;

  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Shop by lifestyle"
          title="Where the week takes you."
          subtitle="Trail, road, camp, and the rooms in between."
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {lead && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <Link href={`/categories/${lead.slug}`} className="group relative block h-full overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted md:aspect-auto md:h-full md:min-h-[520px]">
                  <Image
                    src={lead.image}
                    alt={lead.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Lifestyle</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">{lead.name}</h3>
                    <p className="mt-2 max-w-sm text-sm text-white/80">{lead.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
          <div className="grid gap-4">
            {side.map((item, index) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 + index * 0.06 }}
              >
                <Link href={`/categories/${item.slug}`} className="group relative block overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden bg-muted md:aspect-[16/10]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Lifestyle</p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-white">{item.name}</h3>
                      <p className="mt-2 max-w-sm text-sm text-white/80">{item.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {rest.map((item) => (
            <Link
              key={item.slug}
              href={`/categories/${item.slug}`}
              className="group flex items-center gap-4 border border-border bg-card p-3 transition-colors hover:bg-muted"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-muted">
                <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="80px" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
