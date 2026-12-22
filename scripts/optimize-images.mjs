// ============================================================
// Image optimiser  (runs automatically at the start of `npm run build`)
// ------------------------------------------------------------
// Turns the heavy PNG/JPG files in /public into small WebP copies next to
// them (e.g. public/lords.png -> public/lords.webp). The site uses the .webp
// versions. Originals stay untouched as your source files.
//
// A WebP is only regenerated when the original is newer (delete it to force a rebuild).
// To optimise a new image: add it to the list below, then use the .webp path
// in your code.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");

// file -> resize rule (only shrinks, never enlarges)
const IMAGES = [
  // Hero slider + Projects list screenshots (shown at max ~550px wide → 1200px covers retina)
  { file: "lords.png", width: 1200 },
  { file: "elitairs2.png", width: 1200 },
  { file: "concorde.png", width: 1200 },
  { file: "ckpc.png", width: 1200 },
  { file: "ashiya.png", width: 1200 },
  { file: "drootle.png", width: 1200 },
  { file: "darvyn.png", width: 1200 },
  // CTA hover column (narrow, full-height)
  { file: "tree.jpg", height: 1600 },
  // Portrait: small in buttons, up to ~195px on the About section
  { file: "me.jpeg", width: 420 },
];

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("optimize-images: 'sharp' is not installed. Run npm install, then build again.");
  process.exit(1);
}

let made = 0;
let skipped = 0;
for (const { file, width, height } of IMAGES) {
  const src = path.join(pub, file);
  const out = path.join(pub, file.replace(/\.(png|jpe?g)$/i, ".webp"));

  if (!fs.existsSync(src)) {
    if (!fs.existsSync(out)) console.warn(`optimize-images: missing ${file}`);
    continue;
  }
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) {
    skipped++;
    continue;
  }

  await sharp(src)
    .resize({ width, height, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(out);

  const before = fs.statSync(src).size / 1024;
  const after = fs.statSync(out).size / 1024;
  console.log(`optimize-images: ${file} ${Math.round(before)} KB -> ${path.basename(out)} ${Math.round(after)} KB`);
  made++;
}
console.log(`optimize-images: ${made} created, ${skipped} already up to date`);
