// webpack module 4458
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    C: function () {
      return o;
    },
  });
  var r = n(9477),
    i = n(8304);
  class o extends i.w {
    constructor(t, e, n, i, o) {
      super(),
        (this.scene = t),
        (this.camera = e),
        (this.overrideMaterial = n),
        (this.clearColor = i),
        (this.clearAlpha = void 0 !== o ? o : 0),
        (this.clear = !0),
        (this.clearDepth = !1),
        (this.needsSwap = !1),
        (this._oldClearColor = new r.Ilk());
    }
    render(t, e, n) {
      const r = t.autoClear;
      let i, o;
      (t.autoClear = !1),
        void 0 !== this.overrideMaterial &&
          ((o = this.scene.overrideMaterial),
          (this.scene.overrideMaterial = this.overrideMaterial)),
        this.clearColor &&
          (t.getClearColor(this._oldClearColor),
          (i = t.getClearAlpha()),
          t.setClearColor(this.clearColor, this.clearAlpha)),
        this.clearDepth && t.clearDepth(),
        t.setRenderTarget(this.renderToScreen ? null : n),
        this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil),
        t.render(this.scene, this.camera),
        this.clearColor && t.setClearColor(this._oldClearColor, i),
        void 0 !== this.overrideMaterial && (this.scene.overrideMaterial = o),
        (t.autoClear = r);
    }
  }
};
