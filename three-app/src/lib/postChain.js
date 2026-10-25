import {
  LinearFilter, MeshBasicMaterial, NearestFilter, ShaderMaterial, Vector2, WebGLRenderTarget,
} from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import afterimageFrag from "../shaders/world/afterimage.frag?raw";
import afterimageVert from "../shaders/world/afterimage.vert?raw";

/** A fullscreen fragment shader that reads the previous pass through `tDiffuse`. */
export class ShaderPass {
  constructor({ uniforms, vertexShader, fragmentShader, transparent = false, name = "" }) {
    this.name = name;
    this.enabled = true;
    this.uniforms = { tDiffuse: { value: null }, ...uniforms };
    this.material = new ShaderMaterial({ uniforms: this.uniforms, vertexShader, fragmentShader, transparent });
    this.quad = new FullScreenQuad(this.material);
  }

  render(renderer, read, write) {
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
export class AfterimagePass {
  constructor(damp = 0.96) {
    this.enabled = true;
    this.uniforms = { damp: { value: damp }, tOld: { value: null }, tNew: { value: null } };
    const target = () => new WebGLRenderTarget(1, 1, { minFilter: LinearFilter, magFilter: NearestFilter });
    this.textureComp = target();
    this.textureOld = target();
    this.compQuad = new FullScreenQuad(new ShaderMaterial({ uniforms: this.uniforms, vertexShader: afterimageVert, fragmentShader: afterimageFrag }));
    this.copyQuad = new FullScreenQuad(new MeshBasicMaterial());
  }

  setSize(w, h) {
    this.textureComp.setSize(w, h);
    this.textureOld.setSize(w, h);
  }

  render(renderer, read, write) {
    this.uniforms.tOld.value = this.textureOld.texture;
    this.uniforms.tNew.value = read.texture;
    renderer.setRenderTarget(this.textureComp);
    this.compQuad.render(renderer);
    this.copyQuad.material.map = this.textureComp.texture;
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
export class OverlayPass {
  constructor(scene, camera) {
    this.enabled = false;
    this.scene = scene;
    this.camera = camera;
  }

  render(renderer, read) {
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
  constructor(renderer) {
    this.renderer = renderer;
    this.input = new WebGLRenderTarget(1, 1, { samples: 4 });
    this.a = new WebGLRenderTarget(1, 1);
    this.b = new WebGLRenderTarget(1, 1);
    this.passes = [];
    this.copy = new FullScreenQuad(new MeshBasicMaterial());
    this.resize();
  }

  add(pass) {
    this.passes.push(pass);
    pass.setSize?.(...this.size());
    return pass;
  }

  size() {
    const v = this.renderer.getDrawingBufferSize(new Vector2());
    return [v.x, v.y];
  }

  resize() {
    const [w, h] = this.size();
    for (const target of [this.input, this.a, this.b]) target.setSize(w, h);
    for (const pass of this.passes) pass.setSize?.(w, h);
  }

  render(output) {
    let current = this.input;
    for (const pass of this.passes) {
      if (!pass.enabled) continue;
      const free = current === this.a ? this.b : this.a;
      current = pass.render(this.renderer, current, free) ?? free;
    }
    this.copy.material.map = current.texture;
    this.renderer.setRenderTarget(output);
    this.copy.render(this.renderer);
  }

  dispose() {
    [this.input, this.a, this.b].forEach((t) => t.dispose());
    this.passes.forEach((p) => p.dispose?.());
    this.copy.dispose();
  }
}
