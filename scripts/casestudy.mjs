/**
 * Builds the case-study PDF for the Fiverr gig gallery (Documents slot).
 *
 *   node scripts/casestudy.mjs     (expects the production server on :4321)
 *
 * Output: out-gallery/case-study.pdf — A4 landscape, one spread per concept.
 */
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer";

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = "out-gallery";

await mkdir(OUT, { recursive: true });
const browser = await puppeteer.launch();

async function grab(route, { width, height }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  // JPEG rather than PNG: these screenshots are the whole weight of the
  // PDF, and Fiverr caps gallery documents at 2 MB.
  const buf = await page.screenshot({
    encoding: "base64",
    type: "jpeg",
    quality: 82,
  });
  await page.close();
  return `data:image/jpeg;base64,${buf}`;
}

console.log("capturing…");
const shot = {
  pulse: await grab("/pulsegrid", { width: 1440, height: 1500 }),
  pulseM: await grab("/pulsegrid", { width: 390, height: 1150 }),
  ledger: await grab("/ledgerly", { width: 1440, height: 1500 }),
  ledgerM: await grab("/ledgerly", { width: 390, height: 1150 }),
  draft: await grab("/draftwise", { width: 1440, height: 1500 }),
  draftM: await grab("/draftwise", { width: 390, height: 1150 }),
};

