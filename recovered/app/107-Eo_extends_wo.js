// source: 3329.js lines 13411-13518
class Eo extends wo {
    onFirstLoad() {
      super.onFirstLoad(),
        o.AssetLoader.loaded.then(() => {
          o.PageLoader.hiddenPromise.then(() => {
            o.HomeContact.isHome
              ? o.HomeContact.showHome().pause().progress(1)
              : o.HomeContact.showContact().pause().progress(1),
              v.ZP.fromTo(
                o.HomeContact.options,
                { cameraTranslateZ: 0.05 },
                { cameraTranslateZ: 0, duration: 2, ease: "power4.out" },
              ),
              o.urlParams.has("homedemo") ||
                v.ZP.to(o.HomeContact.homeTextMesh.material.uniforms.uProgress, {
                  value: 1,
                  duration: 4,
                  ease: "power4.out",
                  onStart: () => {
                    o.HomeContact.textFluidSim.tweenMousePos(
                      { x: 0, y: 1 },
                      { x: 1, y: 0 },
                      4,
                      "power4.out",
                    );
                  },
                }),
              o.urlParams.has("homedemo") &&
                (v.ZP.to(o.HomeContact.tweenParams, {
                  cameraPathProgress: 1,
                  duration: 3,
                  ease: "power4.inOut",
                  delay: 5,
                }),
                v.ZP.to(
                  o.HomeContact.homeTextMesh.material.uniforms.uOpacity,
                  { value: 1, duration: 1, ease: "power2.out" },
                  6.6,
                ),
                v.ZP.to(o.HomeContact.homeTextMesh.material.uniforms.uProgress, {
                  value: 1,
                  duration: 4,
                  ease: "power4.out",
                  onStart: () => {
                    o.HomeContact.textFluidSim.tweenMousePos(
                      { x: 0, y: 1 },
                      { x: 1, y: 0 },
                      4,
                      "power4.out",
                    );
                  },
                  delay: 6.6,
                }),
                v.ZP.fromTo(
                  o.HomeContact.dom.viewProjectsBtn,
                  { autoAlpha: 0 },
                  {
                    autoAlpha: 1,
                    ease: "power2.out",
                    onComplete: () => {
                      this.renderCss = !0;
                    },
                    delay: 7.3,
                  },
                ));
          });
        });
    }
    onEnter() {
      (o.HomeContact.firstLoad = o.Highway.firstLoad),
        o.PageLoader.hiddenPromise.then(() => {
          o.Audio.isPlaying("audio.backing") ||
            o.Audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } });
        }),
        super.onEnter(),
        o.AssetLoader.loaded.then(() => {
          ("homeContact" === o.Highway.From.properties.slug &&
            o.Highway.To &&
            "homeContact" === o.Highway.To.properties.slug) ||
            (v.ZP.to(o.Gl.cssRenderer.domElement, {
              autoAlpha: 1,
              duration: 0.5,
              ease: "power2.out",
            }),
            "notFound" === o.Highway.From.properties.slug &&
              (o.HomeContact.enable(),
              "/" === o.Highway.location.pathname
                ? ((o.HomeContact.isHome = !0),
                  (o.HomeContact.tweenParams.cameraPathProgress = 1),
                  o.HomeContact.showHome(!0))
                : ((o.HomeContact.isHome = !1),
                  (o.HomeContact.tweenParams.cameraPathProgress = 0),
                  o.HomeContact.showContact(!0))));
        });
    }
    onLeave() {
      super.onLeave(),
        o.Highway.location.pathname.includes("contact") ||
          null !== o.Highway.location.pathname.match(/^\/$/) ||
          v.ZP.to(o.Gl.cssRenderer.domElement, { autoAlpha: 0, duration: 1, ease: "power2.out" });
    }
    onLeaveCompleted() {
      super.onLeaveCompleted(),
        o.Highway.location.pathname.includes("contact") ||
          null !== o.Highway.location.pathname.match(/^\/$/) ||
          (o.HomeContact.hideUI(), o.HomeContact.destroy());
    }
  }
