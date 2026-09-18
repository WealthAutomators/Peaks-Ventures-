import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Out beyond the everyday.",
    description:
      "Practical gear and considered objects for desert weekends, long roads, and the rooms you come home to.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "The Peaks Edit",
    secondaryCtaLink: "/shop?collection=peaks-edit",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free shipping over $75",
    description: "Standard delivery across the contiguous United States in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure checkout",
    description: "Encrypted payment on a demo storefront built for browsing and testing.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "30-day returns",
    description: "Unused items can be returned within 30 days of delivery.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct support",
    description: "Questions about an order? Reach us by email and we will respond promptly.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const brandIntro = {
  eyebrow: "Peaks Ventures",
  title: "Modern desert adventure.",
  description:
    "We gather trail-ready gear, travel bags, camp tools, and quiet home objects that earn their place. The through-line is simple: well-made, useful, and suited to warm light and open ground.",
};

export const lifestyleCollections = [
  {
    slug: "outdoor-trail",
    name: "Outdoor + Trail",
    description: "Packs, hydration, and tools for ridgelines and wash crossings.",
    image: "/categories/outdoor-trail.jpg",
    featured: true,
  },
  {
    slug: "travel-road",
    name: "Travel + Road",
    description: "Duffels and organizers for overnight drives and longer miles.",
    image: "/categories/travel-road.jpg",
    featured: true,
  },
  {
    slug: "camp-outdoor-living",
    name: "Camp + Outdoor Living",
    description: "Light, cookware, and leisure for evenings outside.",
    image: "/categories/camp-outdoor-living.jpg",
    featured: true,
  },
  {
    slug: "everyday-carry",
    name: "Everyday",
    description: "Compact carry for the commute and the trailhead.",
    image: "/categories/everyday-carry.jpg",
    featured: false,
  },
  {
    slug: "home",
    name: "Home",
    description: "Warm interiors with stone, linen, and quiet light.",
    image: "/categories/home.jpg",
    featured: false,
  },
  {
    slug: "kitchen-dining",
    name: "Kitchen",
    description: "Coffee, cookware, and tableware for camp and home.",
    image: "/categories/kitchen-dining.jpg",
    featured: false,
  },
];

export const homepageDealsSlugs = [
  "ridge-canvas-daypack",
  "camp-lantern",
  "weekender-duffel",
  "insulated-trail-bottle",
  "knit-throw",
  "sunglasses-classic",
] as const;

export const homepageBestsellerSlugs = [
  "ridge-canvas-daypack",
  "weekender-duffel",
  "camp-lantern",
  "yoga-mat",
  "leather-wallet",
  "ceramic-camp-mug",
  "bluetooth-speaker",
  "canyon-hiking-boots",
] as const;

export const homepageFeaturedSlugs = [
  "ridge-canvas-daypack",
  "weekender-duffel",
  "camp-lantern",
  "field-cookware-set",
  "leather-holdall",
  "insulated-trail-bottle",
  "knit-throw",
  "canvas-overshirt",
  "compact-power-bank",
  "pour-over-coffee-set",
] as const;

export const homepageNewArrivalSlugs = [
  "packable-hammock",
  "field-watch",
  "stoneware-vase",
  "overland-travel-pack",
  "linen-bedding-set",
  "portable-radio",
] as const;

export const homepagePeaksEditSlugs = [
  "ridge-canvas-daypack",
  "leather-holdall",
  "camp-lantern",
  "field-watch",
  "ceramic-table-lamp",
  "pour-over-coffee-set",
] as const;

export const homepageOutdoorSlugs = [
  "ridge-canvas-daypack",
  "canyon-hiking-boots",
  "insulated-trail-bottle",
  "collapsible-trekking-poles",
  "field-binoculars",
  "packable-rain-jacket",
] as const;

export const homepageTravelSlugs = [
  "weekender-duffel",
  "leather-holdall",
  "canvas-messenger",
  "travel-document-folio",
  "padded-laptop-sleeve",
  "leather-luggage-tag",
] as const;

export const homepageCampSlugs = [
  "two-person-shelter",
  "camp-lantern",
  "field-cookware-set",
  "open-air-picnic-blanket",
] as const;

export const homepageEverydaySlugs = [
  "leather-wallet",
  "key-organizer",
  "city-sling",
  "compact-daypack",
  "phone-pouch",
  "field-watch",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Gear for the way out.",
  description:
    "Trail packs, camp light, travel bags, and objects for the house you return to — selected for use, not display.",
  buttonText: "Shop new arrivals",
  buttonLink: "/new-arrivals",
  image: "/banners/promo.jpg",
};

export const aboutSection = {
  eyebrow: "Approach",
  title: "Useful things, chosen with care.",
  description:
    "Peaks Ventures favors products that hold up to heat, dust, and daily use. We look for clear construction, honest materials, and a quiet design language that fits desert light as easily as a city apartment.",
  checklist: [
    "Trail, travel, camp, and home in one assortment",
    "Practical specifications over novelty",
    "Warm materials: canvas, leather, stone, linen, steel",
    "Straightforward shipping and returns",
  ],
  buttonText: "Read our approach",
  buttonLink: "/about",
  image: "/banners/philosophy.jpg",
};

export const featuredCollection = {
  title: "Featured collection",
  description: "A first look at the pieces we reach for on weekends and workdays alike.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "outdoor-trail",
};

export const editorialAdventure = {
  eyebrow: "Built for the weekend",
  title: "Roads worth taking.",
  description:
    "Leave before the heat. Carry what you need. Keep the rest of the kit simple enough to throw in the back seat.",
  ctaText: "Shop travel + road",
  ctaLink: "/categories/travel-road",
  image: "/banners/editorial-adventure.jpg",
};

export const peaksEdit = {
  eyebrow: "The Peaks Edit",
  title: "Six pieces that travel well.",
  description:
    "A cross-category selection — pack, bag, light, timepiece, lamp, and coffee — assembled as a working kit rather than a themed display.",
  ctaText: "Shop the edit",
  ctaLink: "/shop?collection=peaks-edit",
};

export const secondaryCampaign = {
  eyebrow: "Desert light",
  title: "Made for open air.",
  description:
    "Warm stone, long shadows, and gear that does not compete with the landscape. Shop camp living for evenings that stay outside.",
  ctaText: "Shop camp + outdoor living",
  ctaLink: "/categories/camp-outdoor-living",
  image: "/banners/secondary-campaign.jpg",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Outdoor", slug: "outdoor-trail" },
  { label: "Travel", slug: "travel-road" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
];

export const newsletter = {
  title: "Notes from the wash.",
  description: "New arrivals, seasonal edits, and practical gear — sent occasionally.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
