import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const LIB = path.join(process.env.HOME, "Documents/Ecommerce-Product-Library/images");
const DEST = path.join(ROOT, "public/products");

const MAP = {
  "ridge-canvas-daypack": "travel-bags/canvas-daypack-001.jpg",
  "overland-travel-pack": "travel-bags/travel-backpack-001.jpg",
  "insulated-trail-bottle": "outdoor/insulated-outdoor-bottle-001.jpg",
  "field-binoculars": "outdoor/binoculars-001.jpg",
  "trail-compass": "outdoor/compass-001.jpg",
  "collapsible-trekking-poles": "outdoor/trekking-poles-001.jpg",
  "compact-flashlight": "outdoor/flashlight-001.jpg",
  "canyon-hiking-boots": "outdoor/hiking-boots-001.jpg",
  "packable-rain-jacket": "apparel/rain-jacket-001.jpg",
  "two-person-shelter": "outdoor/camping-tent-001.jpg",
  "camp-lantern": "outdoor/camping-lantern-001.jpg",
  "field-cookware-set": "outdoor/camping-cookware-set-001.jpg",
  "mesa-fire-bowl": "outdoor/fire-pit-001.jpg",
  "packable-hammock": "outdoor/camping-hammock-001.jpg",
  "open-air-picnic-blanket": "outdoor/picnic-blanket-001.jpg",
  "wicker-picnic-basket": "outdoor/picnic-basket-001.jpg",
  "trail-sleeping-bag": "outdoor/sleeping-bag-001.jpg",
  "weekender-duffel": "travel-bags/weekender-duffel-bag-001.jpg",
  "leather-holdall": "travel-bags/soft-leather-holdall-001.jpg",
  "canvas-messenger": "travel-bags/messenger-bag-001.jpg",
  "everyday-crossbody": "travel-bags/crossbody-bag-001.jpg",
  "leather-luggage-tag": "travel-bags/luggage-tag-001.jpg",
  "travel-document-folio": "travel-bags/leather-document-cover-001.jpg",
  "padded-laptop-sleeve": "travel-bags/laptop-sleeve-001.jpg",
  "structured-travel-case": "travel-bags/vintage-travel-suitcase-001.jpg",
  "cotton-everyday-tee": "apparel/cotton-tshirt-001.jpg",
  "trail-hoodie": "apparel/hoodie-001.jpg",
  "canvas-overshirt": "apparel/casual-overshirt-001.jpg",
  "flannel-shirt": "apparel/flannel-shirt-001.jpg",
  "knit-beanie": "apparel/knit-beanie-001.jpg",
  "leather-belt": "accessories/leather-belt-001.jpg",
  "sunglasses-classic": "accessories/sunglasses-001.jpg",
  "everyday-sneakers": "apparel/sneakers-001.jpg",
  "merino-crew-socks": "apparel/socks-001.jpg",
  "trail-cap": "apparel/baseball-cap-001.jpg",
  "leather-wallet": "accessories/leather-wallet-001.jpg",
  "key-organizer": "accessories/key-organizer-001.jpg",
  "phone-pouch": "accessories/phone-pouch-001.jpg",
  "field-watch": "accessories/wristwatch-001.jpg",
  "compact-daypack": "travel-bags/minimalist-daypack-001.jpg",
  "utility-drawstring": "travel-bags/drawstring-bag-001.jpg",
  "city-sling": "travel-bags/crossbody-bag-002.jpg",
  "bath-towel-set": "gifts-lifestyle/bath-towel-set-001.jpg",
  "knit-throw": "home-living/knit-throw-blanket-001.jpg",
  "ceramic-table-lamp": "home-living/ceramic-table-lamp-001.jpg",
  "woven-storage-basket": "home-living/woven-storage-basket-001.jpg",
  "linen-cushion": "home-living/linen-cushion-cover-001.jpg",
  "stoneware-vase": "home-living/ceramic-vase-001.jpg",
  "floating-wall-shelf": "home-living/floating-wall-shelf-001.jpg",
  "linen-bedding-set": "home-living/linen-bedding-set-001.jpg",
  "reed-diffuser": "home-living/reed-diffuser-001.jpg",
  "coffee-grinder": "kitchen-dining/coffee-grinder-001.jpg",
  "electric-kettle": "kitchen-dining/tea-kettle-001.jpg",
  "ceramic-camp-mug": "kitchen-dining/ceramic-mug-001.jpg",
  "insulated-travel-tumbler": "kitchen-dining/insulated-travel-tumbler-001.jpg",
  "cast-iron-skillet": "kitchen-dining/cast-iron-skillet-001.jpg",
  "pour-over-coffee-set": "gifts-lifestyle/pour-over-coffee-set-001.jpg",
  "wooden-serving-board": "kitchen-dining/wooden-cutting-board-001.jpg",
  "stoneware-dinner-plates": "kitchen-dining/stoneware-dinner-plate-001.jpg",
  "yoga-mat": "fitness-wellness/yoga-mat-001.jpg",
  "foam-roller": "fitness-wellness/foam-roller-001.jpg",
  "speed-jump-rope": "fitness-wellness/jump-rope-001.jpg",
  "cork-yoga-block": "fitness-wellness/yoga-block-001.jpg",
  "aluminum-sports-bottle": "fitness-wellness/aluminium-sports-bottle-001.jpg",
  "home-dumbbells": "fitness-wellness/dumbbells-001.jpg",
  "bluetooth-speaker": "electronics/bluetooth-speaker-001.jpg",
  "standing-desk-lamp": "electronics/clip-desk-light-001.jpg",
  "compact-power-bank": "electronics/power-bank-001.jpg",
  "usb-charging-cable": "electronics/usb-charging-cable-001.jpg",
  "portable-radio": "electronics/portable-radio-001.jpg",
  "grooming-kit": "gifts-lifestyle/grooming-kit-001.jpg",
  "chess-set": "gifts-lifestyle/chess-set-001.jpg",
  "scented-candle": "gifts-lifestyle/scented-candle-001.jpg",
  "tea-gift-set": "gifts-lifestyle/tea-gift-set-001.jpg",
  "weekend-gift-box": "gifts-lifestyle/gift-box-001.jpg",
  "essential-oil-set": "gifts-lifestyle/essential-oil-set-001.jpg",
};

