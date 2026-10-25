import type { Vector2, WebGLRenderTarget, WebGLRenderer } from "three";
import type { Loaders } from "../lib/assets";

/** What every scene is built from. */
export interface SceneDeps {
  renderer: WebGLRenderer;
  /** Pointer in normalised device coordinates. */
  mouse: Vector2;
  loaders: Loaders;
}

/**
 * The shape the router (app/app.ts) and the single-scene debug page drive. Scenes render into `renderTarget`
 * (the screen pass or a transition buffer) on every `update`; the optional hooks are the ones a given scene needs.
 */
export interface AppScene {
  renderTarget: WebGLRenderTarget | null;
  load?(): Promise<unknown>;
  build(): void;
  enable?(): void;
  disable?(): void;
  update(elapsed: number, dt: number): void;
  onResize?(): void;
  playIntro?(...args: number[]): unknown;
  applyTheme?(): void;
  dispose?(): void;
}
