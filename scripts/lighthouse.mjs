/**
 * Lighthouse gate. Runs every route on both the desktop and the throttled
 * mobile profile and prints a table, so the numbers claimed on /hire can be
 * re-checked rather than remembered.
 *
 *   npm run build && npx next start -p 4321
 *   node scripts/lighthouse.mjs
 *
 * Exits non-zero if any desktop category drops below 100, which is the claim
 * the services page makes. Mobile is reported but not gated — Lighthouse's
 * mobile preset throttles to slow 4G and 4x CPU, which is harsher than the
 * phones real visitors use, and the page does not claim 100 there.
 */
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.env.BASE ?? "http://localhost:4321";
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
// The "before" page is measured for the case study, never gated — it is
// supposed to score badly.
const categories = ["performance", "accessibility", "best-practices", "seo"];

const work = await mkdtemp(join(tmpdir(), "lh-"));

function run(url, preset) {
  const out = join(work, `${encodeURIComponent(url)}-${preset}.json`);
  const args = [
    "lighthouse",
    url,
    "--quiet",
    `--chrome-flags=--headless=new --no-sandbox`,
    "--output=json",
    `--output-path=${out}`,
    `--only-categories=${categories.join(",")}`,
  ];
  if (preset === "desktop") args.push("--preset=desktop");

  return new Promise((resolve, reject) => {
    const child = spawn("npx", args, { stdio: "ignore" });
    child.on("error", reject);
    child.on("close", async (code) => {
      if (code !== 0) return reject(new Error(`lighthouse exited ${code}`));
      resolve(JSON.parse(await readFile(out, "utf8")));
    });
  });
}

const rows = [];
let failures = 0;

for (const route of routes) {
  for (const preset of ["desktop", "mobile"]) {
    const report = await run(`${BASE}${route}`, preset);

    const scores = Object.fromEntries(
      categories.map((c) => [c, Math.round(report.categories[c].score * 100)]),
    );
    const lcp = report.audits["largest-contentful-paint"].displayValue;

    if (preset === "desktop" && Object.values(scores).some((s) => s < 100)) {
      failures += 1;
    }

    rows.push({ route, preset, ...scores, lcp });
  }
}

console.table(rows);
await rm(work, { recursive: true, force: true });

if (failures) {
  console.error(
    `\n${failures} desktop run(s) below 100. /hire claims 100 on desktop — fix the page or fix the claim.`,
  );
  process.exit(1);
}

console.log("\nDesktop 100 across all four categories on every route.");
