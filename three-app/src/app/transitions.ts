import gsap from "gsap";
import { Color, ShaderMaterial, WebGLRenderTarget, type Texture, type WebGLRenderer } from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import quadVert from "../shaders/fluid/quad.vert?raw";
import wipeFrag from "../shaders/world/wipe.frag?raw";
import glitchFrag from "../shaders/world/transition.frag?raw";
import colorWipeFrag from "../shaders/menu/transitionpass.frag?raw";

// A plain cross-fade, for pairs of pages the site has no dedicated look for here.
const fadeFrag = /* glsl */ `
varying vec2 vUv;
uniform sampler2D u_fromScene;
uniform sampler2D u_toScene;
uniform float u_progress;
void main() {
  gl_FragColor = mix(texture2D(u_toScene, vUv), texture2D(u_fromScene, vUv), u_progress);
}`;

/**
 * Blends two scene renders into one target. Naming follows the site's shaders, where "toScene" is the page being
 * left and "fromScene" the page being arrived at (progress 1 shows the page being left, 0 the arrival), except for
 * the world glitch, which always reveals the world (fromScene) on top of the other page.
 */
export type MixKind = "fade" | "wipe" | "glitch" | "colorWipe";

export class Mixer {
  renderer: WebGLRenderer;
  materials: Record<MixKind, ShaderMaterial>;
  quad: FullScreenQuad;
  targets: WebGLRenderTarget<Texture>[];

  constructor(renderer: WebGLRenderer, noise: Texture) {
    this.renderer = renderer;
    const make = (fragmentShader: string) => new ShaderMaterial({
      vertexShader: quadVert,
      fragmentShader,
      uniforms: {
        u_fromScene: { value: null }, u_toScene: { value: null }, u_noise: { value: noise },
        u_progress: { value: 0 }, u_time: { value: 0 },
        tDiffuse: { value: null }, u_bgColor: { value: new Color() }, u_opacity: { value: 1 },
      },
      transparent: true,
    });
    this.materials = { fade: make(fadeFrag), wipe: make(wipeFrag), glitch: make(glitchFrag), colorWipe: make(colorWipeFrag) };
    this.quad = new FullScreenQuad(this.materials.fade);
    this.targets = [new WebGLRenderTarget(1, 1, { samples: 4 }), new WebGLRenderTarget(1, 1, { samples: 4 })];
  }

  resize(width: number, height: number) {
    this.targets.forEach((t) => t.setSize(width, height));
  }

  /** Selects the material for `kind` and returns it, so callers can tween its uniforms. */
  use(kind: MixKind): ShaderMaterial {
    const material = this.materials[kind];
    this.quad.material = material;
    return material;
  }

  render(output: WebGLRenderTarget | null, elapsed: number) {
    (this.quad.material as ShaderMaterial).uniforms.u_time.value = elapsed;
    this.renderer.setRenderTarget(output);
    this.quad.render(this.renderer);
  }

  dispose() {
    this.targets.forEach((t) => t.dispose());
    Object.values(this.materials).forEach((m) => m.dispose());
    this.quad.dispose();
  }
}

export { gsap };
