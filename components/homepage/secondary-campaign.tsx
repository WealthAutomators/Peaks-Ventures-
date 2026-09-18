"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { secondaryCampaign } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SecondaryCampaign() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[56vh] md:min-h-[64vh]">
        <Image
          src={secondaryCampaign.image}
          alt={secondaryCampaign.title}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/95 to-transparent px-4 pb-0 pt-32 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto max-w-[1400px] border border-border bg-card p-8 md:max-w-xl md:p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              {secondaryCampaign.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{secondaryCampaign.title}</h2>
            <p className="mt-4 text-muted-foreground">{secondaryCampaign.description}</p>
            <Button asChild size="lg" className="mt-6">
              <Link href={secondaryCampaign.ctaLink}>{secondaryCampaign.ctaText}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
      <div className="h-8 bg-background md:h-12" />
    </section>
  );
}
