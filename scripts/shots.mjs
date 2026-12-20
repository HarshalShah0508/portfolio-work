/**
 * Builds the Dribbble shot set.
 *
 *   npm run build && npx next start -p 4321
 *   node scripts/shots.mjs
 *
 * Output lands in out-shots/ at 1600x1200 — Dribbble's 4:3 ratio at 2x. Each
 * shot is a real screenshot of a real route composed onto a neutral mat, never
 * a mockup photo: the whole pitch is that these pages exist and load fast, so
 * showing a laptop photograph of one would undercut it.
 *
 * Crops are deliberate. Dribbble is a thumbnail medium, so a shot is a hero or
 * a single section, not a whole page squeezed into 4:3.
 */
import { mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = "out-shots";
const W = 1600;
const H = 1200;

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch();

/**
 * Screenshot a route, optionally clipped to one element, and return a data URI.
 */
async function grab(route, { width, height, selector, mat = "#0f1115" }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);

  const target = selector ? await page.$(selector) : page;
  if (selector && !target) {
    throw new Error(`selector not found on ${route}: ${selector}`);
  }

  const buf = await target.screenshot({ encoding: "base64" });
  await page.close();
  return { uri: `data:image/png;base64,${buf}`, mat };
}

/** Compose one or more captures onto a mat and shoot the result at 1600x1200. */
async function compose(name, html, mat) {
  const page = await browser.newPage();
  await page.setViewport({ width: W / 2, height: H / 2, deviceScaleFactor: 2 });
  await page.setContent(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: ${W / 2}px; height: ${H / 2}px;
        background: ${mat};
        font-family: system-ui, -apple-system, "Helvetica Neue", sans-serif;
        display: flex; align-items: center; justify-content: center;
        overflow: hidden;
      }
      .frame {
        border-radius: 10px; overflow: hidden;
        box-shadow: 0 24px 60px rgba(0,0,0,.45);
      }
      img { display: block; }
      .caption {
        position: absolute; left: 34px; bottom: 26px;
        color: rgba(255,255,255,.62); font-size: 13px; letter-spacing: .01em;
      }
      .tag {
        position: absolute; right: 34px; bottom: 26px;
        color: rgba(255,255,255,.42); font-size: 12px; font-variant-numeric: tabular-nums;
      }
    </style>
    ${html}
  `);
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: "png" });
  await writeFile(`${OUT}/${name}.png`, buf);
  await page.close();
  console.log(`${OUT}/${name}.png`);
}

/* ------------------------------------------------------------------ shots */

console.log("capturing…");

// 1. Clinic redesign, before and after side by side. The strongest single
//    image in the set, because everyone recognises the left-hand side.
// Tall captures on both sides: the "before" page is only recognisable as a
// bad site once the Times New Roman body copy and the grey-on-white
// paragraphs are visible, not from the hero photo alone.
const clinicBefore = await grab("/work/thirtytwo-dental/before", {
  width: 980,
  height: 1180,
});
const clinicAfter = await grab("/work/thirtytwo-dental", {
  width: 1280,
  height: 1540,
});

await compose(
  "1-clinic-before-after",
  `<div style="display:flex; gap:20px; align-items:flex-start; padding:0 40px 40px;">
     <div>
       <p style="color:rgba(255,255,255,.4); font-size:11px; letter-spacing:.14em; text-transform:uppercase; margin-bottom:10px">Before</p>
       <div class="frame"><img src="${clinicBefore.uri}" style="height:430px; width:auto"></div>
     </div>
     <div style="color:rgba(255,255,255,.45); font-size:24px; align-self:center; padding-top:20px">→</div>
     <div>
       <p style="color:rgba(255,255,255,.4); font-size:11px; letter-spacing:.14em; text-transform:uppercase; margin-bottom:10px">After</p>
       <div class="frame"><img src="${clinicAfter.uri}" style="height:430px; width:auto"></div>
     </div>
   </div>
   <div class="caption">Dental clinic homepage, rebuilt</div>
   <div class="tag">6.3 MB → 335 KB · LCP 32.6s → 3.0s</div>`,
  "#0f1115",
);

// 2. The redesign on its own, full bleed hero.
await compose(
  "2-clinic-redesign",
  `<div class="frame" style="width:660px; margin-bottom:34px"><img src="${clinicAfter.uri}" style="width:100%"></div>
   <div class="caption">Thirty-Two Dental — concept redesign</div>
   <div class="tag">100 Lighthouse · prices published</div>`,
  "#10231c",
);

// 3. Northbridge business site.
const northbridge = await grab("/work/northbridge", {
  width: 1280,
  height: 915,
});
await compose(
  "3-northbridge-site",
  `<div class="frame" style="width:660px; margin-bottom:34px"><img src="${northbridge.uri}" style="width:100%"></div>
   <div class="caption">Northbridge Tools — six-page business site</div>
   <div class="tag">98 mobile performance · blog + JSON-LD</div>`,
  "#101922",
);

// 4. The chatbot widget, cropped to the panel so the citations are readable.
const widgetPage = await browser.newPage();
await widgetPage.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
await widgetPage.goto(`${BASE}/work/grounded-chatbot`, { waitUntil: "networkidle0" });
await widgetPage.click("button[aria-controls]");
await widgetPage.waitForSelector('[role="dialog"]');
const chips = await widgetPage.$$('[role="dialog"] button');
const chipText = await widgetPage.$$eval('[role="dialog"] button', (els) =>
  els.map((el) => el.textContent.trim()),
);
const warrantyChip = chipText.findIndex((t) => t.includes("warranty"));
if (warrantyChip >= 0) await chips[warrantyChip].click();
await new Promise((r) => setTimeout(r, 2400));

const pageChips = await widgetPage.$$('[role="dialog"] button');
const pageChipText = await widgetPage.$$eval('[role="dialog"] button', (els) =>
  els.map((el) => el.textContent.trim()),
);
const cite = pageChipText.findIndex((t) => t.startsWith("page "));
if (cite >= 0) await pageChips[cite].click();
await new Promise((r) => setTimeout(r, 300));

// Then a question the handbook cannot answer. The refusal is the thing worth
// showing, so the shot has to contain one.
await widgetPage.type('[role="dialog"] input', "Who won the World Cup in 2022?");
await widgetPage.keyboard.press("Enter");
await new Promise((r) => setTimeout(r, 2400));

// The log auto-scrolls to the newest turn, which pushes the question that
// produced it out of frame. Pull the last user bubble back to the top so the
// shot shows the exchange rather than half an answer.
await widgetPage.evaluate(() => {
  const log = document.querySelector('[role="dialog"] .overflow-y-auto');
  const asked = log?.querySelectorAll(".self-end");
  const last = asked?.[asked.length - 1];
  if (log && last) {
    log.scrollTop = last.offsetTop - log.offsetTop - 12;
  }
});
await new Promise((r) => setTimeout(r, 300));
const widgetShot = await widgetPage.$eval('[role="dialog"]', (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height };
});
const widgetBuf = await widgetPage.screenshot({
  encoding: "base64",
  clip: widgetShot,
});
await widgetPage.close();

await compose(
  "4-grounded-chatbot",
  `<div class="frame" style="width:340px; margin-bottom:34px"><img src="data:image/png;base64,${widgetBuf}" style="width:100%"></div>
   <div class="caption">A chatbot that refuses</div>
   <div class="tag">6 answered with sources · 1 declined · 0 invented</div>`,
  "#0d1a16",
);

// 5. The automation diagram.
const flow = await grab("/work/smartflow", {
  width: 1280,
  height: 1200,
  selector: "div:has(> svg[role='img'])",
});
await compose(
  "5-enquiry-automation",
  `<div class="frame" style="width:760px; margin-bottom:30px"><img src="${flow.uri}" style="width:100%"></div>
   <div class="caption">Enquiry automation — with the failure path drawn in</div>
   <div class="tag">45/45 after retries · 8/8 unique IDs</div>`,
  "#1b2330",
);

// 6. The services page itself.
const hire = await grab("/", { width: 1280, height: 915 });
await compose(
  "6-services-page",
  `<div class="frame" style="width:660px; margin-bottom:34px"><img src="${hire.uri}" style="width:100%"></div>
   <div class="caption">Services page — prices on the page, not behind a call</div>
   <div class="tag">100/100/100/100 Lighthouse</div>`,
  "#232a3a",
);

await browser.close();
console.log(`\n6 shots written to ${OUT}/ at ${W}x${H}.`);
