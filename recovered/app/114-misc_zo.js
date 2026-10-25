// source: 3329.js lines 14369-14414
class zo extends h.Z.Transition {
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
          o.Audio.isPlaying("audio.backing") &&
            o.Audio.filterTo({
              key: "audio.backing",
              duration: 1800,
              type: "lowpass",
              from: { frequency: 14e3 },
              to: { frequency: 160 },
            }),
            e.parentNode.removeChild(e),
            i();
        });
    }
  }

class Go extends wo {
    onEnter() {
      const e = o.urlParams;
      let t;
      if (e.has("ktx")) t = e.get("ktx");
      else {
        if (!window.ktxUrl) return;
        t = window.ktxUrl;
      }
      o.AssetLoader.loadKtxTexture(t).then((e) => {
        const t = new s.Kj0(new s._12(), new s.vBJ({ map: e }));
        window.ktxSize
          ? t.scale.set(window.ktxSize[0], window.ktxSize[1], 1)
          : t.scale.set(1024, 1024, 1),
          o.Gl.scene.add(t);
      }),
        super.onEnter(),
        (this.renderPass = new qi.C(o.Gl.scene, o.Gl.camera)),
        o.Gl.composerPasses.add(this.renderPass, 20),
        (o.Gl.screenFxPass.enabled = !1);
    }
  }
