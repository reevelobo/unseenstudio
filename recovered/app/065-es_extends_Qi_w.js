// source: 3329.js lines 7889-7936
class es extends Qi.w {
    constructor(e = 0.96) {
      super(),
        void 0 === Ji && console.error("THREE.AfterimagePass relies on AfterimageShader"),
        (this.shader = Ji),
        (this.uniforms = s.rDY.clone(this.shader.uniforms)),
        (this.uniforms.damp.value = e),
        (this.textureComp = new s.dd2(window.innerWidth, window.innerHeight, {
          minFilter: s.wem,
          magFilter: s.TyD,
          format: s.wk1,
        })),
        (this.textureOld = new s.dd2(window.innerWidth, window.innerHeight, {
          minFilter: s.wem,
          magFilter: s.TyD,
          format: s.wk1,
        })),
        (this.shaderMaterial = new s.jyz({
          uniforms: this.uniforms,
          vertexShader: this.shader.vertexShader,
          fragmentShader: this.shader.fragmentShader,
        })),
        (this.compFsQuad = new Qi.T(this.shaderMaterial));
      const t = new s.vBJ();
      this.copyFsQuad = new Qi.T(t);
    }
    render(e, t, i) {
      (this.uniforms.tOld.value = this.textureOld.texture),
        (this.uniforms.tNew.value = i.texture),
        e.setRenderTarget(this.textureComp),
        this.compFsQuad.render(e),
        (this.copyFsQuad.material.map = this.textureComp.texture),
        this.renderToScreen
          ? (e.setRenderTarget(null), this.copyFsQuad.render(e))
          : (e.setRenderTarget(t), this.clear && e.clear(), this.copyFsQuad.render(e));
      const s = this.textureOld;
      (this.textureOld = this.textureComp), (this.textureComp = s);
    }
    setSize(e, t) {
      this.textureComp.setSize(e, t), this.textureOld.setSize(e, t);
    }
    dispose() {
      this.compFsQuad.dispose(),
        this.copyFsQuad.dispose(),
        this.textureComp.dispose(),
        this.textureOld.dispose();
    }
  }
