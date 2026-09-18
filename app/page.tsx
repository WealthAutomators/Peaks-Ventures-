import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandIntro } from "@/components/homepage/brand-intro";
import { LifestyleGrid } from "@/components/homepage/lifestyle-grid";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialAdventure } from "@/components/homepage/editorial-adventure";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { PeaksEdit } from "@/components/homepage/peaks-edit";
import { OutdoorTrail } from "@/components/homepage/outdoor-trail";
import { TravelRoad } from "@/components/homepage/travel-road";
import { HomeCamp } from "@/components/homepage/home-camp";
import { EverydayUtility } from "@/components/homepage/everyday-utility";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SecondaryCampaign } from "@/components/homepage/secondary-campaign";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";
import { FeaturesRow } from "@/components/homepage/features-row";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandIntro />
      <LifestyleGrid />
      <FeaturedCollection />
      <EditorialAdventure />
      <NewArrivals />
      <PeaksEdit />
      <OutdoorTrail />
      <TravelRoad />
      <HomeCamp />
      <EverydayUtility />
      <BestSellers />
      <SecondaryCampaign />
      <PromotionalBanner />
      <AboutSection />
      <FeaturesRow />
      <Newsletter />
    </>
  );
}
