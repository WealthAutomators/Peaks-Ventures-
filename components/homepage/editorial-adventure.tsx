"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { editorialAdventure } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function EditorialAdventure() {
  return (
    <section className="relative min-h-[62vh] overflow-hidden md:min-h-[70vh]">
      <Image
        src={editorialAdventure.image}
        alt={editorialAdventure.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto flex min-h-[62vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center text-white md:min-h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/70">
            {editorialAdventure.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            {editorialAdventure.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/85 md:text-lg">
            {editorialAdventure.description}
          </p>
          <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-sand">
            <Link href={editorialAdventure.ctaLink}>{editorialAdventure.ctaText}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
