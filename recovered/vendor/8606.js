// webpack module 8606
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    xC: function () {
      return u;
    },
  });
  var r = n(9477),
    i = n(1154),
    o = n(7531),
    s = n(8304);
  class a extends s.w {
    constructor(t, e) {
      super(),
        (this.scene = t),
        (this.camera = e),
        (this.clear = !0),
        (this.needsSwap = !1),
        (this.inverse = !1);
    }
    render(t, e, n) {
      const r = t.getContext(),
        i = t.state;
      let o, s;
      i.buffers.color.setMask(!1),
        i.buffers.depth.setMask(!1),
        i.buffers.color.setLocked(!0),
        i.buffers.depth.setLocked(!0),
        this.inverse ? ((o = 0), (s = 1)) : ((o = 1), (s = 0)),
        i.buffers.stencil.setTest(!0),
        i.buffers.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE),
        i.buffers.stencil.setFunc(r.ALWAYS, o, 4294967295),
        i.buffers.stencil.setClear(s),
        i.buffers.stencil.setLocked(!0),
        t.setRenderTarget(n),
        this.clear && t.clear(),
        t.render(this.scene, this.camera),
        t.setRenderTarget(e),
        this.clear && t.clear(),
        t.render(this.scene, this.camera),
        i.buffers.color.setLocked(!1),
        i.buffers.depth.setLocked(!1),
        i.buffers.stencil.setLocked(!1),
        i.buffers.stencil.setFunc(r.EQUAL, 1, 4294967295),
        i.buffers.stencil.setOp(r.KEEP, r.KEEP, r.KEEP),
        i.buffers.stencil.setLocked(!0);
    }
  }
  class l extends s.w {
    constructor() {
      super(), (this.needsSwap = !1);
    }
    render(t) {
      t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
    }
  }
  class u {
    constructor(t, e) {
      if (((this.renderer = t), void 0 === e)) {
        const n = t.getSize(new r.FM8());
        (this._pixelRatio = t.getPixelRatio()),
          (this._width = n.width),
          (this._height = n.height),
          ((e = new r.dd2(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
          )).texture.name = "EffectComposer.rt1");
      } else (this._pixelRatio = 1), (this._width = e.width), (this._height = e.height);
      (this.renderTarget1 = e),
        (this.renderTarget2 = e.clone()),
        (this.renderTarget2.texture.name = "EffectComposer.rt2"),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2),
        (this.renderToScreen = !0),
        (this.passes = []),
        void 0 === i.C && console.error("THREE.EffectComposer relies on CopyShader"),
        void 0 === o.T && console.error("THREE.EffectComposer relies on ShaderPass"),
        (this.copyPass = new o.T(i.C)),
        (this.clock = new r.SUY());
    }
    swapBuffers() {
      const t = this.readBuffer;
      (this.readBuffer = this.writeBuffer), (this.writeBuffer = t);
    }
    addPass(t) {
      this.passes.push(t),
        t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    insertPass(t, e) {
      this.passes.splice(e, 0, t),
        t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    removePass(t) {
      const e = this.passes.indexOf(t);
      -1 !== e && this.passes.splice(e, 1);
    }
    isLastEnabledPass(t) {
      for (let e = t + 1; e < this.passes.length; e++) if (this.passes[e].enabled) return !1;
      return !0;
    }
    render(t) {
      void 0 === t && (t = this.clock.getDelta());
      const e = this.renderer.getRenderTarget();
      let n = !1;
      for (let e = 0, r = this.passes.length; e < r; e++) {
        const r = this.passes[e];
        if (!1 !== r.enabled) {
          if (
            ((r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(e)),
            r.render(this.renderer, this.writeBuffer, this.readBuffer, t, n),
            r.needsSwap)
          ) {
            if (n) {
              const e = this.renderer.getContext(),
                n = this.renderer.state.buffers.stencil;
              n.setFunc(e.NOTEQUAL, 1, 4294967295),
                this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t),
                n.setFunc(e.EQUAL, 1, 4294967295);
            }
            this.swapBuffers();
          }
          void 0 !== a && (r instanceof a ? (n = !0) : r instanceof l && (n = !1));
        }
      }
      this.renderer.setRenderTarget(e);
    }
    reset(t) {
      if (void 0 === t) {
        const e = this.renderer.getSize(new r.FM8());
        (this._pixelRatio = this.renderer.getPixelRatio()),
          (this._width = e.width),
          (this._height = e.height),
          (t = this.renderTarget1.clone()).setSize(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
          );
      }
      this.renderTarget1.dispose(),
        this.renderTarget2.dispose(),
        (this.renderTarget1 = t),
        (this.renderTarget2 = t.clone()),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2);
    }
    setSize(t, e) {
      (this._width = t), (this._height = e);
      const n = this._width * this._pixelRatio,
        r = this._height * this._pixelRatio;
      this.renderTarget1.setSize(n, r), this.renderTarget2.setSize(n, r);
      for (let t = 0; t < this.passes.length; t++) this.passes[t].setSize(n, r);
    }
    setPixelRatio(t) {
      (this._pixelRatio = t), this.setSize(this._width, this._height);
    }
  }
  new r.iKG(-1, 1, 1, -1, 0, 1);
  const c = new r.u9r();
  c.setAttribute("position", new r.a$l([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
    c.setAttribute("uv", new r.a$l([0, 2, 0, 0, 2, 0], 2));
};
