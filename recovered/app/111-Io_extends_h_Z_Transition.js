// source: 3329.js lines 14050-14199
class Io extends h.Z.Transition {
    in({ from: e, to: t, trigger: i, done: s }) {
      const r = function () {
        Promise.all([
          o.AssetLoader.loaded,
          o.TextLoader.loaded,
          o.TaskScheduler.queueFinished,
          o.Highway.To.projectBuilt,
        ]).then(() => {
          (this.loaded = !0),
            this.outTimeline.then(() => {
              clearTimeout(this.showLoaderTimeout),
                this.loaderVisible
                  ? ((o.ProjectMenu.transitionPass.enabled = !1),
                    (o.ProjectMenu.transitionPass.clear = !1),
                    (o.ProjectMenu.transitionPass.uniforms.u_opacity.value = 1),
                    o.NakedLoader.hide())
                  : o.ProjectMenu.destroy(),
                o.Project.resume(),
                v.ZP.timeline({
                  onComplete: () => {
                    (o.ProjectMenu.options.cameraMovementMultiplier = 1), s();
                  },
                })
                  .from(
                    o.Project.camera.position,
                    { x: 0.25 * -o.window.w, ease: "power2.out", duration: 1 },
                    "<",
                  )
                  .from(
                    [o.ASScroll.containerElement, o.Project.dom.headerClone],
                    {
                      x: 0.25 * o.window.w,
                      ease: "power2.out",
                      duration: 1,
                      clearProps: "transform",
                    },
                    "<",
                  )
                  .from(
                    [o.ASScroll.containerElement, o.Project.dom.headerClone],
                    { autoAlpha: 0, duration: 0.8, ease: "power2.out" },
                    "<",
                  )
                  .fromTo(
                    o.Project.scene.fog,
                    { near: "-=1000", far: "-=1000" },
                    {
                      near: o.Project.scene.fog.origVals.near,
                      far: o.Project.scene.fog.origVals.far,
                      duration: 0.8,
                    },
                    "<",
                  )
                  .fromTo(
                    o.Gl.globalUniforms.fogNear,
                    { value: "-=1000" },
                    { value: o.Project.scene.fog.origVals.near, duration: 0.8 },
                    "<",
                  )
                  .fromTo(
                    o.Gl.globalUniforms.fogFar,
                    { value: "-=1000" },
                    { value: o.Project.scene.fog.origVals.far, duration: 0.8 },
                    "<",
                  )
                  .call(
                    () => {
                      o.Project.introTimeline.play(),
                        (o.Highway.From.isTransitioningToProject = !1);
                    },
                    null,
                    "<",
                  );
            });
        }),
          n.off("firstObservation", r);
      }.bind(this);
      n.on("firstObservation", r);
    }
    out({ from: e, trigger: t, done: i }) {
      var s;
      let n;
      (o.Highway.From.isTransitioningToProject = !0),
        (this.loaded = !1),
        (this.loaderVisible = !1),
        (o.ProjectMenu.transitionPass.enabled = !0),
        o.ProjectMenu.transitionPass.uniforms.u_bgColor.value.set(
          o.ProjectMenu.toProjectTransitionData.bgColor,
        ),
        "projects" !== e.dataset.routerView &&
          o.Audio.isPlaying("audio.backing") &&
          o.Audio.filterTo({
            key: "audio.backing",
            duration: 1,
            type: "lowpass",
            from: { frequency: 14e3 },
            to: { frequency: 160 },
          }),
        null === (s = o.ProjectMenu.inTimeline) || void 0 === s || s.clear(),
        (o.ProjectMenu.allowControl = !1),
        o.ProjectMenu.toProjectTransitionData.bgColor &&
          ((n = o.ProjectMenu.toProjectTransitionData.bgColor.replace("#", "")),
          v.ZP.set(o.body, { backgroundColor: "#" + n }),
          o.ProjectMenu.transitionPass.uniforms.u_bgColor.value.set("#" + n)),
        (this.outTimeline = v.ZP.timeline({
          defaults: { duration: 2, ease: "power4.inOut" },
          onComplete: () => {
            this.showLoaderTimeout = setTimeout(() => {
              (this.loaderVisible = !0),
                n || (n = o.ProjectMenu.scene.background.getHexString()),
                v.ZP.set(o.body, { backgroundColor: "#" + n }),
                o.ProjectMenu.destroy(),
                (o.ProjectMenu.transitionPass.enabled = !0),
                (o.ProjectMenu.transitionPass.clear = !0),
                (o.ProjectMenu.transitionPass.uniforms.u_opacity.value = 0),
                o.NakedLoader.show(n);
            }, 500);
          },
        })
          .to(o.ProjectMenu.tweenParams, { cameraXOffset: 1400 }, "<")
          .to(".js-project-filters", { x: "-100%", autoAlpha: 0 }, "<")
          .to(".js-project-grid-cta", { x: "-100%", autoAlpha: 0 }, "<")
          .fromTo(
            o.ProjectMenu.transitionPass.uniforms.u_progress,
            { value: 0 },
            { value: 1, duration: 1.7 },
            "<",
          )
          .to(o.ProjectMenu.tweenParams, { velocity: 0, duration: 0.5 }, "<")
          .to(o.Gl.screenFxPass.uniforms.u_noiseOnly, { value: 1, duration: 1 }, "<")
          .call(
            () => {
              o.ProjectMenu.toProjectTransitionData.lightMode &&
                (o.ProjectMenu.toProjectTransitionData.lightMode
                  ? o.body.classList.add("dark")
                  : o.body.classList.remove("dark"));
            },
            null,
            0.8,
          )
          .call(
            () => {
              e.parentNode.removeChild(e), i();
            },
            null,
            1.2,
          ));
    }
  }
