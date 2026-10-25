// webpack module 7531
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    T: function () {
      return o;
    },
  });
  var r = n(9477),
    i = n(8304);
  class o extends i.w {
    constructor(t, e) {
      super(),
        (this.textureID = void 0 !== e ? e : "tDiffuse"),
        t instanceof r.jyz
          ? ((this.uniforms = t.uniforms), (this.material = t))
          : t &&
            ((this.uniforms = r.rDY.clone(t.uniforms)),
            (this.material = new r.jyz({
              defines: Object.assign({}, t.defines),
              uniforms: this.uniforms,
              vertexShader: t.vertexShader,
              fragmentShader: t.fragmentShader,
            }))),
        (this.fsQuad = new i.T(this.material));
    }
    render(t, e, n) {
      this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture),
        (this.fsQuad.material = this.material),
        this.renderToScreen
          ? (t.setRenderTarget(null), this.fsQuad.render(t))
          : (t.setRenderTarget(e),
            this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil),
            this.fsQuad.render(t));
    }
  }
};
