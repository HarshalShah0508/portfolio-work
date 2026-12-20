/**
 * Responsive audit. Loads every route at three widths and reports anything
 * that is wider than the viewport, plus a screenshot per width.
 *
 *   node scripts/audit.mjs            (expects the server on :4321)
 */
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer";

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = "out-audit";
// /work/thirtytwo-dental/before is deliberately pinned to 980px and is
// excluded on purpose — being wider than a phone viewport is the fault the
// case study measures.
const routes = [
  "/",
  "/pulsegrid",
  "/ledgerly",
  "/draftwise",
  "/concepts",
  "/work/thirtytwo-dental",
  "/work/thirtytwo-dental/case-study",
  "/work/northbridge",
  "/work/northbridge/equipment",
  "/work/northbridge/pricing",
  "/work/northbridge/about",
  "/work/northbridge/notes",
  "/work/northbridge/notes/why-we-have-no-phone-number",
  "/work/northbridge/contact",
  "/work/smartflow",
  "/work/grounded-chatbot",
  "/work/hotseat",
  "/work/cat-prep",
];
const widths = [
  { name: "mobile", width: 390, height: 844, dsf: 2 },
  { name: "tablet", width: 768, height: 1024, dsf: 2 },
  { name: "desktop", width: 1440, height: 900, dsf: 1 },
];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch();
let problems = 0;

for (const vp of widths) {
  for (const route of routes) {
    const page = await browser.newPage();
    await page.setViewport({
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.dsf,
    });
    // Reduced motion keeps reveals from being captured mid-transition.
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);

    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });

    const report = await page.evaluate(() => {
      const docWidth = document.documentElement.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.right > docWidth + 1 || r.left < -1) {
          const style = getComputedStyle(el);
          // Elements deliberately placed outside the frame are fine as long
          // as an ancestor clips them.
          let clipped = false;
          for (let p = el.parentElement; p; p = p.parentElement) {
            const ov = getComputedStyle(p).overflowX;
            if (ov === "hidden" || ov === "clip" || ov === "auto") {
              clipped = true;
              break;
            }
          }
          if (!clipped && style.position !== "fixed") {
            offenders.push(
              `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} right=${Math.round(r.right)}`,
            );
          }
        }
      }
      return {
        docWidth,
        scrollWidth: document.documentElement.scrollWidth,
        offenders: offenders.slice(0, 6),
      };
    });

    const overflow = report.scrollWidth > report.docWidth + 1;
    if (overflow || report.offenders.length) problems += 1;

    console.log(
      `${overflow || report.offenders.length ? "FAIL" : "ok  "} ${vp.name.padEnd(8)} ${route.padEnd(36)} viewport=${report.docWidth} scroll=${report.scrollWidth}`,
    );
    for (const o of report.offenders) console.log(`        ↳ ${o}`);

    // Nested routes would otherwise try to write into a directory that does
    // not exist, so flatten the path into the filename.
    const slug = route === "/" ? "index" : route.slice(1).replace(/\//g, "-");
    await page.screenshot({
      path: `${OUT}/${vp.name}-${slug}.png`,
      fullPage: vp.name !== "desktop",
    });
    await page.close();
  }
}

await browser.close();
console.log(problems ? `\n${problems} route/width combinations need work.` : "\nNo overflow found.");
process.exit(problems ? 1 : 0);
