import { describe, expect, it } from "vitest";
import { parseRoute, sameRoute, sceneKey } from "../../src/app/routes.js";

describe("parseRoute", () => {
  it.each([
    ["/", { name: "home", path: "/" }],
    ["", { name: "home", path: "/" }],
    ["/contact", { name: "contact", path: "/contact/" }],
    ["/contact/", { name: "contact", path: "/contact/" }],
    ["/world/", { name: "world", path: "/world/" }],
    ["/projects", { name: "projects", path: "/projects/" }],
    ["/projects/page/2/", { name: "projects", path: "/projects/" }],
    ["/projects/blue-yard/", { name: "project", slug: "blue-yard", path: "/projects/blue-yard/" }],
    ["/projects/clou", { name: "project", slug: "clou", path: "/projects/clou/" }],
  ])("%s", (input, expected) => expect(parseRoute(input)).toEqual(expected));

  it("falls back to home for unknown paths", () => {
    expect(parseRoute("/nope/at/all")).toEqual({ name: "home", path: "/" });
    expect(parseRoute("/projects/Bad_Slug/")).toEqual({ name: "home", path: "/" });
  });
});

describe("sceneKey / sameRoute", () => {
  it("shares one scene between home and contact", () => {
    expect(sceneKey(parseRoute("/"))).toBe("home");
    expect(sceneKey(parseRoute("/contact/"))).toBe("home");
    expect(sceneKey(parseRoute("/world/"))).toBe("world");
    expect(sceneKey(parseRoute("/projects/clou/"))).toBe("project");
  });

  it("compares by canonical path", () => {
    expect(sameRoute(parseRoute("/projects"), parseRoute("/projects/page/3"))).toBe(true);
    expect(sameRoute(parseRoute("/"), parseRoute("/contact/"))).toBe(false);
  });
});
