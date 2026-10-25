// source: 3329.js lines 12817-12864
class Po extends wo {
    onEnter() {
      (this.page = this.wrap.lastElementChild),
        super.loadScripts(),
        (o.ProjectMenu.firstLoad = o.Highway.firstLoad),
        super.onEnter({ loadScripts: !1 }),
        o.AssetLoader.loaded.then(() => {
          o.ProjectMenu.build(o.Highway.firstLoad),
            o.Highway.firstLoad
              ? o.PageLoader.hiddenPromise.then(() => {
                  o.ProjectMenu.in(),
                    o.ProjectMenu.addInteractionEvents(),
                    o.Audio.isPlaying("audio.backing") ||
                      (o.Audio.play({
                        key: "audio.backing",
                        fade: { from: 0, to: 1, duration: 1 },
                      }),
                      o.Audio.filterTo({
                        key: "audio.backing",
                        duration: 1,
                        type: "lowpass",
                        from: { frequency: 14e3 },
                        to: { frequency: 160 },
                      }));
                })
              : o.Audio.isPlaying("audio.backing") ||
                (o.Audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } }),
                setTimeout(() => {
                  o.Audio.filterTo({
                    key: "audio.backing",
                    duration: 1,
                    type: "lowpass",
                    from: { frequency: 14e3 },
                    to: { frequency: 160 },
                  });
                }, 0)),
            l.ZP.to(".js-project-filters", { autoAlpha: 1, delay: 0.1 }),
            "notFound" === o.Highway.From.properties.slug &&
              (o.ProjectMenu.enable(), o.ProjectMenu.addEvents()),
            o.urlParams.has("experiments") &&
              f('.js-project-filters\\:filterBtn[data-filter="experiment"]').click();
        });
    }
    onEnterCompleted() {}
    onLeaveCompleted() {
      super.onLeaveCompleted(), this.isTransitioningToProject || o.ProjectMenu.destroy();
    }
  }
