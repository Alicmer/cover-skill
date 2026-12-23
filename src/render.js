import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { buildHtml } from "./html.js";
import { resolveSize } from "./sizes.js";
import { resolveTemplate } from "./templates.js";

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.COVER_SKILL_CHROME,
    "/usr/local/bin/google-chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

export async function launchBrowser() {
  const executablePath = chromePath();
  const options = {
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
  };
  if (executablePath) options.executablePath = executablePath;
  return chromium.launch(options);
}

function mediaUrl(file, label) {
  if (!file) return "";
  const resolved = path.resolve(String(file));
  if (!fs.existsSync(resolved)) throw new Error(`${label} not found: ${file}`);
  return pathToFileURL(resolved).href;
}

function normalizeSpec(input) {
  const title = String(input.title || "").trim();
  if (!title) throw new Error("A title is required.");
  const items = Array.isArray(input.items)
    ? input.items
    : String(input.items || "")
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean);
  const imageFit = String(input.imageFit || "full").trim().toLowerCase();
  if (imageFit !== "full" && imageFit !== "framed") {
    throw new Error(`Unknown image fit "${input.imageFit}". Use full or framed.`);
  }
  return {
    title,
    subtitle: String(input.subtitle || "").trim(),
    kicker: String(input.kicker || "").trim(),
    brand: String(input.brand || "").trim(),
    meta: String(input.meta || "").trim(),
    score: String(input.score || "").trim(),
    items,
    imageUrl: mediaUrl(input.image, "Background image"),
    avatarUrl: mediaUrl(input.avatar, "Avatar"),
    imageFit,
  };
}

export async function renderOne(page, job) {
  const size = resolveSize(job.size);
  const template = resolveTemplate(job.style);
  const spec = normalizeSpec(job);
  const html = buildHtml({ spec, size, template, debugSafe: Boolean(job.debugSafe) });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cover-skill-"));
  const htmlPath = path.join(dir, "cover.html");
  fs.writeFileSync(htmlPath, html);
  try {
    await page.setViewportSize({ width: size.width, height: size.height });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
    await page.waitForFunction(() => window.__coverReady === true || window.__coverError, null, { timeout: 20000 });
    const error = await page.evaluate(() => window.__coverError || null);
    if (error) throw new Error(error);
    const report = await page.evaluate(() => window.__coverReport);
    const out = path.resolve(job.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.screenshot({
      path: out,
      type: "png",
      clip: { x: 0, y: 0, width: size.width, height: size.height },
    });
    return { out, size: size.id, style: template.id, width: size.width, height: size.height, report };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export async function renderJobs(jobs) {
  const browser = await launchBrowser();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const results = [];
  try {
    for (const job of jobs) {
      results.push(await renderOne(page, job));
    }
  } finally {
    await browser.close();
  }
  return results;
}
