import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Firefox logs "Output of vertex shader … not read by fragment shader" for every varying the fragment shader ignores, so
// each vertex/fragment pair the app links must agree. The pairs are the ones wired up in the scene and lib code.
const dir = path.resolve("src/shaders");
const pairs = [
  ["menu/project.vert", "menu/project.frag"], ["menu/godrays.vert", "menu/godrays.frag"],
  ["butterflies/butterfly.vert", "butterflies/butterfly.frag"],
  ["home/land.vert", "home/land.frag"], ["home/grass.vert", "home/grass.frag"], ["home/water.vert", "home/water.frag"],
  ["home/text.vert", "home/text.frag"], ["home/particles.vert", "home/particles.frag"],
  ["world/hand.vert", "world/hand.frag"], ["world/introtext.vert", "world/introtext.frag"],
  ["world/edgewarp.vert", "world/edgewarp.frag"], ["world/scanlines.vert", "world/scanlines.frag"],
  ["world/afterimage.vert", "world/afterimage.frag"],
  ["project/image.vert", "project/image.frag"], ["project/model.vert", "project/model.frag"],
  ["project/model.vert", "project/award.frag"], ["project/textreveal.vert", "project/textreveal.frag"],
  ["project/transition.vert", "project/transition.frag"], ["project/progress.vert", "project/progress.frag"],
  ["project/slider.vert", "project/slider.frag"], ["post/fluidpass.vert", "post/fluidpass.frag"],
];
// Shared full-screen vertex shader: every pass that reads vUv. (gpgpu strips it for the passes that do not.)
const quadUsers = ["world/media.frag", "world/intro.frag", "world/wipe.frag", "world/transition.frag", "post/screenfx.frag", "menu/transitionpass.frag", "fluid/velocity.frag", "fluid/divergence.frag", "fluid/pressure.frag", "fluid/subtract.frag"];
for (const f of quadUsers) pairs.push(["fluid/quad.vert", f]);

const read = (f: string) => fs.readFileSync(path.join(dir, f), "utf8").replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "");
const varyings = (src: string) => [...src.matchAll(/^\s*(?:varying|out)\s+(?:\w+\s+)*?\w+\s+(\w+)\s*;/gm)].map((m) => m[1]);

describe("shader pairs", () => {
  it.each(pairs)("%s -> %s: no varying is written but never read", (vert, frag) => {
    const v = read(vert);
    const body = read(frag).replace(/^\s*(?:varying|in)\s+[^;]*;/gm, "");
    const unread = varyings(v).filter((n) => !new RegExp(`\\b${n}\\b`).test(body));
    expect(unread).toEqual([]);
  });

  it.each(pairs)("%s -> %s: every varying the vertex shader declares is assigned", (vert) => {
    const v = read(vert);
    const body = v.replace(/^\s*(?:varying|out)\s+[^;]*;/gm, "");
    const unassigned = varyings(v).filter((n) => !new RegExp(`\\b${n}\\s*=`).test(body));
    expect(unassigned).toEqual([]);
  });
});
