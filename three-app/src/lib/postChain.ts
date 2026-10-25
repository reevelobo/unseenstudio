import { LinearFilter, MeshBasicMaterial, NearestFilter, ShaderMaterial, Vector2, WebGLRenderTarget, type Camera, type IUniform, type Scene, type WebGLRenderer } from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import afterimageFrag from "../shaders/world/afterimage.frag?raw";
import afterimageVert from "../shaders/world/afterimage.vert?raw";

/** One stage of the chain: reads the previous result and returns the target it wrote (or nothing, meaning `write`). */
export interface Pass {
  enabled: boolean;
  setSize?(width: number, height: number): void;
  render(renderer: WebGLRenderer, read: WebGLRenderTarget, write: WebGLRenderTarget): WebGLRenderTarget | void;
  dispose?(): void;
}

/** A fullscreen fragment shader that reads the previous pass through `tDiffuse`. */
export class ShaderPass implements Pass {
  name: string;
  enabled: boolean;
  uniforms: Record<string, IUniform>;
  material: ShaderMaterial;
  quad: FullScreenQuad;

  constructor({ uniforms, vertexShader, fragmentShader, transparent = false, name = "" }: { uniforms: Record<string, IUniform>; vertexShader: string; fragmentShader: string; transparent?: boolean; name?: string }) {
    this.name = name;
    this.enabled = true;
    this.uniforms = { tDiffuse: { value: null }, ...uniforms };
    this.material = new ShaderMaterial({ uniforms: this.uniforms, vertexShader, fragmentShader, transparent });
    this.quad = new FullScreenQuad(this.material);
  }

  render(renderer: WebGLRenderer, read: WebGLRenderTarget, write: WebGLRenderTarget) {
    this.uniforms.tDiffuse.value = read.texture;
    renderer.setRenderTarget(write);
    this.quad.render(renderer);
    return write;
  }

  dispose() {
    this.quad.dispose();
    this.material.dispose();
  }
}

/** Motion trail: each frame keeps a decayed copy of the last one and takes the brighter of old and new. */
export class AfterimagePass implements Pass {
  enabled: boolean;
  uniforms: { damp: IUniform<number>; tOld: IUniform; tNew: IUniform };
  textureComp: WebGLRenderTarget;
  textureOld: WebGLRenderTarget;
  compQuad: FullScreenQuad;
  copyQuad: FullScreenQuad;

  constructor(damp = 0.96) {
    this.enabled = true;
    this.uniforms = { damp: { value: damp }, tOld: { value: null }, tNew: { value: null } };
    const target = () => new WebGLRenderTarget(1, 1, { minFilter: LinearFilter, magFilter: NearestFilter });
    this.textureComp = target();
    this.textureOld = target();
    this.compQuad = new FullScreenQuad(new ShaderMaterial({ uniforms: this.uniforms, vertexShader: afterimageVert, fragmentShader: afterimageFrag }));
    this.copyQuad = new FullScreenQuad(new MeshBasicMaterial());
  }

  setSize(w: number, h: number) {
    this.textureComp.setSize(w, h);
    this.textureOld.setSize(w, h);
  }

  render(renderer: WebGLRenderer, read: WebGLRenderTarget, write: WebGLRenderTarget) {
    this.uniforms.tOld.value = this.textureOld.texture;
    this.uniforms.tNew.value = read.texture;
    renderer.setRenderTarget(this.textureComp);
    this.compQuad.render(renderer);
    (this.copyQuad.material as MeshBasicMaterial).map = this.textureComp.texture;
    renderer.setRenderTarget(write);
    this.copyQuad.render(renderer);
    [this.textureOld, this.textureComp] = [this.textureComp, this.textureOld];
    return write;
  }

  dispose() {
    this.compQuad.dispose();
    this.copyQuad.dispose();
    this.textureComp.dispose();
    this.textureOld.dispose();
  }
}

/** Draws another scene over whatever the chain has produced so far (depth cleared, colour kept). */
export class OverlayPass implements Pass {
  enabled: boolean;
  scene: Scene;
  camera: Camera;

  constructor(scene: Scene, camera: Camera) {
    this.enabled = false;
    this.scene = scene;
    this.camera = camera;
  }

  render(renderer: WebGLRenderer, read: WebGLRenderTarget) {
    renderer.setRenderTarget(read);
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(this.scene, this.camera);
    renderer.autoClear = autoClear;
    return read;
  }
}

/**
 * Ordered post-processing: the scene renders into `input`, each enabled pass reads the previous result, and the
 * final image is written to `output` (a target or the canvas).
 */
export class PostChain {
  renderer: WebGLRenderer;
  input: WebGLRenderTarget;
  a: WebGLRenderTarget;
  b: WebGLRenderTarget;
  passes: Pass[];
  copy: FullScreenQuad;

  constructor(renderer: WebGLRenderer) {
    this.renderer = renderer;
    this.input = new WebGLRenderTarget(1, 1, { samples: 4 });
    this.a = new WebGLRenderTarget(1, 1);
    this.b = new WebGLRenderTarget(1, 1);
    this.passes = [];
    this.copy = new FullScreenQuad(new MeshBasicMaterial());
    this.resize();
  }

  add<T extends Pass>(pass: T): T {
    this.passes.push(pass);
    pass.setSize?.(...this.size());
    return pass;
  }

  size(): [number, number] {
    const v = this.renderer.getDrawingBufferSize(new Vector2());
    return [v.x, v.y];
  }

  resize() {
    const [w, h] = this.size();
    for (const target of [this.input, this.a, this.b]) target.setSize(w, h);
    for (const pass of this.passes) pass.setSize?.(w, h);
  }

  render(output: WebGLRenderTarget | null) {
    let current = this.input;
    for (const pass of this.passes) {
      if (!pass.enabled) continue;
      const free = current === this.a ? this.b : this.a;
      current = pass.render(this.renderer, current, free) ?? free;
    }
    (this.copy.material as MeshBasicMaterial).map = current.texture;
    this.renderer.setRenderTarget(output);
    this.copy.render(this.renderer);
  }

  dispose() {
    [this.input, this.a, this.b].forEach((t) => t.dispose());
    this.passes.forEach((p) => p.dispose?.());
    this.copy.dispose();
  }
}
