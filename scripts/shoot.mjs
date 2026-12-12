/**
 * Builds the Fiverr gig gallery images.
 *
 *   node scripts/shoot.mjs        (expects the production server on :4321)
 *
 * Output lands in out-gallery/ at 1280x769, the size Fiverr recommends.
 * Everything is composed in a headless browser: raw page screenshots are
 * captured first, then laid into browser frames on a composer page which is
 * itself screenshotted.
 */
import { mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = "out-gallery";
const W = 1280;
const H = 769;

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch();

/** Screenshot one route and return it as a data URI. */
async function grab(route, { width, height, full = false, scale = 2 }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
  // Let fonts settle so nothing is captured mid-swap.
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ fullPage: full, encoding: "base64" });
  await page.close();
  return `data:image/png;base64,${buf}`;
}

console.log("capturing pages…");
const shots = {
  pulse: await grab("/pulsegrid", { width: 1440, height: 1500 }),
  ledger: await grab("/ledgerly", { width: 1440, height: 1500 }),
  draft: await grab("/draftwise", { width: 1440, height: 1500 }),
  pulseMobile: await grab("/pulsegrid", { width: 390, height: 1150 }),
  ledgerMobile: await grab("/ledgerly", { width: 390, height: 1150 }),
};

const shell = (body, extraCss = "") => `
<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter,system-ui,sans-serif;
       background:#07070b;color:#f4f4f6;position:relative}
  .glow{position:absolute;border-radius:50%;filter:blur(110px);pointer-events:none}
  .frame{border-radius:10px;overflow:hidden;background:#0e0e16;
         box-shadow:0 40px 80px -30px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.08)}
  .bar{height:22px;display:flex;align-items:center;gap:5px;padding:0 10px;background:#17171f}
  .dot{width:7px;height:7px;border-radius:50%}
  .frame img{display:block;width:100%}
  ${extraCss}
</style></head><body>${body}</body></html>`;

/**
 * A browser frame around a page screenshot. The shot keeps its full width
 * and is clipped at the bottom only — cropping horizontally would slice
 * through the headlines, which is the one thing these images need to show.
 */
const chrome = (img, h) => `
  <div class="frame">
    <div class="bar">
      <span class="dot" style="background:#ff5f57"></span>
      <span class="dot" style="background:#febc2e"></span>
      <span class="dot" style="background:#28c840"></span>
    </div>
    <div style="height:${h}px;overflow:hidden">
      <img src="${img}" style="width:100%;height:auto;display:block">
    </div>
  </div>`;

async function render(name, html) {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await page.close();
  console.log(`  ${OUT}/${name}.png`);
}

console.log("composing gallery images…");

/* 1 — thumbnail. This is the image that has to win the click in search
      results, so it leads with the claim and shows all three pages. */
await render(
  "1-thumbnail",
  shell(
    `
  <div class="glow" style="width:620px;height:420px;left:-120px;top:-180px;background:#6b3ff0;opacity:.45"></div>
  <div class="glow" style="width:520px;height:380px;right:-140px;bottom:-200px;background:#2fd4c8;opacity:.22"></div>

  <div style="position:absolute;inset:0;padding:54px 58px;display:flex;flex-direction:column">
    <p style="font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:#2fd4c8;font-weight:600">
      React · Next.js · Tailwind
    </p>
    <h1 style="margin-top:14px;font-size:58px;line-height:1.02;letter-spacing:-.035em;font-weight:800;max-width:760px">
      High-converting<br>SaaS landing pages
    </h1>
    <p style="margin-top:18px;font-size:19px;color:#a7a7bd;max-width:560px;line-height:1.5">
      Hand-coded, not dragged and dropped. 90+ Lighthouse, responsive,
      deployed live.
    </p>

    <ul style="margin-top:34px;list-style:none;display:flex;flex-direction:column;gap:14px">
      ${[
        "Built in React / Next.js — no page builders",
        "Conversion-focused layout, written to convert",
        "Delivered in 3 days, revisions included",
      ]
        .map(
          (t) => `<li style="display:flex;align-items:center;gap:12px;font-size:17px;color:#e2e2ef">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:23px;height:23px;border-radius:50%;background:rgba(47,212,200,.14);color:#2fd4c8;font-size:13px;font-weight:700">✓</span>
            ${t}
          </li>`,
        )
        .join("")}
    </ul>

    <div style="position:absolute;right:-70px;top:120px;width:720px;transform:rotate(-7deg)">
      <div style="position:absolute;left:0;top:0;width:560px">${chrome(shots.ledger, 330)}</div>
      <div style="position:absolute;left:90px;top:150px;width:560px">${chrome(shots.draft, 330)}</div>
      <div style="position:absolute;left:180px;top:300px;width:560px">${chrome(shots.pulse, 330)}</div>
    </div>

    <div style="margin-top:auto;display:flex;gap:10px">
      ${["3 full pages", "Mobile first", "Live demo included", "Source code"]
        .map(
          (t) =>
            `<span style="border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:7px 15px;font-size:13px;color:#cfcfe0">${t}</span>`,
        )
        .join("")}
    </div>
  </div>`,
  ),
);

/* 2 — Pulsegrid, desktop and mobile together. */
await render(
  "2-pulsegrid",
  shell(
    `
  <div class="glow" style="width:560px;height:400px;left:50%;top:-200px;transform:translateX(-50%);background:#6b3ff0;opacity:.35"></div>
  <div style="position:absolute;inset:0;padding:46px 54px;display:flex;flex-direction:column">
    <div style="display:flex;align-items:baseline;gap:14px">
      <h2 style="font-size:27px;font-weight:700;letter-spacing:-.02em">Pulsegrid</h2>
      <span style="font-size:15px;color:#9494ab">Product analytics · dark, technical</span>
    </div>
    <p style="margin-top:9px;font-size:15px;color:#9494ab;max-width:680px;line-height:1.5">
      SVG dashboard mockup, animated funnel, code walkthrough, pricing toggle, FAQ.
    </p>
    <div style="margin-top:26px;display:flex;gap:24px;align-items:flex-start">
      <div style="width:800px">${chrome(shots.pulse, 600)}</div>
      <div style="width:218px">${chrome(shots.pulseMobile, 600)}</div>
    </div>
  </div>`,
  ),
);

/* 3 — the other two, showing stylistic range in one tile. */
await render(
  "3-range",
  shell(
    `
  <div style="position:absolute;inset:0;padding:46px 54px;display:flex;flex-direction:column">
    <h2 style="font-size:30px;font-weight:700;letter-spacing:-.02em">Different product, different design</h2>
    <p style="margin-top:9px;font-size:15px;color:#9494ab;max-width:760px;line-height:1.5">
      Your page gets designed around your product, not recoloured from a template.
    </p>
    <div style="margin-top:28px;display:flex;gap:22px">
      <div style="flex:1">
        <div>${chrome(shots.ledger, 540)}</div>
        <p style="margin-top:12px;font-size:14px;color:#cfcfe0;font-weight:600">Ledgerly · light, editorial, calm</p>
      </div>
      <div style="flex:1">
        <div>${chrome(shots.draft, 540)}</div>
        <p style="margin-top:12px;font-size:14px;color:#cfcfe0;font-weight:600">Draftwise · bold display, high contrast</p>
      </div>
    </div>
  </div>`,
  ),
);

await browser.close();
await writeFile(
  `${OUT}/README.txt`,
  "Gig gallery images, 1280x769 (2x). Upload 1-thumbnail.png first — it is the search-result image.\n",
);
console.log("\ndone");