const CATEGORY_MAP = {
  "outdoor-trail": "outdoor/hiking-boots-001.jpg",
  "camp-outdoor-living": "outdoor/camping-tent-001.jpg",
  "travel-road": "travel-bags/weekender-duffel-bag-001.jpg",
  "apparel-accessories": "apparel/casual-overshirt-001.jpg",
  "everyday-carry": "accessories/leather-wallet-001.jpg",
  "home": "home-living/knit-throw-blanket-001.jpg",
  "kitchen-dining": "kitchen-dining/cast-iron-skillet-001.jpg",
  "wellness-fitness": "fitness-wellness/yoga-mat-001.jpg",
  "tech-utility": "electronics/bluetooth-speaker-001.jpg",
  "gifts": "gifts-lifestyle/gift-box-001.jpg",
};

fs.mkdirSync(DEST, { recursive: true });
fs.mkdirSync(path.join(ROOT, "public/categories"), { recursive: true });

let ok = 0;
let missing = 0;
for (const [slug, rel] of Object.entries(MAP)) {
  const src = path.join(LIB, rel);
  const dest = path.join(DEST, `${slug}-1.jpg`);
  if (!fs.existsSync(src)) {
    console.error("MISSING", src);
    missing++;
    continue;
  }
  fs.copyFileSync(src, dest);
  ok++;
}

for (const [slug, rel] of Object.entries(CATEGORY_MAP)) {
  const src = path.join(LIB, rel);
  const dest = path.join(ROOT, "public/categories", `${slug}.jpg`);
  if (!fs.existsSync(src)) {
    console.error("MISSING CAT", src);
    missing++;
    continue;
  }
  fs.copyFileSync(src, dest);
  ok++;
}

console.log(`Copied ${ok} files, ${missing} missing`);
if (missing) process.exit(1);
