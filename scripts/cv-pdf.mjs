/**
 * Exports the /cv and /resume pages to the PDFs in public/.
 *
 * Usage:
 *   1. Start the site with the phone number in the environment (it is kept out
 *      of the source on purpose):
 *        CV_PHONE="+63 900 000 0000" npm run dev
 *   2. In another shell:
 *        npm run cv:pdf
 *
 * Options (environment):
 *   CV_BASE_URL   where the site is running. Default http://localhost:3000
 *   CHROME_PATH   a Chrome or Edge executable, if it is not found automatically
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const base = (process.env.CV_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browser = candidates.find((path) => existsSync(path));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to a browser executable.");
  process.exit(1);
}

const jobs = [
  { route: "/cv", file: "public/Jejomar_Baldoza_CV_2026.pdf" },
  { route: "/resume", file: "public/Jejomar_Baldoza_Resume_2026.pdf" },
];

// A throwaway profile, so the export never touches a browser that is already open.
const profile = mkdtempSync(join(tmpdir(), "cv-pdf-"));
let failed = false;

for (const job of jobs) {
  const out = resolve(job.file);
  const result = spawnSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${out}`,
      `${base}${job.route}`,
    ],
    { stdio: "ignore", timeout: 60_000 },
  );

  if (result.status !== 0 || !existsSync(out)) {
    console.error(`Failed: ${job.route}. Is the site running at ${base}?`);
    failed = true;
    continue;
  }
  console.log(`${job.route} -> ${job.file} (${Math.round(statSync(out).size / 1024)} KB)`);
}

rmSync(profile, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
