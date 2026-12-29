// READY-MADE PICTURE SIZES.
//
//   node scripts/pictures.mjs   → public/pics/<name>-<width>.avif and .webp
//
// Runs before every `next build` (see package.json). The site used to ask
// Vercel to convert pictures on the fly. The free plan allows 5,000 a month;
// past that Vercel answers 402 and the picture is missing (2026-12-26). These
// are plain files, so there is no limit to run out of.
//
// lib/pictureLoader.ts turns a picture and a width into the .webp name, and a
// rewrite in next.config.mjs hands the .avif (about a third lighter) to every
// browser that says it can read it.
//
// A picture smaller than the asked width is saved at its own size, never blown
// up. AVIF is slow to make, so finished files are kept in .next/cache, which
// Vercel brings back for the next build: only new or changed pictures cost time.
import fs from "node:fs";
import { createHash } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { deviceSizes, imageSizes } from "./picture-widths.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "pics");
const CACHE = path.join(ROOT, ".next", "cache", "pics");
const SOURCES = [
  // drawings keep a little more quality: thin lines show compression first
  { dir: "assets/plans", quality: 75 },
  { dir: "assets/photos", quality: 65 },
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(CACHE, { recursive: true });

// the same quality pair Next uses: AVIF is the WebP number x 50/80. effort 1, not
// its 3: the files come out about 1 KB bigger and take less than half the time.
// Change the "e1" in the kept name below together with the effort
const FORMATS = {
  avif: (img, q) => img.avif({ quality: Math.round((q * 50) / 80), effort: 1 }),
  webp: (img, q) => img.webp({ quality: q }),
};

// GitHub's check has no kept files and never serves a page: WebP alone proves
// that every picture can be made, without minutes of AVIF work on each push
const formats = process.env.GITHUB_ACTIONS ? ["webp"] : ["avif", "webp"];

const jobs = [];
const seen = new Map();
for (const { dir, quality } of SOURCES) {
  for (const file of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const name = file.replace(/\.[^.]+$/, "");
    if (seen.has(name)) throw new Error(`Two pictures share the name "${name}": ${seen.get(name)} and ${dir}/${file}`);
    seen.set(name, `${dir}/${file}`);
    const source = fs.readFileSync(path.join(ROOT, dir, file));
    const hash = createHash("sha1").update(source).digest("hex").slice(0, 16);
    const natural = (await sharp(source).metadata()).width;
    const widths = [...imageSizes, ...deviceSizes];
    for (const format of formats) {
      // every width at or above the picture's own size is the same file
      for (const real of new Set(widths.map((w) => Math.min(w, natural)))) {
        jobs.push({
          source, real, format, quality,
          kept: path.join(CACHE, `${hash}-${real}-q${quality}-e1.${format}`),
          names: widths.filter((w) => Math.min(w, natural) === real).map((w) => `${name}-${w}.${format}`),
        });
      }
    }
  }
}

let next = 0;
let made = 0;
let files = 0;
let bytes = 0;
const worker = async () => {
  while (next < jobs.length) {
    const j = jobs[next++];
    if (!fs.existsSync(j.kept)) {
      const img = sharp(j.source).rotate().resize({ width: j.real, withoutEnlargement: true });
      const data = await FORMATS[j.format](img, j.quality).toBuffer();
      // written under another name first, so a stopped build never leaves half a file
      fs.writeFileSync(`${j.kept}.part`, data);
      fs.renameSync(`${j.kept}.part`, j.kept);
      made++;
    }
    for (const n of j.names) {
      fs.copyFileSync(j.kept, path.join(OUT, n));
      bytes += fs.statSync(j.kept).size;
      files++;
    }
  }
};
sharp.concurrency(1);
await Promise.all(Array.from({ length: Math.min(8, os.availableParallelism()) }, worker));

// forget kept files no picture uses any more
const used = new Set(jobs.map((j) => path.basename(j.kept)));
for (const f of fs.readdirSync(CACHE)) if (!used.has(f)) fs.rmSync(path.join(CACHE, f));

console.log(`pictures: ${seen.size} pictures, ${files} files (${made} newly made), ${(bytes / 1048576).toFixed(1)} MB in public/pics`);
