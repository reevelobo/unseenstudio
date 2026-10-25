// source: 3329.js lines 7817-7848
var qi = i(4458);

class Vi extends s.Kj0 {
    constructor(e, t) {
      super(),
        (this.options = t),
        (this.assetType = this.options.type),
        (this.geometry = new s._12(1, 1)),
        (this.material = e.clone()),
        this.options.position && this.position.copy(this.options.position),
        (this.offsetPosition = new s.Pa4()),
        (this.name = this.options.title),
        (this.renderOrder = 1);
    }
    updateTexture(e) {
      const t = {
          w: "image" === this.assetType ? this.options.image_size[0] : e.image.videoWidth,
          h: "image" === this.assetType ? this.options.image_size[1] : e.image.videoHeight,
        },
        i = (function (e, t, i, s) {
          const o = Math.min(i / e, s / t);
          return { width: e * o, height: t * o };
        })(t.w, t.h, 550, 550);
      (this.material.uniforms.u_texture.value = e),
        (this.material.uniforms.u_textureSize.value = [t.w, t.h]),
        (this.material.uniforms.u_meshSize.value = [i.width, i.height]),
        (this.geometry = new s._12(i.width, i.height));
      const o = s.M8C.randFloat(0.6, 0.9);
      this.scale.set(o, o, 1),
        (this.originalScale = this.scale.clone()),
        this.geometry.computeBoundingBox();
    }
  }
