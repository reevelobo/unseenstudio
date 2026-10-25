import {
  ClampToEdgeWrapping, DataTexture, FloatType, HalfFloatType, InstancedBufferAttribute, Mesh, NearestFilter,
  OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, Vector2, WebGLRenderTarget,
} from "three";
import quadVert from "../shaders/fluid/quad.vert?raw";

// Data-driven sims size their square texture from the item count (powers of 4, like the original).
// The shared full-screen vertex shader passes vUv on; a pass that works from gl_FragCoord never reads it, and Firefox
// logs every vertex output left unread, so such passes get the same shader without it.
const vertexFor = (fragment) =>
  /\bvUv\b/.test(fragment.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "").replace(/^\s*varying[^;]*;/gm, ""))
    ? quadVert
    : quadVert.replace("varying vec2 vUv;", "").replace("vUv = uv;", "");

const textureSideFor = (count) => {
  const steps = [4, 16, 64, 256, 1024, 2048, 4096, 8192, 16384, 32768, 65536, 131072, 262144];
  const nearest = steps.reduce((best, n) => (Math.abs(n - count) < Math.abs(best - count) ? n : best));
  return Math.sqrt(nearest < count ? steps[steps.indexOf(nearest) + 1] : nearest);
};

/**
 * One full-screen shader pass that renders into a (optionally ping-ponged) float texture.
 * `texture` is always the latest result; `uTexture` feeds the previous result back into the shader.
 */
export class Sim {
  constructor(renderer, {
    fragmentShader, uniforms = {}, width = 32, height = 32, filter = NearestFilter, wrap = ClampToEdgeWrapping,
    type = HalfFloatType, pingPong = true, autoSwap = true, shared = {},
    count = null, data = null, // `count` items of RGBA `data` seed the sim; texture side is derived from the count
  }) {
    this.renderer = renderer;
    if (count) width = height = textureSideFor(count);
    this.width = width;
    this.height = height;
    this.count = count ?? width * height;
    this.pingPong = pingPong;
    this.autoSwap = autoSwap;
    this.texture = null;

    const target = () => new WebGLRenderTarget(width, height, {
      minFilter: filter, magFilter: filter, wrapS: wrap, wrapT: wrap, generateMipmaps: false,
      type, depthBuffer: false, stencilBuffer: false,
    });
    this.write = target();
    this.read = pingPong ? target() : null;

    this.uniforms = {
      uTexture: { value: null },
      uTime: shared.uTime ?? { value: 0 },
      uDelta: shared.uDelta ?? { value: 0 },
      uResolution: { value: new Vector2(width, height) },
      uCellSize: { value: new Vector2(1 / width, 1 / height) },
      ...uniforms,
    };
    if (count) {
      const seed = new Float32Array(width * height * 4);
      for (let i = 0; i < width * height; i++) seed[i * 4 + 3] = 1;
      if (data) seed.set(data.slice(0, count * 4));
      this.baseTexture = new DataTexture(seed, width, height, RGBAFormat, FloatType);
      Object.assign(this.baseTexture, { minFilter: filter, magFilter: filter, generateMipmaps: false, needsUpdate: true });
      this.uniforms.uBaseTexture = { value: this.baseTexture };
      this.uniforms.uTexture.value = this.baseTexture;
    }
    this.scene = new Scene();
    this.camera = new OrthographicCamera();
    this.camera.position.z = 1;
    this.scene.add(new Mesh(
      new PlaneGeometry(2, 2),
      new ShaderMaterial({ vertexShader: vertexFor(fragmentShader), fragmentShader, uniforms: this.uniforms }),
    ));
    this.render();
  }

  /** Per-instance lookup coordinates (texel centres) for reading this sim's output in a vertex shader. */
  get fboUv() {
    if (!this._fboUv) {
      const data = new Float32Array(2 * this.count);
      for (let i = 0; i < this.count; i++) {
        data[2 * i] = (i % this.width) / this.width + 0.5 / this.width;
        data[2 * i + 1] = Math.floor(i / this.width) / this.height + 0.5 / this.height;
      }
      this._fboUv = new InstancedBufferAttribute(data, 2);
    }
    return this._fboUv;
  }

  render() {
    const previous = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.write);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(previous);
    if (this.pingPong && this.autoSwap) this.swap();
    else this.texture = this.write.texture;
  }

  swap() {
    [this.write, this.read] = [this.read, this.write];
    this.texture = this.read.texture;
  }

  /** @param {boolean} feedback feed the previous result into uTexture before rendering */
  update(feedback = true) {
    if (feedback) this.uniforms.uTexture.value = this.pingPong ? this.read.texture : this.write.texture;
    this.render();
  }

  dispose() {
    this.write.dispose();
    this.read?.dispose();
    this.baseTexture?.dispose();
  }
}
