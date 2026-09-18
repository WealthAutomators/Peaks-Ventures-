import { Category } from "@/types";
import { products } from "./products";

export const categories: Category[] = [
  {
    id: "1",
    slug: "outdoor-trail",
    name: "Outdoor + Trail",
    image: "/categories/outdoor-trail.jpg",
    description: "Daypacks, hydration, and trail tools for days spent on ridgelines and desert paths.",
    productCount: 0,
  },
  {
    id: "2",
    slug: "camp-outdoor-living",
    name: "Camp + Outdoor Living",
    image: "/categories/camp-outdoor-living.jpg",
    description: "Shelter, light, cookware, and leisure pieces for evenings outside.",
    productCount: 0,
  },
  {
    id: "3",
    slug: "travel-road",
    name: "Travel + Road",
    image: "/categories/travel-road.jpg",
    description: "Duffels, organizers, and packing tools built for long drives and short getaways.",
    productCount: 0,
  },
  {
    id: "4",
    slug: "apparel-accessories",
    name: "Apparel + Accessories",
    image: "/categories/apparel-accessories.jpg",
    description: "Layers, hats, and everyday pieces with a clean outdoor cut.",
    productCount: 0,
  },
  {
    id: "5",
    slug: "everyday-carry",
    name: "Everyday Carry",
    image: "/categories/everyday-carry.jpg",
    description: "Wallets, organizers, and compact tools for the commute and the trailhead.",
    productCount: 0,
  },
  {
    id: "6",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and storage with a warm, desert-modern interior language.",
    productCount: 0,
  },
  {
    id: "7",
    slug: "kitchen-dining",
    name: "Kitchen + Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Drinkware, camp kitchen, and table pieces for coffee, meals, and open-air cooking.",
    productCount: 0,
  },
  {
    id: "8",
    slug: "wellness-fitness",
    name: "Wellness + Fitness",
    image: "/categories/wellness-fitness.jpg",
    description: "Recovery, hydration, and mobility products for a steady outdoor routine.",
    productCount: 0,
  },
  {
    id: "9",
    slug: "tech-utility",
    name: "Tech + Utility",
    image: "/categories/tech-utility.jpg",
    description: "Portable power, lighting, and practical electronics for desk and road.",
    productCount: 0,
  },
  {
    id: "10",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Curated objects for people who spend weekends outside and weekdays well.",
    productCount: 0,
  },
];

for (const category of categories) {
  category.productCount = products.filter((p) => p.categorySlug === category.slug).length;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
