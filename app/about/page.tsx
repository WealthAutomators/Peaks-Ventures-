import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About",
  description: company.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="An appreciation for useful things">
            <p>
              Peaks Ventures gathers trail gear, travel bags, camp tools, and home objects that hold up
              to heat, dust, and daily use. The assortment is meant for people who leave town on weekends
              and still want well-made things for the rooms they return to.
            </p>
            <p className="mt-4">
              We look for clear construction and honest materials — canvas, leather, stone, linen, steel —
              and we skip novelty for its own sake. The store is based in Vail, Arizona.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Practical first", desc: "Specifications and materials come before decoration. If it does not earn its weight, it does not belong." },
            { title: "Desert light", desc: "Warm palettes and quiet forms that sit comfortably in Southern Arizona interiors and open landscape." },
            { title: "Straightforward service", desc: "Clear shipping, 30-day returns, and email support. No invented extras." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        {testimonials.length > 0 && (
          <PageSection title="From recent orders" className="mt-16">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <div key={t.id} className="border border-border bg-card p-6">
                  <StarRating rating={t.rating} showCount={false} size="md" />
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                  <p className="mt-4 text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              ))}
            </div>
          </PageSection>
        )}

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
