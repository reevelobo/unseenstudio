import { describe, expect, it } from "vitest";
import projects from "../../src/data/projects.json";
import world from "../../src/data/worldData.json";

describe("projects.json", () => {
  const grid = projects.filter((p) => p.categories.length);

  it("holds the 26 grid projects (20 shown, 6 experiments behind a filter), plus the uncategorised home entries", () => {
    expect(grid).toHaveLength(26);
    expect(projects.length).toBeGreaterThan(grid.length);
  });

  it("counts match the filter pills", () => {
    const count = (c: string) => grid.filter((p) => p.categories.includes(c)).length;
    expect(grid.filter((p) => !p.categories.includes("experiment"))).toHaveLength(20); // "All" excludes experiments
    expect({ branding: count("branding"), digital: count("digital"), motion: count("motion"), experiment: count("experiment") })
      .toEqual({ branding: 5, digital: 20, motion: 5, experiment: 6 });
  });

  it("gives every project a title, description and image", () => {
    for (const p of grid) {
      expect(p.title).toBeTruthy();
      expect(typeof p.description).toBe("string");
      expect(p.image?.url).toBeTruthy();
    }
  });
});

describe("worldData.json", () => {
  it("lists the world items", () => {
    expect(world.length).toBeGreaterThan(0);
    for (const item of world) expect(item.type).toBeTruthy();
  });
});
