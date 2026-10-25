// source: 3329.js lines 6304-6335
class mi extends Qt {
    constructor(e) {
      let t;
      if (
        (super({ domEl: e.domEl, name: e.name, assetType: "image" }),
        e.domEl instanceof HTMLVideoElement)
      )
        t = new s.fO1(e.domEl);
      else {
        const i = new Image();
        (i.crossOrigin = ""),
          (t = new s.xEZ(i)),
          i.addEventListener(
            "load",
            () => {
              (t.needsUpdate = !0), o.Gl.renderer.initTexture(t);
            },
            { once: !0 },
          ),
          (i.src = e.domEl.src);
      }
      o.isIOS && ((t.minFilter = s.wem), (t.generateMipmaps = !1), (t.needsUpdate = !0));
      const i = di.clone();
      (i.uniforms.u_texture.value = t),
        (i.uniforms.u_resolution = o.Gl.globalUniforms.u_resolution),
        (this.item = new s.Kj0(ui, i)),
        (this.item.material.uniforms.fogNear = o.Gl.globalUniforms.fogNear),
        (this.item.material.uniforms.fogFar = o.Gl.globalUniforms.fogFar),
        (this.item.material.uniforms.fogColor = o.Gl.globalUniforms.fogColor),
        this.add(this.item);
    }
  }
