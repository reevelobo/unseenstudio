// source: 3329.js lines 13356-13410
class Lo extends h.Z.Transition {
    in({ from: e, to: t, trigger: i, done: s }) {
      this.usingLoader
        ? o.AssetLoader.loaded.then(() => {
            (o.World.renderPass.enabled = !0), s(), o.World.playIntro(), o.PageLoader.hide();
          })
        : s();
    }
    out({ from: e, trigger: t, done: i }) {
      (o.Highway.cached = o.Highway.cache.has(o.Highway.location.href)),
        l.ZP.timeline()
          .call(() => {
            o.Audio.fadeToStop({ key: "audio.backing", duration: 2 }),
              o.Audio.lerpSpeed("audio.backing", 0.5, 2e3),
              "project" !== e.dataset.routerView && o.Audio.play({ key: "audio.world_static" });
          })
          .call(
            () => {
              o.Audio.play({ key: "audio.world-loop", fade: { from: 0, to: 1, duration: 3 } });
            },
            [],
            1,
          ),
        "project" === e.dataset.routerView || "projects" === e.dataset.routerView
          ? ((this.usingLoader = !0),
            o.PageLoader.show().then(() => {
              e.parentNode.removeChild(e), i();
            }))
          : ("homeContact" === e.dataset.routerView &&
              ((o.HomeContact.savePass.enabled = !0),
              (o.World.transitionPass.uniforms.u_fromScene.value =
                o.World.savePass.renderTarget.texture),
              (o.World.transitionPass.uniforms.u_toScene.value =
                o.HomeContact.savePass.renderTarget.texture),
              l.ZP.to(o.HomeContact.options, {
                cameraTranslateZ: -0.09,
                duration: 2.5,
                ease: "power2.inOut",
              })),
            "projects" === e.dataset.routerView &&
              ((o.ProjectMenu.combinedSavePass.enabled = !0),
              (o.World.transitionPass.uniforms.u_fromScene.value =
                o.World.savePass.renderTarget.texture),
              (o.World.transitionPass.uniforms.u_toScene.value =
                o.ProjectMenu.combinedSavePass.renderTarget.texture),
              l.ZP.to(o.ProjectMenu.tweenParams, {
                cameraZOffset: -1e3,
                duration: 2.5,
                ease: "power2.inOut",
              })),
            o.World.in().then(() => {
              e.parentNode.removeChild(e), i();
            }));
    }
  }
