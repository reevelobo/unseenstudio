// source: 3329.js lines 5313-5407
class Qt extends s.ZAu {
    constructor(e) {
      super(),
        (this.options = Xt({ name: "", domEl: null, assetType: null }, e)),
        this.options.item && ((this.item = this.options.item), this.add(this.item)),
        (this.name = this.options.name),
        (this.domEl = this.options.domEl),
        (this.domEl._webGLItem = this),
        (this.assetType = this.options.assetType),
        (this.bbox = new s.ZzF()),
        (this.pixelScale = new s.FM8()),
        (this.originalPosition = new s.Pa4()),
        (this.originalRotation = new s.Pa4()),
        (this.updatePosition = !0),
        (this.visible = !1),
        (this.animateProps = !1);
    }
    calcPixelScale() {
      this.bbox.setFromObject(this.item),
        this.pixelScale.set(-this.bbox.min.x + this.bbox.max.x, -this.bbox.min.y + this.bbox.max.y);
    }
    syncDomSize() {
      (this.widthPx = this.domEl.clientWidth),
        (this.heightPx = this.domEl.clientHeight),
        this.item.scale.set(this.widthPx, this.heightPx, 1),
        "image" === this.assetType &&
          (this.item.material.uniforms.u_size &&
            (this.item.material.uniforms.u_size.value = [this.widthPx, this.heightPx]),
          this.item.material.uniforms.u_imageSize &&
            (this.item.material.uniforms.u_imageSize.value = [
              this.domEl.naturalWidth,
              this.domEl.naturalHeight,
            ]));
    }
    build() {
      "image" === this.assetType &&
        o.TaskScheduler.enqueueTask(() => {
          (this.item.material.uniforms.u_texture.value.needsUpdate = !0),
            o.Gl.renderer.initTexture(this.item.material.uniforms.u_texture.value);
        });
    }
    mapAnimateProps() {
      if (this.domEl._glProps) {
        this.animateProps = Xt({}, this.domEl._glProps);
        for (const e in this.animateProps)
          if (((this.animateProps[e] = {}), "uniforms" === e))
            for (const t in this.domEl._glProps.uniforms)
              (this.animateProps[e][t] = {}),
                (this.animateProps[e][t].target = this.item.material.uniforms[t]),
                (this.animateProps[e][t].property = "value");
          else {
            const t = e.split(".");
            (this.animateProps[e].target = t.length > 1 ? this.item[t[0]] : this.item),
              (this.animateProps[e].property = t[1] || t[0]);
          }
      }
    }
    animate(e, t) {
      const i = o.Dom2Webgl.axis;
      if (
        this.updatePosition &&
        ((this.position[i] = o.Dom2Webgl.operations[o.Dom2Webgl.operator](
          this.originalPosition[i],
          e,
        )),
        this.animateProps)
      ) {
        for (const t in this.animateProps)
          if ("uniforms" !== t)
            t === "position." + i
              ? (this.position[i] = o.Dom2Webgl.operations[o.Dom2Webgl.operator](
                  this.originalPosition[i],
                  e,
                  this.domEl._glProps[t],
                ))
              : (this.animateProps[t].target[this.animateProps[t].property] =
                  this.domEl._glProps[t]);
          else
            for (const e in this.animateProps[t])
              this.animateProps[t][e].target[this.animateProps[t][e].property] =
                this.domEl._glProps[t][e];
        this.item.material &&
          this.item.material.uniforms &&
          this.item.material.uniforms.u_time &&
          (this.item.material.uniforms.u_time.value = t),
          this.item.material &&
            this.item.material.uniforms &&
            this.item.material.uniforms.u_scrollPos &&
            (this.item.material.uniforms.u_scrollPos.value = e);
      }
    }
    dispose() {
      this.domEl._webGLItem = null;
    }
  }
