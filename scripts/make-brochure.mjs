// Prints the brochure page (/brochure) to public/brochure/NexaLink-ERP-Brochure.pdf
// with Microsoft Edge (or Chrome) in headless mode. Needs the site running:
//
//   npm run dev            (or: npm run build && npm run start)
//   npm run brochure       (optional: BROCHURE_URL=http://localhost:3000/brochure)
//
// Run it again whenever src/config/content.ts or src/config/site.ts change.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const url = process.env.BROCHURE_URL || "http://localhost:3000/brochure";
const out = path.join(root, "public", "brochure", "NexaLink-ERP-Brochure.pdf");

const candidates = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/microsoft-edge",
  "/usr/bin/google-chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error("Microsoft Edge or Chrome not found - set BROWSER_PATH.");

const res = await fetch(url).catch(() => null);
if (!res || !res.ok) throw new Error(`The site is not answering at ${url} - start it with "npm run dev" first.`);

mkdirSync(path.dirname(out), { recursive: true });
execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-pdf-header-footer",
    "--virtual-time-budget=15000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "ignore", timeout: 120000 }
);

const pdf = readFileSync(out);
const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;
console.log(`Brochure written: ${path.relative(root, out)} (${pages} pages, ${Math.round(statSync(out).size / 1024)} KB)`);
