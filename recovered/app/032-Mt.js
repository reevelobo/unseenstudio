// source: 3329.js lines 4202-4349
class Mt {
    constructor({
      fragmentShader: e,
      uniforms: t = {},
      width: i = 32,
      height: n = 32,
      data: r = !1,
      count: a,
      filter: l,
      wrap: c,
      type: h,
      createTexture: u = !0,
      pingPong: d = !0,
      autoSwap: m = !0,
    }) {
      a
        ? ((this.width = (function (e) {
            const t = [4, 16, 64, 256, 1024, 2048, 4096, 8192, 16384, 32768, 65536, 131072, 262144],
              i = t.reduce((t, i) => (Math.abs(i - e) < Math.abs(t - e) ? i : t));
            return i < e ? Math.sqrt(t[t.indexOf(i) + 1]) : Math.sqrt(i);
          })(a)),
          (this.height = this.width),
          (this.count = a))
        : ((this.width = i), (this.height = n), (this.count = i * n)),
        (this.uniforms = t),
        (this.renderTargets = {}),
        (this.texture = null),
        (this.createTexture = u),
        (this.pingPong = d),
        (this.autoSwap = m),
        (this.filter = l || s.TyD),
        (this.wrap = c || s.uWy),
        (this.type = h || s.cLu),
        !1 !== o.Gl.renderer.autoClear && (o.Gl.renderer.autoClear = !1),
        (this.scene = new s.xsS()),
        (this.camera = new s.V1s()),
        (this.camera.position.z = 1),
        this.buildRenderTargets(),
        this.buildPlane(e),
        this.createTexture && this.buildBaseTexture(r),
        this.buildDebugPlane(),
        this.setFboUv(),
        this.render();
    }
    buildBaseTexture(e) {
      const t = 4 * this.count,
        i = new Float32Array(this.width * this.height * 4);
      if (e)
        for (let s = 0; s < t; s += 4)
          (i[s + 0] = e[s + 0]),
            (i[s + 1] = e[s + 1]),
            (i[s + 2] = e[s + 2]),
            (i[s + 3] = e[s + 3]);
      else
        for (let e = 0; e < t; e += 4)
          (i[e + 0] = 0), (i[e + 1] = 0), (i[e + 2] = 0), (i[e + 3] = 1);
      (this.baseTexture = new s.IEO(i, this.width, this.height, s.wk1, this.type)),
        (this.baseTexture.minFilter = this.filter),
        (this.baseTexture.magFilter = this.filter),
        (this.baseTexture.generateMipmaps = !1),
        (this.baseTexture.needsUpdate = !0),
        (this.uniforms.uBaseTexture.value = this.baseTexture),
        (this.uniforms.uTexture.value = this.baseTexture);
    }
    buildRenderTargets() {
      (this.renderTargets.a = new s.dd2(this.width, this.height, {
        minFilter: this.filter,
        magFilter: this.filter,
        wrapS: this.wrap,
        wrapT: this.wrap,
        generateMipmaps: !1,
        format: s.wk1,
        type: this.type,
        encoding: s.rnI,
        depthBuffer: !1,
        stencilBuffer: !1,
      })),
        (this.renderTargets.write = this.renderTargets.a),
        this.pingPong &&
          ((this.renderTargets.b = this.renderTargets.a.clone()),
          (this.renderTargets.read = this.renderTargets.b));
    }
    buildPlane(e) {
      Object.assign(this.uniforms, {
        uBaseTexture: { value: null },
        uTexture: { value: null },
        uTime: o.Gl.globalUniforms.u_time,
        uDelta: o.Gl.globalUniforms.u_delta,
        uResolution: { value: new s.FM8(this.width, this.height) },
        uCellSize: { value: new s.FM8(1 / this.width, 1 / this.height) },
      }),
        (this.plane = new s.Kj0(
          new s._12(2, 2),
          new s.jyz({ vertexShader: it, fragmentShader: e, uniforms: this.uniforms }),
        )),
        this.scene.add(this.plane);
    }
    buildDebugPlane() {
      this.debugPlane = new s.Kj0(new s._12(), new s.vBJ());
    }
    setFboUv() {
      (this.fboUv = {}), (this.fboUv.data = new Float32Array(2 * this.count));
      const e = 1 / this.width / 2,
        t = 1 / this.height / 2;
      for (let i = 0; i < this.count; i++) {
        const s = (i % this.width) / this.width + e,
          o = Math.floor(i / this.width) / this.height + t;
        (this.fboUv.data[2 * i + 0] = s), (this.fboUv.data[2 * i + 1] = o);
      }
      (this.fboUv.attribute = new s.TlE(this.fboUv.data, 2)),
        (this.fboUv.attributeInstanced = new s.lb7(this.fboUv.data, 2));
    }
    render() {
      const e = o.Gl.renderer.getRenderTarget();
      o.Gl.renderer.setRenderTarget(this.renderTargets.write),
        o.Gl.renderer.render(this.scene, this.camera),
        o.Gl.renderer.setRenderTarget(e),
        this.pingPong && this.autoSwap
          ? this.swap()
          : (this.texture = this.renderTargets.write.texture),
        (this.debugPlane.material.map = this.texture);
    }
    swap() {
      const e = this.renderTargets.write;
      (this.renderTargets.write = this.renderTargets.read),
        (this.renderTargets.read = e),
        (this.texture = this.renderTargets.read.texture);
    }
    update(e = !0) {
      e &&
        (this.pingPong
          ? (this.uniforms.uTexture.value = this.renderTargets.read.texture)
          : (this.uniforms.uTexture.value = this.renderTargets.write.texture)),
        this.render();
    }
    setSize(e, t) {
      this.renderTargets.a.setSize(e, t),
        this.renderTargets.b && this.renderTargets.b.setSize(e, t),
        this.uniforms.uResolution.value.set(e, t),
        this.uniforms.uCellSize.value.set(1 / e, 1 / t);
    }
    destroy() {
      this.renderTargets.a.dispose(),
        this.renderTargets.b && this.renderTargets.b.dispose(),
        this.uniforms.uTexture.value.dispose(),
        this.baseTexture && this.baseTexture.dispose();
    }
  }
