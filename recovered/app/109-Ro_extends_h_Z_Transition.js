// source: 3329.js lines 13686-13863
class Ro extends h.Z.Transition {
    in({ to: e, trigger: t, done: i }) {
      i();
    }
    out({ from: e, trigger: t, done: i }) {
      if (
        ((o.Highway.cached = o.Highway.cache.has(o.Highway.location.href)),
        "homeContact" === e.dataset.routerView &&
          (v.ZP.to(o.HomeContact.tweenParams, {
            cameraPathProgress: 0,
            duration: 3,
            ease: "power4.inOut",
          }),
          o.Audio.play({ key: "audio.contact_swoosh" }),
          o.HomeContact.showContact().then(() => {
            e.parentNode.removeChild(e), i();
          })),
        "projects" === e.dataset.routerView &&
          ((o.HomeContact.transitionPass.uniforms.u_fromScene.value =
            o.HomeContact.savePass.renderTarget.texture),
          (o.HomeContact.transitionPass.uniforms.u_toScene.value =
            o.ProjectMenu.savePass.renderTarget.texture),
          o.HomeContact.enable(),
          (o.HomeContact.isHome = !1),
          (o.HomeContact.tweenParams.cameraPathProgress = 0),
          v.ZP.timeline({
            defaults: { duration: 3, ease: "expo.inOut" },
            onStart: () => {
              (o.HomeContact.savePass.enabled = !0),
                (o.HomeContact.transitionPass.enabled = !0),
                (o.ProjectMenu.savePass.enabled = !0);
            },
            onComplete: () => {
              (o.HomeContact.savePass.enabled = !1),
                (o.HomeContact.transitionPass.enabled = !1),
                (o.ProjectMenu.savePass.enabled = !1),
                (o.ProjectMenu.renderPass.enabled = !1),
                e.parentNode.removeChild(e),
                i();
            },
          })
            .fromTo(o.HomeContact.transitionPass.uniforms.u_progress, { value: 1 }, { value: 0 }, 0)
            .fromTo(
              o.HomeContact.tweenParams,
              { cameraYOffset: (o.window.h / 2) * -5e-5 },
              { cameraYOffset: 0 },
              "<",
            )
            .to(o.ProjectMenu.tweenParams, { cameraYOffset: 2 * o.window.h }, "<")
            .to(".js-project-filters", { y: "240vh", autoAlpha: 0, duration: 3 }, "<")
            .to(".js-project-grid-cta", { y: "240vh", autoAlpha: 0, duration: 3 }, "<")
            .call(
              () => {
                o.HomeContact.showContact(!0);
              },
              null,
              1,
            )
            .call(
              () => {
                o.Audio.play({ key: "audio.new_water_projects", isInteraction: !0 }),
                  o.Audio.filterTo({
                    key: "audio.backing",
                    duration: 1800,
                    type: "lowpass",
                    to: { frequency: 2e4 },
                    from: { frequency: 160 },
                  });
              },
              [],
              0.6,
            )),
        "world" === e.dataset.routerView &&
          (o.HomeContact.enable(),
          (o.HomeContact.isHome = !1),
          (o.HomeContact.tweenParams.cameraPathProgress = 0),
          (o.HomeContact.savePass.enabled = !0),
          (o.World.transitionPass.uniforms.u_toScene.value =
            o.HomeContact.savePass.renderTarget.texture),
          o.Audio.play({ key: "audio.backing", speed: 0.7, fade: { from: 0, to: 1, duration: 4 } }),
          o.Audio.lerpSpeed("audio.backing", 1, 2e3),
          v.ZP.fromTo(
            o.HomeContact.options,
            { cameraTranslateZ: -0.09 },
            { cameraTranslateZ: 0, duration: 2.5, ease: "power2.inOut" },
          ),
          v.ZP.delayedCall(0.8, () => {
            document.body.classList.remove("dark"), o.HomeContact.showContact(!0);
          }),
          o.World.out().then(() => {
            e.parentNode.removeChild(e), i(), (o.HomeContact.savePass.enabled = !1);
          })),
        "project" === e.dataset.routerView)
      ) {
        o.Project.transitioning = !0;
        const t = o.Project.camera.position.y,
          s = o.Gl.scene.fog.near,
          n = o.Gl.scene.fog.far;
        (o.HomeContact.transitionPass.uniforms.u_fromScene.value =
          o.HomeContact.savePass.renderTarget.texture),
          (o.HomeContact.transitionPass.uniforms.u_toScene.value = null),
          o.HomeContact.enable(),
          (o.HomeContact.isHome = !1),
          (o.HomeContact.tweenParams.cameraPathProgress = 0),
          v.ZP.timeline({
            defaults: { duration: 1.5, ease: "power4.inOut" },
            onComplete: () => {
              (o.HomeContact.savePass.enabled = !1),
                (o.HomeContact.transitionPass.enabled = !1),
                (o.Project.renderPass.enabled = !1),
                v.ZP.set(o.ASScroll.containerElement, {
                  clearProps: "transform,opacity,visibility",
                }),
                (o.Project.camera.position.y = t),
                (o.Gl.scene.fog.near = s),
                (o.Gl.scene.fog.far = n),
                (o.Gl.globalUniforms.fogNear.value = s),
                (o.Gl.globalUniforms.fogFar.value = n),
                e.parentNode.removeChild(e),
                i();
            },
          })
            .to(o.Project.camera.position, { y: "+=" + o.window.h }, 0)
            .to(
              [o.ASScroll.containerElement, o.Project.dom.headerClone],
              { y: "+=" + o.window.h },
              0,
            )
            .to(
              [o.ASScroll.containerElement, o.Project.dom.headerClone],
              { autoAlpha: 0, duration: 1 },
              "<",
            )
            .to(o.Gl.scene.fog, { near: "-=1000", far: "-=1000" }, "<")
            .to([o.Gl.globalUniforms.fogNear, o.Gl.globalUniforms.fogFar], { value: "-=1000" }, "<")
            .call(
              () => {
                (o.HomeContact.savePass.enabled = !0), (o.HomeContact.transitionPass.enabled = !0);
              },
              null,
              ">-0.5",
            )
            .fromTo(
              o.HomeContact.transitionPass.uniforms.u_progress,
              { value: 1 },
              { value: 0, ease: "power4.out" },
              "<",
            )
            .fromTo(
              o.HomeContact.tweenParams,
              { cameraYOffset: (o.window.h / 2) * -5e-5 },
              { cameraYOffset: 0, ease: "power4.out" },
              "<",
            )
            .call(
              () => {
                o.HomeContact.showContact(!0);
              },
              null,
              1,
            )
            .call(
              () => {
                o.Audio.play({ key: "audio.new_water_projects", isInteraction: !0 }),
                  o.Audio.filterTo({
                    key: "audio.backing",
                    duration: 1800,
                    type: "lowpass",
                    to: { frequency: 2e4 },
                    from: { frequency: 160 },
                  });
              },
              [],
              0.6,
            );
      }
    }
  }
