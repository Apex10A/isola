/**
 * One-off grade for the Gemini hero: lifts its near-black green backdrop to brand deep
 * green (#223a28) so it meets the header and hero colour without a seam. The face is
 * protected by a feathered ellipse, and only dark, green-leaning pixels change, so skin,
 * gold and velvet stay as generated. Coordinates are tuned for that image.
 *   node scripts/regrade-backdrop.mjs photos/source/gemini-hero.jpg photos/source/gemini-hero-graded.jpg preview.png
 */
import sharp from "sharp";
const [,, src, out, preview] = process.argv;
const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const T = [0x22, 0x3a, 0x28], B = [0x0b, 0x12, 0x0d];
// Measure on a smoothed copy so single noisy pixels don't decide the mask.
const sb = await sharp(src).removeAlpha().blur(3).raw().toBuffer({ resolveWithObject: true });
if (sb.info.channels !== 3) throw new Error('soft channels ' + sb.info.channels);
const soft = sb.data;
const mask = Buffer.alloc(W * H);
for (let p = 0; p < W * H; p++) {
  const r = soft[p*3], g = soft[p*3+1], b = soft[p*3+2];
  const lum = 0.3*r + 0.59*g + 0.11*b;
  const dark = Math.max(0, Math.min(1, (42 - lum) / 22));
  const cool = Math.max(0, Math.min(1, (g - r + 2) / 6));
  const x = p % W, y = Math.floor(p / W);
  const e = Math.hypot((x - 435 * W / 1344) / (185 * W / 1344), (y - 360 * H / 756) / (240 * H / 756));
  const keep = Math.max(0, Math.min(1, (1.15 - e) / 0.25));
  mask[p] = Math.round(255 * dark * cool * (1 - keep));
}
const mb = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(4).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
if (mb.info.channels !== 1 || mb.info.width !== W) throw new Error('mask shape ' + JSON.stringify(mb.info));
const m = mb.data;
const o = Buffer.alloc(data.length);
for (let p = 0; p < W * H; p++) for (let c = 0; c < 3; c++) {
  o[p*3+c] = Math.max(0, Math.min(255, Math.round(data[p*3+c] + (T[c] - B[c]) * m[p] / 255)));
}
await sharp(o, { raw: info }).jpeg({ quality: 95 }).toFile(out);
await sharp(o, { raw: info }).resize(900).toFile(preview);
