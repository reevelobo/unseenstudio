import { expect, test } from "@playwright/test";
import { canvasHasContent, clickNav, enterSite, expectPath, openProject, pathname, settle, watchConsole } from "./helpers.js";

test.describe("loader and home", () => {
  test("shows the loader, enters, and renders the home room without console noise", async ({ page }) => {
    const problems = watchConsole(page);
    await page.goto("/");
    await expect(page.locator(".js-loader")).toBeVisible();
    await expect(page.locator(".js-enter-btn")).toBeVisible({ timeout: 60_000 });
    await expect(page.locator(".js-eyes")).toBeVisible();
    await page.waitForTimeout(1500);
    await page.locator(".js-enter-btn").click();
    await expect(page.locator(".js-loader")).toBeHidden({ timeout: 20_000 });
    await settle(page, 5000);

    await expect(page.locator("canvas")).toHaveCount(1);
    await expect(page.locator("header .header__logo")).toBeVisible();
    await expect(page.locator(".js-view-projects-btn")).toBeVisible();
    const stats = await canvasHasContent(page);
    expect(stats.spread, "home should not be a flat colour").toBeGreaterThan(12);
    expect(problems).toEqual([]);
  });

  test("the loader eyes follow the pointer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".js-enter-btn")).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(2500);
    const move = () => page.locator(".js-eyes-left").evaluate((el) => el.style.transform);
    await page.mouse.move(100, 100);
    await page.waitForTimeout(600);
    const topLeft = await move();
    await page.mouse.move(1300, 800);
    await page.waitForTimeout(900);
    expect(await move()).not.toEqual(topLeft);
  });

  test("direct loads of every route enter cleanly", async ({ page }) => {
    for (const [path, marker] of [["/contact/", ".js-contact-content"], ["/projects/", ".js-project-filters"], ["/world/", ".js-world-btn"]]) {
      const problems = watchConsole(page);
      await enterSite(page, path);
      await settle(page, 3000);
      expect(pathname(page)).toBe(path);
      await expect(page.locator(marker).first()).toBeAttached();
      expect(problems, path).toEqual([]);
    }
  });
});

test.describe("navigation", () => {
  test("Index -> Contact -> Projects -> Index through the header, with the browser history in step", async ({ page }) => {
    const problems = watchConsole(page);
    await enterSite(page);
    await settle(page, 3000);

    await clickNav(page, "Contact");
    await expectPath(page, "/contact/");
    await settle(page);
    await expect(page.locator(".js-contact-content")).toBeVisible();

    await clickNav(page, "Projects");
    await expectPath(page, "/projects/");
    await settle(page);
    await expect(page.locator(".js-project-filters")).toBeVisible();

    await page.goBack();
    await expectPath(page, "/contact/");
    await settle(page);
    await page.goForward();
    await expectPath(page, "/projects/");
    await settle(page);

    await clickNav(page, "Index");
    await expectPath(page, "/");
    expect(problems).toEqual([]);
  });

  test("the home call-to-action opens the projects list", async ({ page }) => {
    await enterSite(page);
    await settle(page, 3500);
    await page.locator(".js-view-projects-btn .js-btn").click({ force: true });
    await expectPath(page, "/projects/");
  });

  test("contact toggles between New Business and General", async ({ page }) => {
    await enterSite(page, "/contact/");
    await settle(page, 4000);
    const sections = page.locator(".js-content-toggle-section");
    await expect(sections).toHaveCount(2);
    const zIndexes = async () => sections.evaluateAll((els) => els.map((e) => e.style.zIndex));
    const before = await zIndexes();
    const other = await page.locator(".js-btn-not-selected").boundingBox();
    await page.mouse.move(other.x + other.width / 2, other.y + other.height / 2);
    await page.mouse.click(other.x + other.width / 2, other.y + other.height / 2); // the block floats in the room: click where it is
    await page.waitForTimeout(1800);
    expect(await zIndexes()).not.toEqual(before);
  });

  test("header menu toggle opens and closes the overlay", async ({ page }) => {
    const problems = watchConsole(page);
    await enterSite(page);
    await settle(page, 3000);
    await page.locator(".js-menu-toggle").click();
    await expect(page.locator(".js-menu-item").first()).toBeVisible();
    await page.waitForTimeout(2500);
    expect(await page.locator(".js-menu-item").count()).toBeGreaterThanOrEqual(4);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(2500);
    await page.locator(".js-menu-toggle").hover();
    expect(problems).toEqual([]);
  });
});

test.describe("header cursor", () => {
  test("the custom cursor locks around a hovered nav link and hides over buttons", async ({ page }) => {
    await enterSite(page);
    await settle(page, 3000);
    const link = page.locator(".js-nav-item").nth(1);
    const box = await link.boundingBox();
    await page.mouse.move(box.x - 60, box.y + box.height / 2, { steps: 6 });
    await page.mouse.move(box.x + 10, box.y + 8, { steps: 6 });
    await page.waitForTimeout(1500);
    const circle = await page.locator(".js-cursor-circle").boundingBox();
    expect(Math.abs(circle.width - box.width)).toBeLessThan(4);
    expect(Math.abs(circle.x + circle.width / 2 - (box.x + box.width / 2))).toBeLessThan(4);

    const toggle = await page.locator(".js-menu-toggle").boundingBox();
    await page.mouse.move(toggle.x + toggle.width / 2, toggle.y + toggle.height / 2, { steps: 8 });
    await page.waitForTimeout(1500);
    expect(Number(await page.locator(".js-cursor-wrap").evaluate((el) => getComputedStyle(el).opacity))).toBeLessThan(0.05);
  });

  test("hovering a nav link rolls its letters", async ({ page }) => {
    await enterSite(page);
    await settle(page, 3000);
    const link = page.locator(".js-nav-item").nth(1);
    const offsets = () => link.locator(".js-nav-item-hover-chars").first().evaluate((el) => getComputedStyle(el).transform);
    const before = await offsets();
    await link.hover();
    await page.waitForTimeout(1200);
    expect(await offsets()).not.toEqual(before);
  });
});

