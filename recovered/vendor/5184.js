// webpack module 5184
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    o: function () {
      return s;
    },
  });
  var r = n(9477),
    i = n(8304),
    o = n(1154);
  class s extends i.w {
    constructor(t) {
      super(), void 0 === o.C && console.error("THREE.SavePass relies on CopyShader");
      const e = o.C;
      (this.textureID = "tDiffuse"),
        (this.uniforms = r.rDY.clone(e.uniforms)),
        (this.material = new r.jyz({
          uniforms: this.uniforms,
          vertexShader: e.vertexShader,
          fragmentShader: e.fragmentShader,
        })),
        (this.renderTarget = t),
        void 0 === this.renderTarget &&
          ((this.renderTarget = new r.dd2(window.innerWidth, window.innerHeight)),
          (this.renderTarget.texture.name = "SavePass.rt")),
        (this.needsSwap = !1),
        (this.fsQuad = new i.T(this.material));
    }
    render(t, e, n) {
      this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture),
        t.setRenderTarget(this.renderTarget),
        this.clear && t.clear(),
        this.fsQuad.render(t);
    }
  }
};
