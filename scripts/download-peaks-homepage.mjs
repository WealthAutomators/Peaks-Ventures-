/**
 * Downloads cinematic outdoor/desert lifestyle images for Peaks Ventures homepage slots.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public");

const TARGETS = [
  { file: "hero/hero-1.jpg", id: "photo-1469854523086-cc02fe5d8800", width: 1920 },
  { file: "banners/editorial-adventure.jpg", id: "photo-1500534314209-a25ddb2bd429", width: 1800 },
  { file: "banners/secondary-campaign.jpg", id: "photo-1530789253388-582c481c54b0", width: 1800 },
  { file: "banners/promo.jpg", id: "photo-1506905925346-21bda4d32df4", width: 1800 },
  { file: "banners/philosophy.jpg", id: "photo-1600585154340-be6161a56a0c", width: 1800 },
  { file: "banners/about.jpg", id: "photo-1505691938895-1758d7feb511", width: 1600 },
  { file: "banners/featured.jpg", id: "photo-1445308397340-0dd553575899", width: 1600 },
];

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "PeaksVentures/1.0 (homepage-images)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("File too small");
  return buf;
}

async function main() {
  let success = 0;
  for (const target of TARGETS) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const buf = await download(unsplashUrl(target.id, target.width));
      fs.writeFileSync(dest, buf);
      success++;
      console.log(`✓ ${target.file} ← ${target.id} (${buf.length} bytes)`);
    } catch (err) {
      console.error(`✗ ${target.file}: ${err.message}`);
    }
  }
  console.log(`\nDone: ${success}/${TARGETS.length}`);
  if (success < TARGETS.length) process.exit(1);
}

main();
