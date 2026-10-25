import { ShaderMaterial, Vector2, WebGLRenderTarget } from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import quadVert from "../shaders/fluid/quad.vert?raw";
import screenFxFrag from "../shaders/post/screenfx.frag?raw";

/**
 * The site's final screen pass: chromatic barrel distortion, a soft vignette and film grain.
 * Scenes render into `target`; `render()` resolves it to the canvas through the shader.
 */
export class ScreenFx {
  constructor(renderer, { maxDistort = 0.4, bendAmount = -0.15, vignetteStrength = 0.05 } = {}) {
    this.renderer = renderer;
    this.target = new WebGLRenderTarget(1, 1, { samples: 4 }); // MSAA stands in for the original's FXAA
    this.material = new ShaderMaterial({
      vertexShader: quadVert,
      fragmentShader: screenFxFrag,
      uniforms: {
        tDiffuse: { value: this.target.texture },
        u_time: { value: 0 },
        u_noiseOnly: { value: 0 },
        u_maxDistort: { value: maxDistort },
        u_bendAmount: { value: bendAmount },
        u_vignetteStrength: { value: vignetteStrength },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.material);
    this.resize();
  }

  get uniforms() {
    return this.material.uniforms;
  }

  resize() {
    const size = this.renderer.getDrawingBufferSize(new Vector2());
    this.target.setSize(size.x, size.y);
  }

  render(time) {
    this.material.uniforms.u_time.value = time;
    this.renderer.setRenderTarget(null);
    this.quad.render(this.renderer);
  }
}
