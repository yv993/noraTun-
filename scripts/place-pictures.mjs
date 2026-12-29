// FOUR PICTURES MADE HERE, from things this project owns.
//
//   node scripts/place-pictures.mjs
//
// 1. assets/photos/quote-villa.jpg  the first screen's house, its sky replaced by the page's own
//    colour, so the house seems to stand on the section above it.
// 2. assets/photos/four-places.jpg  a sketch map of the four places: true positions, a simplified
//    lake shore, and rings that only stand for high ground.
// 3. public/img/architecture-*.webp  the house behind the word ARCHITECTURE, in three widths.
// 4. assets/photos/house-dusk.jpg  the house behind the list of what comes with the address.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "assets/photos");
const PAGE = [175, 200, 206]; // --lake, the ground of the section above

// ---- the house ------------------------------------------------------------
{
  const { data, info } = await sharp(path.join(DIR, "hero-sky.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  // the pool and the people in white are blue-white too: sky is only what touches the top edge
  // how much a pixel is sky: blue over red, and bright; the pale band at the horizon counts as well
  const sky = (p) => {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    const blue = Math.min(1, Math.max(0, (b - r - 6) / 30));
    const x = (p % W) / W, y = p / W / H;
    if (y < 0.28) return 1; // nothing but sky up there
    const horizon = x > 0.52 && y > 0.605 && y < 0.735 && Math.min(r, g, b) > 172 && Math.max(r, g, b) - Math.min(r, g, b) < 48;
    const pale = horizon || (r > 190 && g > 195 && b > 200 && b >= r) ? 1 : 0;
    return Math.max(blue * Math.min(1, Math.max(0, (b - 105) / 50)), pale);
  };
  const seen = new Uint8Array(W * H), stack = [];
  for (let x = 0; x < W; x++) stack.push(x);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p] || sky(p) < 0.35) continue;
    seen[p] = 1;
    const x = p % W;
    if (x) stack.push(p - 1);
    if (x < W - 1) stack.push(p + 1);
    if (p >= W) stack.push(p - W);
    if (p < W * (H - 1)) stack.push(p + W);
  }
  // sky seen through leaves is cut off from the rest: take it when real sky is close by
  const near = await sharp(Buffer.from(seen.map((v) => v * 255)), { raw: { width: W, height: H, channels: 1 } }).blur(9).toColourspace("b-w").raw().toBuffer();
  const out = Buffer.alloc(W * H * 3);
  for (let p = 0; p < W * H; p++) {
    const a = seen[p] ? Math.max(sky(p), 0.6) : near[p] > 24 ? sky(p) : 0;
    for (let c = 0; c < 3; c++) out[p * 3 + c] = Math.round(data[p * 3 + c] * (1 - a) + PAGE[c] * a);
  }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    // the foot is cut so the tall palm keeps clear sky above it where the section crops the picture
    .extract({ left: 0, top: 0, width: W, height: Math.round(H * 0.81) })
    .jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(DIR, "quote-villa.jpg"));
}

