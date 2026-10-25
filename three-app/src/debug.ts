import { ColorManagement, LinearSRGBColorSpace, Vector2, WebGLRenderer } from "three";
import { createLoaders } from "./lib/assets";
import { ScreenFx } from "./lib/postfx";
import { ButterflyScene } from "./scenes/butterflies";
import { HomeRooms } from "./scenes/homeRooms";
import { ProjectMenu } from "./scenes/projectMenu";
import { ProjectView } from "./scenes/projectView";
import { WorldScene } from "./scenes/world";
import type { AppScene } from "./types/scene";

// The original site predates three's colour management: textures and colours pass through untouched.
ColorManagement.enabled = false;

const status = document.getElementById("status") as HTMLElement;
const params = new URLSearchParams(location.search);

const sceneName = params.get("scene") ?? "home";
// The project view draws over real page content, so its canvas has to be transparent.
const transparentCanvas = sceneName === "project";
const renderer = new WebGLRenderer({ antialias: false, alpha: transparentCanvas, powerPreference: "high-performance" });
renderer.outputColorSpace = LinearSRGBColorSpace;
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.autoClear = true;
// The text is rendered into an offscreen target that has to start fully transparent.
renderer.setClearColor(0x000000, 0);
document.body.prepend(renderer.domElement);
if (transparentCanvas) Object.assign(renderer.domElement.style, { position: "fixed", inset: "0", zIndex: "40", pointerEvents: "none" });

const mouse = new Vector2();
addEventListener("pointermove", (e) => mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));

// ?scene=world (the gallery), ?scene=menu (project index), ?scene=butterflies (flock on its own); the default is the home rooms
const loaders = createLoaders(renderer);
const factories: Record<string, () => AppScene> = {
  butterflies: () => new ButterflyScene({ renderer, loaders }),
  menu: () => new ProjectMenu({ renderer, mouse, loaders }),
  world: () => new WorldScene({ renderer, mouse, loaders }),
  project: () => new ProjectView({ renderer, mouse, loaders, slug: params.get("slug") ?? "allies-of-skin" }),
  home: () => new HomeRooms({ renderer, mouse, loaders, isHome: !params.has("contact") }),
};
const make = factories[sceneName];
if (!make) throw new Error(`unknown scene "${sceneName}"`);
const scene = make();
// ?nofx skips the barrel-distortion/vignette/grain pass
const post = params.has("nofx") || transparentCanvas ? null : new ScreenFx(renderer);
scene.renderTarget = post?.target ?? null;
window.scene = scene; // handy for poking at from the console

try {
  await scene.load?.();
  scene.build();
  scene.enable?.();
  scene.applyTheme?.();
  if (sceneName !== "home") scene.playIntro?.();
  else if (params.has("nointro")) scene.playIntro?.(0.001, 0.2);
  else scene.playIntro?.();
  status.textContent = `${sceneName} scene · move the mouse`;
} catch (err) {
  status.textContent = `failed: ${err instanceof Error ? err.message : err}`;
  throw err;
}

addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  scene.onResize?.();
  post?.resize();
});

let last = performance.now();
renderer.setAnimationLoop((now) => {
  const dt = (now - last) / 1000;
  last = now;
  scene.update(now / 1000, dt);
  post?.render(now / 1000);
});
