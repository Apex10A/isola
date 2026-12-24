/**
 * Crops and converts the photos listed in photos/manifest.json.
 *   in:  photos/source/<file>
 *   out: public/images/<out>.webp            (max 1600px wide, WebP q80)
 *        src/config/photo-data.json          (size, tiny blur preview, credit per photo)
 * Usage: npm run photos
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "photos/manifest.json"), "utf8"));
const outDir = path.join(root, "public/images");
fs.mkdirSync(outDir, { recursive: true });

const data = {};
for (const p of manifest.photos) {
  const srcFile = path.join(root, "photos/source", p.source);
  const credit = manifest.sources[p.source];
  if (!credit) throw new Error(`No sources entry for ${p.source}`);

  const img = sharp(srcFile).rotate();
  const { width: W, height: H } = await img.metadata();
  const [fx, fy, fw, fh] = p.crop ?? [0, 0, 1, 1];
  const left = Math.round(fx * W), top = Math.round(fy * H);
  const width = Math.min(Math.round(fw * W), W - left), height = Math.min(Math.round(fh * H), H - top);

  const cropped = sharp(srcFile).rotate().extract({ left, top, width, height });
  const file = `${p.out}.webp`;
  const info = await cropped.clone().resize({ width: Math.min(width, 1600), withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(outDir, file));
  const blur = await cropped.clone().resize(12).webp({ quality: 40 }).toBuffer();

  data[`/images/${file}`] = {
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    credit,
  };
  console.log(`${file.padEnd(28)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

fs.writeFileSync(path.join(root, "src/config/photo-data.json"), JSON.stringify(data, null, 2) + "\n");
console.log(`\n${manifest.photos.length} photos -> public/images, metadata -> src/config/photo-data.json`);
