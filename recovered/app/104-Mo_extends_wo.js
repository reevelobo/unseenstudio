// source: 3329.js lines 13241-13291
class Mo extends wo {
    onEnter() {
      (o.ASScroll.currentPos = 0),
        o.ASScroll.scrollTo(0),
        (o.Project = new So()),
        super.onEnter(),
        (this.gridSliders = new g(_o)),
        (o.currentProjectMenuId = window.currentProjectMenuId),
        (o.projectLightMode = document.body.classList.contains("dark")),
        o.PageLoader.hiddenPromise.then(() => {
          o.Audio.isPlaying("audio.backing") ||
            (o.Audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } }),
            o.Audio.filterTo({
              key: "audio.backing",
              duration: 1,
              type: "lowpass",
              from: { frequency: 14e3 },
              to: { frequency: 160 },
            }));
        }),
        (this.projectBuilt = new Promise((e) => {
          Promise.all([o.AssetLoader.loaded, o.TextLoader.loaded]).then(() => {
            o.Project.build(), e(), o.ASScroll.on("scroll", o.Navigation.handleScroll);
          });
        }));
    }
    onEnterCompleted() {
      super.onEnterCompleted(),
        o.ASScroll.enable({ newScrollElements: this.page, reset: !0 }),
        o.html.classList.remove("asscroll-disabled"),
        (o.ASScroll.currentPos = 0),
        o.ASScroll.scrollTo(0);
    }
    onLeave() {
      super.onLeave(),
        o.ASScroll.off("scroll", o.Navigation.handleScroll),
        o.projectToProjectTransition ||
          l.ZP.to(o.Gl.screenFxPass.uniforms.u_noiseOnly, {
            value: 0,
            ease: "power2.out",
            duration: 1,
            delay: 2,
          });
    }
    onLeaveCompleted() {
      super.onLeaveCompleted(),
        o.Project.destroy(),
        this.gridSliders.destroy(),
        (o.currentProjectMenuId = 0);
    }
  }
