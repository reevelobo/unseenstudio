// source: 3329.js lines 13292-13355
class Co extends wo {
    onEnter() {
      (o.World.firstLoad = o.Highway.firstLoad),
        (this.page = this.wrap.lastElementChild),
        super.loadScripts(),
        o.World.load(),
        super.onEnter({ loadScripts: !1 }),
        o.AssetLoader.loaded.then(() => {
          o.World.build();
        }),
        o.WorldButton.hideBtn();
    }
    onEnterCompleted() {
      super.onEnterCompleted(),
        o.AssetLoader.loaded.then(() => {
          o.isIOS && o.World && o.World.sampleVideos();
        }),
        o.Cursor.disable(),
        "notFound" === o.Highway.From.properties.slug && o.World.in(),
        o.Audio.isPlaying("audio.world-loop") ||
          o.Audio.play({ key: "audio.world-loop", fade: { from: 0, to: 1, duration: 1 } });
    }
    onLeave() {
      super.onLeave(),
        o.Audio.fadeToStop({ key: "audio.world-loop", duration: 2 }),
        o.Audio.lerpSpeed("audio.world-loop", 0.5, 2e3),
        l.ZP.to(o.Gl.cssRenderer.domElement, { autoAlpha: 0, duration: 0.5, ease: "power2.out" }),
        l.ZP.to(o.World.dom.introWrap, { autoAlpha: 0, duration: 0.5, ease: "power2.out" });
    }
    onLeaveCompleted() {
      super.onLeaveCompleted(), o.World.destroy(), o.WorldButton.showBtn(), o.Cursor.enable();
    }
  }

class jo extends wo {
    onEnter() {
      super.onEnter(),
        o.Gl.composer.readBuffer.dispose(),
        (o.Gl.screenFxPass.uniforms.u_noiseOnly.value = 1);
    }
    onLeave() {
      super.onLeave(),
        l.ZP.to(o.Gl.screenFxPass.uniforms.u_noiseOnly, {
          value: 0,
          ease: "power2.out",
          duration: 1,
          delay: 2,
        });
    }
  }

class Ao extends h.Z.Transition {
    in({ from: e, to: t, trigger: i, done: s }) {
      o.AssetLoader.loaded.then(() => {
        o.PageLoader.hide().then(() => {
          s();
        });
      });
    }
    out({ from: e, trigger: t, done: i }) {
      (o.Highway.cached = o.Highway.cache.has(o.Highway.location.href)),
        o.PageLoader.show().then(() => {
          e.parentNode.removeChild(e), i();
        });
    }
  }
