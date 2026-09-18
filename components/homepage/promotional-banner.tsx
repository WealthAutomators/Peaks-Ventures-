import Link from "next/link";
import Image from "next/image";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="py-6 md:py-10">
      <Container>
        <div className="relative overflow-hidden">
          <div className="relative min-h-[280px] md:min-h-[340px]">
            <Image
              src={promotionalBanner.image}
              alt={promotionalBanner.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-primary/70" />
            <div className="relative flex min-h-[280px] flex-col justify-center px-8 py-12 text-primary-foreground md:min-h-[340px] md:px-14">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                {promotionalBanner.title}
              </h2>
              <p className="mt-4 max-w-xl text-primary-foreground/80 leading-relaxed">
                {promotionalBanner.description}
              </p>
              <Button asChild size="lg" className="mt-8 w-fit bg-card text-foreground hover:bg-sand">
                <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
