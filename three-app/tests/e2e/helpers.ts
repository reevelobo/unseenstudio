import { expect, type Locator, type Page } from "@playwright/test";

/** Records every console warning/error and uncaught exception so a test can assert the page stayed clean. */
export function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => { if (["warning", "error"].includes(m.type())) problems.push(`${m.type()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  // The browser cancels in-flight media requests itself (<video> preloads, range seeks): that is not a failure.
  page.on("requestfailed", (r) => { if (r.failure()?.errorText !== "net::ERR_ABORTED") problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`); });
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`); });
  return problems;
}

/** Opens a route and presses the loader's "Enter" with a real click (a user gesture, as audio requires). */
export async function enterSite(page: Page, path = "/", { sound = true }: { sound?: boolean } = {}) {
  await page.goto(path);
  const button = page.locator(sound ? ".js-enter-btn" : ".js-enter-no-audio-btn");
  await expect(button).toBeVisible({ timeout: 60_000 });
  await page.waitForTimeout(1500); // the button fades in
  await button.click();
  await expect(page.locator(".js-loader")).toBeHidden({ timeout: 20_000 });
}

export const pathname = (page: Page) => new URL(page.url()).pathname;

/** Waits for a route change to settle (the wipe/glitch transitions run for a few seconds). */
export const expectPath = (page: Page, expected: string) => expect.poll(() => pathname(page), { timeout: 30_000 }).toBe(expected);

/** Navigates the SPA the way a visitor does: through the header links. */
export async function clickNav(page: Page, label: string) {
  await page.locator(".js-nav-item", { hasText: label }).first().click();
}

/** A project is opened by the project list through this event (the card click). */
export const openProject = (page: Page, slug: string, bgColor = "#000000") =>
  page.evaluate(({ slug, bgColor }) => window.dispatchEvent(new CustomEvent("project:open", { detail: { url: `/projects/${slug}/`, bgColor } })), { slug, bgColor });

/** Waits out the intro and any transition. */
export const settle = (page: Page, ms = 4000) => page.waitForTimeout(ms);

/** True when the canvas shows real content rather than one flat colour. */
export async function canvasHasContent(page: Page) {
  const png = await page.screenshot();
  const stats = await page.evaluate(async (b64: string) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = 64; c.height = 40;
    const ctx = c.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    ctx.drawImage(img, 0, 0, 64, 40);
    const d = ctx.getImageData(0, 0, 64, 40).data;
    const lum = [];
    for (let i = 0; i < d.length; i += 4) lum.push(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11);
    const mean = lum.reduce((a, b) => a + b, 0) / lum.length;
    return { mean, spread: Math.sqrt(lum.reduce((a, b) => a + (b - mean) ** 2, 0) / lum.length) };
  }, png.toString("base64"));
  return stats;
}

/** A visible element's bounding box; throws (rather than returning null) so tests can use its numbers directly. */
export async function boxOf(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error(`no bounding box for ${locator}`);
  return box;
}
