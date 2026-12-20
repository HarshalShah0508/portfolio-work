/**
 * Generates the oversized hero image used by the "before" page in the clinic
 * redesign case study.
 *
 *   node scripts/make-heavy-image.mjs
 *
 * The point of the case study is a measured before/after, so the "before"
 * has to carry a genuinely heavy asset rather than a pretend one. This paints
 * a 3200x2133 gradient-and-noise image and writes it as a maximum-quality
 * JPEG — the same mistake as a 4000px phone photo dropped straight into a
 * page, which is the single most common reason a small-business site takes
 * six seconds to load.
 *
 * Output is committed so the case study stays reproducible without rerunning
 * this.
 */
import { mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";

const OUT = "public/case-studies/clinic";
const WIDTH = 3200;
const HEIGHT = 2133;

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });

// Noise defeats JPEG's compression, which is exactly what an untouched
// camera photo does too.
await page.setContent(`
  <style>
    html, body { margin: 0; height: 100%; }
    body {
      background:
        radial-gradient(circle at 20% 15%, #bfe3ff 0%, transparent 45%),
        radial-gradient(circle at 80% 80%, #ffd9c7 0%, transparent 50%),
        linear-gradient(135deg, #e8f3fb 0%, #cfe0ee 50%, #f3e7dd 100%);
    }
    canvas { position: fixed; inset: 0; width: 100%; height: 100%; opacity: 0.55; }
  </style>
  <canvas id="n" width="${WIDTH}" height="${HEIGHT}"></canvas>
  <script>
    const c = document.getElementById("n");
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(${WIDTH}, ${HEIGHT});
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 120 + Math.random() * 135;
      img.data[i] = v;
      img.data[i + 1] = v * 0.97;
      img.data[i + 2] = v * 0.92;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  </script>
`);

await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));

const buf = await page.screenshot({ type: "jpeg", quality: 100 });
await writeFile(`${OUT}/clinic-hero-unoptimized.jpg`, buf);
await browser.close();

console.log(
  `wrote ${OUT}/clinic-hero-unoptimized.jpg — ${(buf.length / 1024 / 1024).toFixed(2)} MB at ${WIDTH}x${HEIGHT}`,
);
