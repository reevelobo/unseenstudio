// Shaders are imported as raw strings (`?raw`, handled by Vite).
declare module "*.vert?raw" { const source: string; export default source; }
declare module "*.frag?raw" { const source: string; export default source; }

declare global {
  /** WebGL state tweened by `glProps` (the gsap plugin in lib/animations.ts); the element's twin reads it every frame. */
  interface GlProps {
    "position.x"?: number;
    "position.y"?: number;
    "position.z"?: number;
    "rotation.x"?: number;
    "rotation.y"?: number;
    "rotation.z"?: number;
    uniforms?: Record<string, number | boolean>;
  }
  interface HTMLElement {
    _glProps?: GlProps;
    /** The WebGL twin of a `dom2webgl` element (lib/dom2webgl.ts). */
    _webGLItem?: import("../lib/dom2webgl").DomItem;
    /** The Button wrapping this element (lib/buttons.ts). */
    _button?: import("../lib/buttons").Button;
    /** The resting depth of a grid-slider item (lib/gridSlider.ts). */
    _originalZ?: number;
  }
  interface Window {
    /** Handy handle to the running scene from the console (src/debug.ts). */
    scene?: unknown;
    /** The running App and gsap, for poking at transitions from the console (src/app/app.ts). */
    app?: unknown;
    gsap?: typeof import("gsap").gsap;
  }
  interface WindowEventMap {
    /** Fired by SiteAudio when the mute state changes; `detail` is the new state. */
    audiomute: CustomEvent<boolean>;
    /** Fired by the project list when a card is clicked. */
    "project:open": CustomEvent<{ title?: string; url: string; bgColor?: string | null; lightMode?: boolean | null }>;
  }
}
export {};
