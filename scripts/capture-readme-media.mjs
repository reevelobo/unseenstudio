// Captures the README screenshots and the frame sequences the GIFs are built from.
//
//   cd three-app && node ../scripts/capture-readme-media.mjs <frames-dir> <docs/media dir>
//   python3 scripts/make-gifs.py <frames-dir> <docs/media dir>
//
// Needs the compose stack on :8080 (E2E_BASE_URL overrides). Uses the GPU through Metal on macOS like the e2e suite.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(path.resolve("package.json"));
const { chromium } = require("@playwright/test");

const [framesDir, mediaDir] = process.argv.slice(2);
if (!framesDir || !mediaDir) throw new Error("usage: capture-readme-media.mjs <frames-dir> <media-dir>");
const BASE = process.env.E2E_BASE_URL ?? "http://localhost:8080";
mkdirSync(framesDir, { recursive: true });
mkdirSync(mediaDir, { recursive: true });

// PLAYWRIGHT_CHROMIUM_PATH: use an already-installed browser when the cached build doesn't match this Playwright version.
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
  args: process.platform === "darwin"
    ? ["--use-angle=metal", "--ignore-gpu-blocklist", "--enable-gpu"]
    : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl"],
});
const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
const problems = [];
page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });

const sleep = (ms) => page.waitForTimeout(ms);

async function enter(route) {
  await page.goto(BASE + route);
  const btn = page.locator(".js-enter-no-audio-btn");
  await btn.waitFor({ state: "visible", timeout: 60_000 });
  await sleep(1500);
  await btn.click();
  await page.locator(".js-loader").waitFor({ state: "hidden", timeout: 20_000 });
}

const still = (name) => page.screenshot({ path: path.join(mediaDir, `${name}.png`) });

/** Records frames (jpeg, name carries the elapsed ms) while `action` runs. */
async function record(name, action, { tailMs = 800 } = {}) {
  const dir = path.join(framesDir, name);
  mkdirSync(dir, { recursive: true });
  const t0 = Date.now();
  let running = true, n = 0;
  const grab = (async () => {
    while (running) {
      const buf = await page.screenshot({ type: "jpeg", quality: 82 });
      writeFileSync(path.join(dir, `${String(n++).padStart(4, "0")}_${Date.now() - t0}.jpg`), buf);
    }
  })();
  await action();
  await sleep(tailMs);
  running = false;
  await grab;
  console.log(`${name}: ${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

const openProject = (slug, bg = "#000000") =>
  page.evaluate(({ slug, bg }) => window.dispatchEvent(new CustomEvent("project:open", { detail: { url: `/projects/${slug}/`, bgColor: bg } })), { slug, bg });

// --- home: stills + scrolling through the rooms ---
await enter("/");
await sleep(5000);
await still("home");
await page.mouse.move(640, 400);
await record("home-scroll", async () => {
  for (let i = 0; i < 6; i++) {
    await page.mouse.move(600 + i * 25, 400 + i * 10, { steps: 6 });
    await page.mouse.wheel(0, 450);
    await sleep(900);
  }
});

// --- menu ---
await page.goto(BASE + "/"); // fresh home so the menu opens over the first room
await page.locator(".js-enter-no-audio-btn").click({ timeout: 60_000 }).catch(() => {});
await page.locator(".js-loader").waitFor({ state: "hidden", timeout: 20_000 });
await sleep(4000);
await record("menu", async () => {
  await sleep(600);
  await page.locator(".js-menu-toggle").click();
  await sleep(2600);
  await still("menu");
  await page.locator(".js-menu-toggle").click();
  await sleep(1200);
});

// --- projects list: still, filter, scroll ---
await page.locator(".js-nav-item", { hasText: "Projects" }).first().click();
await page.waitForURL("**/projects/", { timeout: 30_000 });
await sleep(6000);
await still("projects");
await page.mouse.move(640, 450);
await record("projects-scroll", async () => {
  for (let i = 0; i < 5; i++) {
    await page.mouse.wheel(0, 380);
    await sleep(850);
  }
  await page.locator('[data-filter="motion"]').click().catch(() => {});
  await sleep(2200);
});

// --- open a project, scroll its page ---
await page.locator('[data-filter="all"]').click().catch(() => {});
await sleep(2500);
await record("project-open", async () => {
  await sleep(500);
  await openProject("organimo", "#000000");
  await page.waitForURL("**/projects/organimo/", { timeout: 30_000 });
  await sleep(6500);
  await still("project");
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 500);
    await sleep(900);
  }
});

// --- world: still + drag around ---
await page.goto(BASE + "/");
await page.locator(".js-enter-no-audio-btn").click({ timeout: 60_000 }).catch(() => {});
await page.locator(".js-loader").waitFor({ state: "hidden", timeout: 20_000 });
await sleep(3500);
await page.locator(".js-world-btn").click();
await page.waitForURL("**/world/", { timeout: 30_000 });
await sleep(7000);
await still("world");
await page.mouse.move(500, 300);
await record("world", async () => {
  for (let i = 0; i < 3; i++) {
    await page.mouse.move(400 + i * 60, 300);
    await page.mouse.down();
    await page.mouse.move(800 + i * 40, 380, { steps: 10 });
    await page.mouse.up();
    await page.mouse.wheel(300, 0);
    await sleep(1300);
  }
});

// --- contact ---
await page.locator(".js-nav-item", { hasText: "Contact" }).first().click();
await page.waitForURL("**/contact/", { timeout: 30_000 });
await sleep(6000);
await still("contact");

await browser.close();
console.log(problems.length ? `HTTP problems:\n${problems.join("\n")}` : "no HTTP errors");
