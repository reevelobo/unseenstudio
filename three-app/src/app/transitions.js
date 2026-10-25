import gsap from "gsap";
import { Color, ShaderMaterial, WebGLRenderTarget } from "three";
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
export class Mixer {
  constructor(renderer, noise) {
    this.renderer = renderer;
    const make = (fragmentShader) => new ShaderMaterial({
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

  resize(width, height) {
    this.targets.forEach((t) => t.setSize(width, height));
  }

  /** @returns {ShaderMaterial} the material used for `kind`, so callers can tween its uniforms */
  use(kind) {
    this.quad.material = this.materials[kind];
    return this.quad.material;
  }

  render(output, elapsed) {
    this.quad.material.uniforms.u_time.value = elapsed;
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
