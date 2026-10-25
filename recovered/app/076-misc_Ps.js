// source: 3329.js lines 10374-10402
var Ps = i(1154);

class bs extends Qi.w {
    constructor(e) {
      super(), void 0 === Ps.C && console.error("THREE.SavePass relies on CopyShader");
      const t = Ps.C;
      (this.textureID = "tDiffuse"),
        (this.uniforms = s.rDY.clone(t.uniforms)),
        (this.material = new s.jyz({
          uniforms: this.uniforms,
          vertexShader: t.vertexShader,
          fragmentShader: t.fragmentShader,
        })),
        (this.renderTarget = e),
        void 0 === this.renderTarget &&
          ((this.renderTarget = new s.dd2(window.innerWidth, window.innerHeight)),
          (this.renderTarget.texture.name = "SavePass.rt")),
        (this.needsSwap = !1),
        (this.fsQuad = new Qi.T(this.material));
    }
    render(e, t, i) {
      this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = i.texture),
        e.setRenderTarget(this.renderTarget),
        this.clear && e.clear(),
        this.fsQuad.render(e);
    }
    setSize(e, t) {
      this.renderTarget.setSize(e, t);
    }
  }
