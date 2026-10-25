import { ClampToEdgeWrapping, DataTexture, FloatType, HalfFloatType, InstancedBufferAttribute, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, Vector2, WebGLRenderTarget, type IUniform, type MagnificationTextureFilter, type MinificationTextureFilter, type PixelFormat, type Texture, type TextureDataType, type Wrapping, type WebGLRenderer } from "three";
import quadVert from "../shaders/fluid/quad.vert?raw";

// Data-driven sims size their square texture from the item count (powers of 4, like the original).
// The shared full-screen vertex shader passes vUv on; a pass that works from gl_FragCoord never reads it, and Firefox
// logs every vertex output left unread, so such passes get the same shader without it.
const vertexFor = (fragment: string) =>
  /\bvUv\b/.test(fragment.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "").replace(/^\s*varying[^;]*;/gm, ""))
    ? quadVert
    : quadVert.replace("varying vec2 vUv;", "").replace("vUv = uv;", "");

const textureSideFor = (count: number) => {
  const steps = [4, 16, 64, 256, 1024, 2048, 4096, 8192, 16384, 32768, 65536, 131072, 262144];
  const nearest = steps.reduce((best, n) => (Math.abs(n - count) < Math.abs(best - count) ? n : best));
  return Math.sqrt(nearest < count ? steps[steps.indexOf(nearest) + 1] : nearest);
};

/**
 * One full-screen shader pass that renders into a (optionally ping-ponged) float texture.
 * `texture` is always the latest result; `uTexture` feeds the previous result back into the shader.
 */
export interface SimOptions {
  fragmentShader: string;
  uniforms?: Record<string, IUniform>;
  width?: number;
  height?: number;
  filter?: MagnificationTextureFilter & MinificationTextureFilter;
  wrap?: Wrapping;
  type?: TextureDataType;
  pingPong?: boolean;
  autoSwap?: boolean;
  /** Uniforms shared with the owning scene, so every sim sees the same clock. */
  shared?: { uTime?: IUniform<number>; uDelta?: IUniform<number> };
  /** `count` items of RGBA `data` seed the sim; the texture side is derived from the count. */
  count?: number | null;
  data?: ArrayLike<number> | null;
}

export class Sim {
  renderer: WebGLRenderer;
  width: number;
  height: number;
  count: number;
  pingPong: boolean;
  autoSwap: boolean;
  /** The latest result. */
  texture!: Texture;
  write: WebGLRenderTarget;
  read: WebGLRenderTarget | null;
  uniforms: Record<string, IUniform>;
  baseTexture?: DataTexture;
  scene: Scene;
  camera: OrthographicCamera;
  _fboUv?: InstancedBufferAttribute;

  constructor(renderer: WebGLRenderer, {
    fragmentShader, uniforms = {}, width = 32, height = 32, filter = NearestFilter, wrap = ClampToEdgeWrapping,
    type = HalfFloatType, pingPong = true, autoSwap = true, shared = {},
    count = null, data = null,
  }: SimOptions) {
    this.renderer = renderer;
    if (count) width = height = textureSideFor(count);
    this.width = width;
    this.height = height;
    this.count = count ?? width * height;
    this.pingPong = pingPong;
    this.autoSwap = autoSwap;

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
      if (data) seed.set(Array.prototype.slice.call(data, 0, count * 4));
      this.baseTexture = new DataTexture(seed, width, height, RGBAFormat as PixelFormat, FloatType);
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
    if (!this.read) return;
    [this.write, this.read] = [this.read, this.write];
    this.texture = this.read.texture;
  }

  /** `feedback`: feed the previous result into uTexture before rendering. */
  update(feedback = true) {
    if (feedback) this.uniforms.uTexture.value = this.read ? this.read.texture : this.write.texture;
    this.render();
  }

  dispose() {
    this.write.dispose();
    this.read?.dispose();
    this.baseTexture?.dispose();
  }
}