test.describe("projects", () => {
  test("lists the grid with counts and filters it", async ({ page }) => {
    const problems = watchConsole(page);
    await enterSite(page, "/projects/");
    await settle(page, 4000);
    await expect(page.locator(".project-filters__title")).toHaveText("Selected Projects");
    const counts = await page.locator("[data-filter]").evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " ").trim()));
    expect(counts).toEqual(["All 20", "Branding 5", "Digital 20", "Motion 5", "Experiment 6"]);
    await page.locator('[data-filter="branding"]').click();
    await expect(page.locator('[data-filter="branding"]')).toHaveClass(/is-active/);
    await expect(page.locator('[data-filter="all"]')).not.toHaveClass(/is-active/);
    await settle(page, 3000);
    await page.locator('[data-filter="all"]').click();
    await expect(page.locator('[data-filter="all"]')).toHaveClass(/is-active/);
    expect(problems).toEqual([]);
  });

  test("the list scrolls and still renders", async ({ page }) => {
    await enterSite(page, "/projects/");
    await settle(page, 4000);
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 900);
    await settle(page, 2500);
    expect((await canvasHasContent(page)).spread).toBeGreaterThan(12);
  });

  test("a project opens with its content, scrolls, and goes back to the list with the filters returning", async ({ page }) => {
    const problems = watchConsole(page);
    await enterSite(page, "/projects/");
    await settle(page, 4000);
    await openProject(page, "blue-yard", "#212121");
    await expectPath(page, "/projects/blue-yard/");
    await settle(page, 6000);
    await expect(page.locator("[asscroll-container]")).toBeAttached();
    await expect(page).toHaveTitle(/BlueYard/);
    expect((await canvasHasContent(page)).spread).toBeGreaterThan(5);
    await page.mouse.wheel(0, 1500);
    await settle(page, 2000);

    await page.goBack();
    await expectPath(page, "/projects/");
    await settle(page, 5000);
    await expect(page.locator(".js-project-filters")).toBeVisible();
    await expect(page.locator("[asscroll-container]")).toHaveCount(0);
    expect(problems).toEqual([]);
  });

  test("a project can be opened a second time after leaving it", async ({ page }) => {
    await enterSite(page, "/projects/");
    await settle(page, 3500);
    for (let i = 0; i < 2; i++) {
      await openProject(page, "clou", "#e5e5e5");
      await expectPath(page, "/projects/clou/");
      await settle(page, 6000);
      await expect(page.locator("[asscroll-container]")).toBeAttached();
      await page.goBack();
      await expectPath(page, "/projects/");
      await settle(page, 4500);
    }
  });

  test("an unknown project leaves you where you were", async ({ page }) => {
    await enterSite(page, "/projects/");
    await settle(page, 3500);
    await openProject(page, "does-not-exist");
    await settle(page, 5000);
    expect(pathname(page)).toBe("/projects/");
    await expect(page.locator(".js-project-filters")).toBeVisible();
  });
});

test.describe("world", () => {
  test("opens from the world button, shows the hand instead of the halo cursor, and stays put", async ({ page }) => {
    const problems = watchConsole(page);
    await enterSite(page);
    await settle(page, 3000);
    await page.locator(".js-world-btn").click();
    await expectPath(page, "/world/");
    await settle(page, 7000);
    await page.mouse.move(500, 300);
    await page.mouse.move(540, 330);
    await page.waitForTimeout(1200);
    expect(Number(await page.locator(".js-cursor").evaluate((el) => getComputedStyle(el).opacity))).toBeLessThan(0.05);
    expect((await canvasHasContent(page)).spread).toBeGreaterThan(8);

    // dragging sideways (as the world is explored) must never navigate away
    for (let i = 0; i < 3; i++) {
      await page.mouse.move(400 + i * 60, 300);
      await page.mouse.down();
      await page.mouse.move(800 + i * 40, 380, { steps: 8 });
      await page.mouse.up();
      await page.mouse.wheel(300, 0);
      await page.waitForTimeout(1500);
    }
    await page.waitForTimeout(5000);
    expect(pathname(page)).toBe("/world/");
    expect(problems).toEqual([]);
  });

  test("leaving the world brings the halo cursor back", async ({ page }) => {
    await enterSite(page, "/world/");
    await settle(page, 6000);
    await clickNav(page, "Index");
    await expectPath(page, "/");
    await settle(page, 5000);
    await page.mouse.move(600, 500);
    await page.mouse.move(640, 520);
    await page.waitForTimeout(1200);
    expect(Number(await page.locator(".js-cursor").evaluate((el) => getComputedStyle(el).opacity))).toBeGreaterThan(0.9);
  });

  test("page stays disabled for swipe-back overscroll", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overscrollBehaviorX)).toBe("none");
  });
});

test.describe("audio", () => {
  test("no AudioContext warning before the first gesture, and the context runs after Enter", async ({ page }) => {
    const problems = watchConsole(page);
    await page.goto("/");
    await expect(page.locator(".js-enter-btn")).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(1000);
    expect(problems.filter((p) => /AudioContext/i.test(p))).toEqual([]);
    await page.waitForTimeout(1000);
    await page.locator(".js-enter-btn").click();
    await settle(page, 3000);
    expect(problems.filter((p) => /AudioContext/i.test(p))).toEqual([]);
    await expect(page.locator(".js-mute").first()).toBeVisible();
  });
});