const concepts = [
  {
    name: "Pulsegrid",
    kind: "Product analytics for software teams",
    brief:
      "A developer-facing analytics tool. The audience is sceptical of marketing language and wants to see the product before it reads a single benefit, so the page has to lead with the interface and prove competence quickly.",
    decisions: [
      [
        "Product above the fold",
        "A full dashboard mockup sits directly under the headline. It is built from SVG and CSS rather than an exported image, so it stays sharp on any display and adds nothing to page weight.",
      ],
      [
        "Code in the walkthrough",
        "The three how-it-works steps each show the actual snippet a developer would write. For this audience, three lines of real code are more persuasive than three paragraphs of copy.",
      ],
      [
        "Violet darkened for contrast",
        "The original brand violet failed WCAG AA against white button text at 4.35:1. Shifting it to #6b3ff0 lifted it to 5.84:1 without losing the colour's character.",
      ],
    ],
    img: "pulse",
    mob: "pulseM",
    swatches: ["#07070b", "#6b3ff0", "#2fd4c8"],
  },
  {
    name: "Ledgerly",
    kind: "Invoicing for freelancers and small studios",
    brief:
      "A product that handles people's money. Everything about the page has to feel calm and solid — the opposite of the high-pressure gradient aesthetic that dominates this category.",
    decisions: [
      [
        "Serif headlines, generous whitespace",
        "Instrument Serif for headings and a warm off-white ground give the page an editorial, established feel. Trust here comes from restraint rather than from badges.",
      ],
      [
        "The hero shows a paid invoice",
        "Rather than describing the outcome, the mockup shows it: an invoice marked paid, with a floating notification confirming it arrived two days early.",
      ],
      [
        "Honest pricing language",
        "The pricing section leads with what the product does not charge — no percentage of the invoice. For this audience that single line does more work than a feature list.",
      ],
    ],
    img: "ledger",
    mob: "ledgerM",
    swatches: ["#fbfaf7", "#1f6b4a", "#7d610f"],
  },
  {
    name: "Draftwise",
    kind: "AI writing assistant",
    brief:
      "A crowded category where every competitor makes the same claim. The page needs a distinct voice immediately, and it needs to answer the two objections every buyer has: will it sound generic, and is my data safe.",
    decisions: [
      [
        "Oversized display type",
        "Bricolage Grotesque at 70px in uppercase, with a rotating second line. The page is loud on purpose — in a category this crowded, being forgettable is the expensive mistake.",
      ],
      [
        "A demo that types itself",
        "The hero panel types out a real release note once when it scrolls into view, then stops. It demonstrates the output instead of describing it, and it does not loop, so it never becomes a distraction.",
      ],
      [
        "Objections answered in the FAQ",
        "Training data and hallucination are the first two questions, answered plainly. Burying them would cost more sales than asking them does.",
      ],
    ],
    img: "draft",
    mob: "draftM",
    swatches: ["#0d0b08", "#ff5a1f", "#ffd166"],
  },
];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:Inter,system-ui,sans-serif;color:#15151a;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .page{width:297mm;height:210mm;padding:18mm 20mm;page-break-after:always;position:relative;overflow:hidden;display:flex;flex-direction:column}
  .page:last-child{page-break-after:auto}
  .eyebrow{font-size:9pt;letter-spacing:.2em;text-transform:uppercase;color:#7a7a86;font-weight:600}
  h1{font-size:34pt;line-height:1.05;letter-spacing:-.03em;font-weight:800}
  h2{font-size:21pt;line-height:1.1;letter-spacing:-.02em;font-weight:700}
  h3{font-size:10.5pt;font-weight:700;margin-bottom:3px}
  p{font-size:10pt;line-height:1.6;color:#45454f}
  .muted{color:#7a7a86}
  .rule{height:1px;background:#e3e3e8;margin:7mm 0}
  .foot{position:absolute;left:20mm;right:20mm;bottom:10mm;display:flex;justify-content:space-between;font-size:8pt;color:#9a9aa4}
  .shot{border-radius:5px;overflow:hidden;border:1px solid #e3e3e8;box-shadow:0 10px 30px -14px rgba(0,0,0,.4)}
  .shot img{width:100%;height:auto;display:block}
  .sw{width:13px;height:13px;border-radius:50%;border:1px solid rgba(0,0,0,.12);display:inline-block}
  .chip{border:1px solid #dcdce2;border-radius:999px;padding:4px 11px;font-size:8.5pt;color:#45454f}
`;

const cover = `
<div class="page" style="justify-content:center;background:#0a0a0c;color:#fff">
  <p class="eyebrow" style="color:#8f73ff">Landing page development · case studies</p>
  <h1 style="margin-top:8mm;max-width:195mm">Three SaaS landing pages,<br>designed and built from scratch.</h1>
  <p style="margin-top:7mm;max-width:155mm;color:#b4b4c4;font-size:11.5pt">
    Original concepts in Next.js and Tailwind CSS. No templates, no page
    builders, no component library — every section, chart, and mockup is
    written for the page it sits on. All three score 100 for performance,
    accessibility, best practices, and SEO in Lighthouse.
  </p>
  <div style="margin-top:12mm;display:flex;gap:9mm">
    ${[
      ["100", "Lighthouse performance"],
      ["100", "Lighthouse accessibility"],
      ["0", "third-party UI libraries"],
      ["3", "responsive breakpoints tested"],
    ]
      .map(
        ([n, l]) => `<div>
          <p style="font-size:26pt;font-weight:800;color:#fff;letter-spacing:-.03em">${n}</p>
          <p style="color:#8d8d9c;font-size:9pt;margin-top:2px">${l}</p>
        </div>`,
      )
      .join("")}
  </div>
  <div class="foot" style="color:#5c5c69"><span>Portfolio · concept work</span><span>Page 1</span></div>
</div>`;

const spread = (c, i) => `
<div class="page">
  <div style="display:flex;align-items:baseline;gap:5mm">
    <h2>${c.name}</h2>
    <p class="muted" style="font-size:11pt">${c.kind}</p>
  </div>
  <p style="margin-top:4mm;max-width:175mm">${c.brief}</p>
  <div class="rule"></div>
  <div style="display:flex;gap:10mm;flex:1;min-height:0">
    <div style="width:95mm;display:flex;flex-direction:column;gap:6mm">
      ${c.decisions
        .map(
          ([t, b]) => `<div>
            <h3>${t}</h3>
            <p style="font-size:9.5pt">${b}</p>
          </div>`,
        )
        .join("")}
      <div style="margin-top:auto;display:flex;align-items:center;gap:7px">
        ${c.swatches.map((s) => `<span class="sw" style="background:${s}"></span>`).join("")}
        <span class="muted" style="font-size:8.5pt;margin-left:4px">${c.swatches.join("  ")}</span>
      </div>
    </div>
    <div style="flex:1;display:flex;gap:5mm;align-items:flex-start;min-width:0">
      <div class="shot" style="flex:1;max-height:118mm"><img src="${shot[c.img]}"></div>
      <div class="shot" style="width:33mm;max-height:118mm"><img src="${shot[c.mob]}"></div>
    </div>
  </div>
  <div class="foot"><span>${c.name} · concept</span><span>Page ${i + 2}</span></div>
</div>`;

const processPage = `
<div class="page">
  <p class="eyebrow">How I work</p>
  <h2 style="margin-top:4mm">What building one of these with me looks like.</h2>
  <div class="rule"></div>
  <div style="display:flex;gap:8mm">
    ${[
      [
        "01 · Brief",
        "You send the product, the audience, and the one action you want visitors to take. If the copy is not written, a rough outline is enough — I structure it.",
      ],
      [
        "02 · Design",
        "I design in the browser rather than in Figma, so what you review is the real page at real speed on a real phone, not a picture of one.",
      ],
      [
        "03 · Build",
        "Hand-written React components, semantic HTML, and a layout checked at 390, 768, and 1440 pixels. No page builder output, ever.",
      ],
      [
        "04 · Ship",
        "Deployed to Vercel with your domain attached, Lighthouse run and shown to you, and the source code handed over if you want it.",
      ],
    ]
      .map(
        ([t, b]) => `<div style="flex:1">
          <h3 style="font-size:11pt">${t}</h3>
          <p style="font-size:9.5pt;margin-top:3px">${b}</p>
        </div>`,
      )
      .join("")}
  </div>
  <div class="rule"></div>
  <p class="eyebrow">Stack</p>
  <div style="margin-top:4mm;display:flex;flex-wrap:wrap;gap:7px">
    ${[
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Static generation",
      "Vercel",
      "Puppeteer (visual regression)",
      "Lighthouse audits",
    ]
      .map((t) => `<span class="chip">${t}</span>`)
      .join("")}
  </div>
  <div style="margin-top:auto">
    <div class="rule"></div>
    <p style="font-size:9pt" class="muted">
      Pulsegrid, Ledgerly, and Draftwise are fictional products. The companies
      named in logo strips and testimonials throughout these pages are invented.
      These are original design concepts built to demonstrate landing page
      development — they are not case studies of real clients, and no client
      work is reproduced here.
    </p>
  </div>
  <div class="foot"><span>Process and stack</span><span>Page 5</span></div>
</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>${cover}${concepts.map(spread).join("")}${processPage}</body></html>`;

console.log("rendering pdf…");
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: `${OUT}/case-study.pdf`,
  width: "297mm",
  height: "210mm",
  printBackground: true,
});
await page.close();
await browser.close();
console.log(`  ${OUT}/case-study.pdf`);