// ---- the map --------------------------------------------------------------
{
  const W = 2378, H = 1792;
  const west = 43.615, east = 46.05, north = 41.15, south = 39.75;
  const X = (lon) => ((lon - west) / (east - west)) * W;
  const Y = (lat) => ((north - lat) / (north - south)) * H;
  const P = (pts) => pts.map(([lon, lat]) => [X(lon), Y(lat)]);
  const smooth = (pts, close) => {
    const n = pts.length, at = (i) => (close ? pts[(i + n) % n] : pts[Math.min(n - 1, Math.max(0, i))]);
    let d = `M${pts[0].map((v) => v.toFixed(1))}`;
    for (let i = 0; i < (close ? n : n - 1); i++) {
      const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map((v) => v.toFixed(1))}`;
    }
    return d + (close ? "Z" : "");
  };
  const lake = smooth(P([[44.97, 40.56], [45.02, 40.61], [45.1, 40.625], [45.17, 40.59], [45.26, 40.53], [45.36, 40.46], [45.47, 40.37], [45.57, 40.27], [45.62, 40.2], [45.55, 40.165], [45.43, 40.155], [45.3, 40.175], [45.22, 40.22], [45.2, 40.3], [45.235, 40.37], [45.2, 40.42], [45.12, 40.435], [45.07, 40.48], [45.01, 40.52]]), true);
  // rings of high ground: Aragats, the Geghama and Pambak ridges, Areguni
  const hills = [[44.2, 40.52, 0.23, 9, 0.8], [44.93, 40.27, 0.2, 8, 1.3], [44.62, 40.68, 0.19, 6, 0.45], [45.35, 40.63, 0.2, 6, 0.45], [44.1, 40.98, 0.17, 5, 0.6], [45.78, 40.42, 0.16, 5, 1.2], [45.62, 39.92, 0.15, 5, 0.7], [44.15, 39.9, 0.14, 5, 0.6], [45.62, 40.93, 0.17, 5, 0.6]];
  const rings = hills.map(([lon, lat, r, n, tall], h) =>
    Array.from({ length: n }, (_, k) => {
      const s = (r * (k + 1)) / n;
      const pts = Array.from({ length: 26 }, (_, j) => {
        const t = (j / 26) * Math.PI * 2;
        const q = s * (1 + 0.16 * Math.sin(3 * t + h) + 0.08 * Math.sin(5 * t + h * 2 + k * 0.35) + 0.05 * Math.sin(9 * t + k));
        return [lon + (Math.cos(t) * q) / 0.763, lat + Math.sin(t) * q * tall];
      });
      return `<path d="${smooth(P(pts), true)}" opacity="${(0.62 - (0.4 * k) / n).toFixed(2)}"/>`;
    }).join("")).join("");
  const yerevan = [44.51, 40.18], tsagh = [44.72, 40.53], sevan = [44.95, 40.55], dilijan = [44.86, 40.74];
  const main = smooth(P([[44.396, 40.147], yerevan, [44.6, 40.25], [44.66, 40.32], [44.72, 40.4], [44.77, 40.49], [44.85, 40.54], sevan, [44.93, 40.63], [44.88, 40.69], dilijan]));
  const branch = smooth(P([[44.77, 40.49], [44.75, 40.51], tsagh]));
  const others = [[[43.55, 40.13], [43.85, 40.11], [44.2, 40.13], [44.396, 40.147]], [[44.51, 40.18], [44.55, 40.06], [44.72, 39.95], [44.95, 39.86], [45.05, 39.7]], [[44.51, 40.18], [44.38, 40.28], [44.36, 40.42], [44.42, 40.6], [44.5, 40.8]], [[44.86, 40.74], [45.02, 40.83], [45.15, 40.92], [45.12, 41.05], [45.2, 41.2]], [[44.86, 40.74], [44.68, 40.79], [44.5, 40.8], [44.15, 40.8], [43.85, 40.79], [43.55, 40.84]], [sevan, [44.99, 40.5], [45.06, 40.44], [45.12, 40.36], [45.13, 40.25], [45.25, 40.14], [45.45, 40.12], [45.65, 40.15], [45.85, 40.2], [46.1, 40.17]], [[44.5, 40.8], [44.55, 40.95], [44.68, 41.08], [44.8, 41.2]], [[45.25, 40.14], [45.32, 40], [45.35, 39.85], [45.45, 39.7]]]
    .map((r) => `<path d="${smooth(P(r))}"/>`).join("");
  const dot = ([lon, lat], r = 13) => `<circle cx="${X(lon).toFixed(1)}" cy="${Y(lat).toFixed(1)}" r="${r}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#b4ccd6"/>
    <g fill="none" stroke="#7f9daa" stroke-width="3">${rings}</g>
    <path d="${lake}" fill="#8fb1c0" stroke="#4c6b79" stroke-width="5"/>
    <g fill="none" stroke="#e4eff3" stroke-width="3" opacity=".75"><path d="${lake}" transform="translate(${X(45.27) * 0.06} ${Y(40.37) * 0.06}) scale(.94)"/><path d="${lake}" transform="translate(${X(45.27) * 0.13} ${Y(40.37) * 0.13}) scale(.87)"/></g>
    <g fill="none" stroke="#93b0bc" stroke-width="7" stroke-linecap="round">${others}</g>
    <g fill="none" stroke="#33505e" stroke-width="13" stroke-linecap="round"><path d="${main}"/><path d="${branch}"/></g>
    <g fill="none" stroke="#dcebf0" stroke-width="5" stroke-linecap="round"><path d="${main}"/><path d="${branch}"/></g>
    <g font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="44" letter-spacing="4" fill="#23303a" stroke="#b4ccd6" stroke-width="12" stroke-linejoin="round" paint-order="stroke">
      ${[["YEREVAN", yerevan, 34, 48, "start"], ["TSAGHKADZOR", tsagh, -32, 4, "end"], ["SEVAN", sevan, -22, 66, "start"], ["DILIJAN", dilijan, 34, 16, "start"]].map(([t, p, dx, dy, a]) => `<text x="${X(p[0]) + dx}" y="${Y(p[1]) + dy}" text-anchor="${a}">${t}</text>`).join("")}
    </g>
    <g fill="#23303a">${[yerevan, tsagh, sevan, dilijan].map((p) => dot(p)).join("")}</g>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(DIR, "four-places.jpg"));
  for (const [n, p] of Object.entries({ yerevan, tsagh, sevan, dilijan })) console.log(n, ((X(p[0]) / W) * 100).toFixed(1), ((Y(p[1]) / H) * 100).toFixed(1));
}

// ---- two house photographs, taken down so white words read on them ----------
const quiet = (light, colour) => (img) => img.modulate({ saturation: colour }).linear(light, 0);
const day = quiet(0.66, 0.6), dusk = quiet(0.5, 0.7);
for (const w of [760, 1200, 1920])
  await day(sharp(path.join(DIR, "yerevan-day.jpg")).resize(w, Math.round((w * 1020) / 1920), { fit: "cover", position: "bottom" }))
    .webp({ quality: 74 })
    .toFile(path.join(DIR, "../../public/img", `architecture-${w}.webp`));
await dusk(sharp(path.join(DIR, "yerevan-night.jpg"))).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(DIR, "house-dusk.jpg"));
