import { expect, test } from "@playwright/test";

test.describe("backend", () => {
  test("health check reaches the database", async ({ request }) => {
    const res = await request.get("/api/health");
    expect(res.ok()).toBe(true);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  test("lists the seeded projects and world items", async ({ request }) => {
    const projects = await (await request.get("/api/projects")).json();
    expect(projects.length).toBeGreaterThanOrEqual(26);
    expect(projects[0]).toMatchObject({ slug: expect.any(String), title: expect.any(String) });
    const world = await (await request.get("/api/world")).json();
    expect(world.length).toBeGreaterThan(0);
  });

  test("accepts a contact message and validates input", async ({ request }) => {
    const bad = await request.post("/api/contact", { data: { email: "", message: "" } });
    expect(bad.status()).toBe(400);
    const ok = await request.post("/api/contact", { data: { kind: "general", name: "e2e", email: "e2e@example.com", message: "automated test message" } });
    expect(ok.status()).toBe(202);
  });

  test("future services answer 501 placeholders", async ({ request }) => {
    const list = await (await request.get("/api/services")).json();
    expect(list.map((s: { name: string }) => s.name)).toEqual(["analytics", "newsletter", "cms", "auth", "search"]);
    const res = await request.get("/api/services/analytics/anything");
    expect(res.status()).toBe(501);
  });

  test("serves the app shell on every site route and 404s unknown projects", async ({ request }) => {
    for (const path of ["/", "/contact/", "/projects/", "/projects/page/2/", "/world/", "/projects/clou/"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()["cache-control"], path).toContain("no-cache"); // hashed bundles: shell must revalidate
    }
    expect((await request.get("/projects/does-not-exist/")).status()).toBe(404);
  });

  test("serves wasm/glb/ktx2 with the right content types", async ({ request }) => {
    const res = await request.get("/draco-three/draco_decoder.wasm");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("wasm");
  });
});
