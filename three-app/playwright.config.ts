import { defineConfig, devices } from "@playwright/test";

// The e2e suite drives the running app (the compose stack by default: `podman compose up -d` from the repo root), because
// project and world media are mounted into that stack rather than checked in. Point E2E_BASE_URL elsewhere to test another.
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 120_000,
  expect: { timeout: 20_000 },
  workers: 1, // one WebGL page at a time keeps timings stable
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:8080",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{
    name: "chromium",
    use: {
      ...devices["Desktop Chrome"],
      viewport: { width: 1440, height: 900 },
      // The scenes (water reflections, post chain) run at ~1 fps on software GL, which makes the gsap-driven transitions
      // crawl, so on a Mac the headless browser uses the GPU through Metal. Elsewhere (CI) it falls back to SwiftShader
      // and the suite needs far longer timeouts.
      launchOptions: { args: process.platform === "darwin" && !process.env.E2E_SOFTWARE_GL
        ? ["--use-angle=metal", "--ignore-gpu-blocklist", "--enable-gpu"]
        : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl"] },
    },
  }],
});
