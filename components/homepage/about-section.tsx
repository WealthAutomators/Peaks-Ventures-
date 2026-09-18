import Image from "next/image";
import Link from "next/link";
import { aboutSection } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">{aboutSection.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">{aboutSection.title}</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">{aboutSection.description}</p>
        </div>
        <div className="relative mx-auto mt-12 aspect-[21/9] max-w-5xl overflow-hidden bg-muted">
          <Image
            src={aboutSection.image}
            alt={aboutSection.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 80vw"
          />
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link href={aboutSection.buttonLink}>{aboutSection.buttonText}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
