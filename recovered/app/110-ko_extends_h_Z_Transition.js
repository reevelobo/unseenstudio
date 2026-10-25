// source: 3329.js lines 13864-14049
class ko extends h.Z.Transition {
    in({ to: e, trigger: t, done: i }) {
      this.fromProject && (o.isTouch || o.Gl.fluidSim.enable()),
        this.usingLoader
          ? o.AssetLoader.loaded.then(() => {
              o.PageLoader.hide(1).then(() => {
                i();
              });
            })
          : i();
    }
    out({ from: e, trigger: t, done: i }) {
      if (
        ((o.Highway.cached = o.Highway.cache.has(o.Highway.location.href)),
        (this.fromProject = !1),
        (this.usingLoader = !1),
        "homeContact" === e.dataset.routerView &&
          ((o.HomeContact.transitionPass.uniforms.u_fromScene.value =
            o.HomeContact.savePass.renderTarget.texture),
          (o.HomeContact.transitionPass.uniforms.u_toScene.value =
            o.ProjectMenu.savePass.renderTarget.texture),
          (o.ProjectMenu.hasAnimatedIn = !0),
          (o.ProjectMenu.allowControl = !1),
          o.Gl.globalUniforms.fogColor.value.copy(o.ProjectMenu.scene.fog.color),
          (o.Gl.globalUniforms.fogNear.value = o.ProjectMenu.scene.fog.near),
          (o.Gl.globalUniforms.fogFar.value = o.ProjectMenu.scene.fog.far),
          o.isTouch || o.Gl.fluidSim.enable(),
          o.ProjectMenu.addEvents(),
          v.ZP.timeline({
            defaults: { duration: 3, ease: "power4.inOut" },
            onStart: () => {
              (o.HomeContact.savePass.enabled = !0),
                (o.HomeContact.transitionPass.enabled = !0),
                (o.ProjectMenu.renderPass.enabled = !0),
                (o.ProjectMenu.savePass.enabled = !0),
                o.ProjectMenu.addPreSceneEvents();
            },
            onComplete: () => {
              (o.HomeContact.savePass.enabled = !1),
                (o.HomeContact.transitionPass.enabled = !1),
                (o.ProjectMenu.savePass.enabled = !1),
                (o.ProjectMenu.allowControl = !0),
                e.parentNode.removeChild(e),
                i();
            },
          })
            .fromTo(o.HomeContact.transitionPass.uniforms.u_progress, { value: 0 }, { value: 1 }, 0)
            .fromTo(
              o.HomeContact.tweenParams,
              { cameraYOffset: 0 },
              { cameraYOffset: (o.window.h / 2) * -5e-5 },
              "<",
            )
            .fromTo(
              o.ProjectMenu.tweenParams,
              { cameraYOffset: 2 * o.window.h },
              { cameraYOffset: 0 },
              "<",
            )
            .fromTo(
              ".js-project-filters",
              { y: "200vh", autoAlpha: 0 },
              { y: 0, autoAlpha: 1 },
              "<",
            )
            .call(
              () => {
                o.Audio.play({ key: "audio.new_water_projects", isInteraction: !0 }),
                  o.Audio.filterTo({
                    key: "audio.backing",
                    duration: 1800,
                    type: "lowpass",
                    from: { frequency: 14e3 },
                    to: { frequency: 160 },
                  });
              },
              [],
              0.6,
            )),
        "world" === e.dataset.routerView &&
          ((o.ProjectMenu.renderPass.enabled = !0),
          o.ProjectMenu.addPreSceneEvents(),
          (o.ProjectMenu.hasAnimatedIn = !0),
          (o.ProjectMenu.allowControl = !1),
          o.Gl.globalUniforms.fogColor.value.copy(o.ProjectMenu.scene.fog.color),
          (o.Gl.globalUniforms.fogNear.value = o.ProjectMenu.scene.fog.near),
          (o.Gl.globalUniforms.fogFar.value = o.ProjectMenu.scene.fog.far),
          o.isTouch || o.Gl.fluidSim.enable(),
          o.ProjectMenu.addEvents(),
          (o.ProjectMenu.savePass.enabled = !0),
          (o.World.transitionPass.uniforms.u_toScene.value =
            o.ProjectMenu.savePass.renderTarget.texture),
          v.ZP.fromTo(
            o.ProjectMenu.tweenParams,
            { cameraZOffset: -1e3 },
            { cameraZOffset: 0, duration: 2.5, ease: "power2.inOut" },
          ),
          o.World.out().then(() => {
            e.parentNode.removeChild(e),
              o.Audio.isPlaying("audio.backing") ||
                (o.Audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } }),
                o.Audio.filterTo({
                  key: "audio.backing",
                  duration: 1,
                  type: "lowpass",
                  from: { frequency: 14e3 },
                  to: { frequency: 160 },
                })),
              i(),
              (o.ProjectMenu.savePass.enabled = !1),
              (o.ProjectMenu.allowControl = !0);
          })),
        "project" === e.dataset.routerView)
      ) {
        (this.fromProject = !0),
          (o.ProjectMenu.hasAnimatedIn = !0),
          (o.ProjectMenu.renderPass.enabled = !0),
          (o.ProjectMenu.savePass.enabled = !0),
          (o.ProjectMenu.transitionPass.enabled = !0),
          o.ProjectMenu.addPreSceneEvents(),
          (o.ProjectMenu.allowControl = !1),
          o.ProjectMenu.transitionPass.uniforms.u_bgColor.value.copy(o.Project.backgroundColorGl),
          (o.Project.transitioning = !0),
          o.ProjectMenu.addEvents();
        const t = o.Project.camera.position.x;
        v.ZP.timeline({
          defaults: { duration: 1.5, ease: "power4.inOut" },
          onComplete: () => {
            v.ZP.set(o.ASScroll.containerElement, { clearProps: "transform,opacity,visibility" }),
              (o.Project.camera.position.x = t),
              (o.ProjectMenu.allowControl = !0),
              (o.ProjectMenu.transitionPass.enabled = !1),
              e.parentNode.removeChild(e),
              i();
          },
        })
          .to(o.Project.camera.position, { x: 0.25 * -o.window.w }, 0)
          .to(
            [o.ASScroll.containerElement, o.Project.dom.headerClone],
            { x: 0.25 * o.window.w },
            "<",
          )
          .to(
            o.Gl.fluidPass.uniforms.uOpacity,
            { value: 0, duration: 0.5, ease: "power2.out" },
            "<",
          )
          .to(
            [o.ASScroll.containerElement, o.Project.dom.headerClone],
            { autoAlpha: 0, duration: 1 },
            "<0.17",
          )
          .to(o.Project.scene.fog, { near: "-=1000", far: "-=1000", duration: 1 }, "<")
          .to(o.Gl.globalUniforms.fogNear, { value: "-=1000", duration: 1 }, "<")
          .to(o.Gl.globalUniforms.fogFar, { value: "-=1000", duration: 1 }, "<")
          .call(
            () => {
              (o.Project.renderPass.enabled = !1),
                o.Gl.globalUniforms.fogColor.value.copy(o.ProjectMenu.scene.fog.color),
                (o.Gl.globalUniforms.fogNear.value = o.ProjectMenu.scene.fog.near),
                (o.Gl.globalUniforms.fogFar.value = o.ProjectMenu.scene.fog.far);
            },
            null,
            ">",
          )
          .fromTo(
            o.ProjectMenu.tweenParams,
            { cameraXOffset: 1400 },
            { cameraXOffset: 0, duration: 2 },
            ">-0.05",
          )
          .fromTo(
            ".js-project-filters",
            { x: "-100vw", autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 2 },
            "<",
          )
          .fromTo(
            o.ProjectMenu.transitionPass.uniforms.u_progress,
            { value: 1 },
            { value: 0, duration: 1.7 },
            "<",
          );
      }
    }
  }
