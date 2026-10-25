// source: 3329.js lines 14217-14368
class Do extends h.Z.Transition {
    in({ from: e, to: t, trigger: i, done: s }) {
      if ((o.ASScroll.scrollTo(0), (o.ASScroll.currentPos = 0), o.projectToProjectTransition)) {
        function r() {
          (this.title.visible = !1),
            (this.model.visible = !1),
            (this.transitionPlane.visible = !1),
            Fo(this.title),
            Fo(this.model),
            Fo(this.transitionPlane),
            n.off("firstObservation", a);
        }
        o.projectToProjectTransition = !1;
        const a = r.bind(this);
        n.on("firstObservation", a),
          o.Highway.To.projectBuilt.then(() => {
            clearTimeout(this.showLoaderTimeout),
              this.loaderVisible &&
                (o.NakedLoader.hide(!0),
                v.ZP.to(o.Gl.fluidPass.uniforms.uOpacity, { value: 0.03 })),
              s();
          });
      } else
        o.AssetLoader.loaded.then(() => {
          o.PageLoader.hide().then(() => {
            s();
          });
        });
    }
    out({ from: e, trigger: t, done: i }) {
      if (o.Project.transitioning)
        (this.loaderVisible = !1),
          o.Dom2Webgl.resourceTracker.untrack(o.Project.nextModel),
          o.Dom2Webgl.resourceTracker.untrack(o.Project.nextTitle),
          o.Dom2Webgl.resourceTracker.untrack(o.Project.transitionPlane),
          (this.title = o.Project.nextTitle),
          (this.model = o.Project.nextModel),
          (this.transitionPlane = o.Project.transitionPlane),
          (this.nextBackgroundColorGl = o.Project.nextBackgroundColorGl),
          (this.keepScrollingEl = o.Project.keepScrolling.domEl),
          v.ZP.timeline({
            defaults: { duration: 0.7, ease: "power3.inOut" },
            onComplete: () => {
              (this.title.updatePosition = !1),
                (this.model.updatePosition = !1),
                (this.transitionPlane.updatePosition = !1),
                e.parentNode.removeChild(e),
                i();
            },
          })
            .to(
              [
                o.Project.transitionPlane.item.material.uniforms.u_progress,
                o.Project.keepScrolling.item.material.uniforms.u_progress,
                o.Project.footerNext.item.material.uniforms.u_progress,
                o.Project.nextTitle.item.material.uniforms.u_progress,
                o.Project.nextModel.item.children[0].material.uniforms.uTransitionProgress,
                o.Project.scrollProgress.item.material.uniforms.u_progress,
              ],
              { value: 1 },
              0,
            )
            .to(
              [
                o.Project.transitionPlane.item.material.uniforms.u_adjust,
                o.Project.keepScrolling.item.material.uniforms.u_adjust,
                o.Project.footerNext.item.material.uniforms.u_adjust,
                o.Project.nextTitle.item.material.uniforms.u_adjust,
                o.Project.scrollProgress.item.material.uniforms.u_adjust,
                o.Project.transitionPlane.item.material.uniforms.u_velo,
                o.Project.keepScrolling.item.material.uniforms.u_velo,
                o.Project.footerNext.item.material.uniforms.u_velo,
                o.Project.nextTitle.item.material.uniforms.u_velo,
                o.Project.scrollProgress.item.material.uniforms.u_velo,
              ],
              { value: 0 },
              0,
            )
            .to(o.Project.footerContentTween, { progress: 1 }, 0)
            .to(
              o.Project.keepScrolling.glyphPositions,
              {
                minY: "+=" + 1.1 * o.Project.keepScrolling.fontSize,
                maxY: "+=" + 1.1 * o.Project.keepScrolling.fontSize,
                stagger: 0.03,
                onUpdate: () => {
                  o.Project.keepScrolling.updateGlyphPositions();
                },
              },
              0,
            )
            .to(o.Project.scrollProgress.scale, { x: 0 }, 0)
            .to(
              o.Gl.globalUniforms.fogColor.value,
              {
                r: o.Project.nextBackgroundColorGl.r,
                g: o.Project.nextBackgroundColorGl.g,
                b: o.Project.nextBackgroundColorGl.b,
              },
              0,
            )
            .call(
              () => {
                this.showLoaderTimeout = setTimeout(() => {
                  this.loaderVisible = !0;
                  const e = this.nextBackgroundColorGl.getHexString();
                  v.ZP.set(o.body, { backgroundColor: "#" + e }),
                    (o.Gl.fluidPass.uniforms.uOpacity.value = 0),
                    (this.transitionPlane.visible = !1),
                    o.NakedLoader.show(e, !0, this.keepScrollingEl);
                }, 500);
              },
              null,
              0.5,
            )
            .call(
              () => {
                "1" === f(".js-footer").dataset.nextLightMode
                  ? document.body.classList.add("dark")
                  : document.body.classList.remove("dark");
              },
              null,
              0.3,
            );
      else {
        const t = o.Project.camera.position.z;
        v.ZP.timeline({
          defaults: { duration: 1.5, ease: "power4.inOut" },
          onComplete: () => {
            v.ZP.set(o.ASScroll.containerElement, { clearProps: "transform,opacity,visibility" }),
              (o.Project.camera.position.z = t),
              e.parentNode.removeChild(e),
              i();
          },
        })
          .to(o.Project.camera.position, { z: 2.1 * o.Project.camera.position.z }, 0)
          .to([o.ASScroll.containerElement, o.Project.dom.headerClone], { scale: 0.4 }, "<")
          .to(
            [o.ASScroll.containerElement, o.Project.dom.headerClone],
            { autoAlpha: 0, duration: 1 },
            "<",
          )
          .call(
            () => {
              o.PageLoader.show();
            },
            null,
            0.2,
          );
      }
    }
  }
