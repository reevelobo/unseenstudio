// source: 3329.js lines 12152-12389
class po {
    constructor() {
      (this.sprites = { audio: null }), ho.Howler.mute(!0), (this.html5 = !1);
      const e = navigator ? navigator.userAgent : "",
        t = e.match(/Mac OS X 10_15/),
        i = -1 !== e.indexOf("Safari") && -1 === e.indexOf("Chrome"),
        s = e.match(/Version\/(.*?) /);
      t && i && 15 === parseInt(s[1], 10) && (this.html5 = !0);
      for (const e in this.sprites) this.loadSprite(e);
      this.addDomEvents(),
        document.addEventListener("visibilitychange", () => {
          o.PageLoader.hidden &&
            (document.hidden ? ho.Howler.mute(!0) : o.audioMuted || ho.Howler.mute(!1));
        }),
        (this.activeSounds = {}),
        (this.activeNarration = null);
    }
    loadSprite(e) {
      o.AssetLoader.add(
        new Promise((t, i) => {
          this.sprites[e] = new ho.Howl({
            src: [ft(`audio/${e}.webm`), ft(`audio/${e}.mp3`)],
            sprite: uo[e],
            html5: this.html5,
            onload: () => {
              t();
            },
            onloaderror: (t, s) => {
              console.error(t, s, e), i();
            },
          });
        }),
      );
    }
    unloadSprite(e) {
      this.sprites[e].unload();
    }
    addDomEvents() {
      n.delegate("mouseenter", "[data-audio-enter]", (e) => {
        document.body.classList.contains("is-touch") ||
          this.play({ key: e.currentTarget.dataset.audioEnter, isInteraction: !0 });
      }),
        n.delegate("mouseleave", "[data-audio-leave]", (e) => {
          document.body.classList.contains("is-touch") ||
            this.play({ key: e.currentTarget.dataset.audioLeave, isInteraction: !0 });
        }),
        n.delegate("click", "[data-audio-click]", (e) => {
          this.play({ key: e.currentTarget.dataset.audioClick, isInteraction: !0 });
        }),
        n.delegate("click", "[data-audio-mute]", (e) => {
          e.currentTarget.dataset.audioMute && "" !== e.currentTarget.dataset.audioMute
            ? this.mute(e.currentTarget.dataset.audioMute, !0)
            : this.muteAll(!0);
        }),
        n.delegate("click", "[data-audio-unmute]", (e) => {
          e.currentTarget.dataset.audioUnmute && "" !== e.currentTarget.dataset.audioUnmute
            ? this.mute(e.currentTarget.dataset.audioUnmute, !1)
            : this.muteAll(!1);
        }),
        n.delegate("click", "[data-audio-stop]", (e) => {
          e.currentTarget.dataset.audioStop && "" !== e.currentTarget.dataset.audioStop
            ? this.stop(e.currentTarget.dataset.audioStop)
            : this.stopAll();
        });
    }
    play({ key: e, fade: t, volume: i, speed: s, isInteraction: o, callback: n }) {
      const [r, a] = mo(e);
      if (!this.sprites[r]) return void console.error(`Sound not found - ${r}.${a}`);
      const l = uo[r][a][2];
      if (
        ((l && this.activeSounds[e]) || (this.activeSounds[e] = this.sprites[r].play(a, !1)),
        this.activeSounds[e] &&
          (t && this.sprites[r].fade(t.from, t.to, 1e3 * t.duration, this.activeSounds[e]),
          i && this.sprites[r].volume(i, this.activeSounds[e]),
          s && !this.html5))
      )
        for (let t = 0; t < this.sprites[r]._sounds.length; t++)
          this.sprites[r]._sounds[t]._id === this.activeSounds[e] &&
            this.sprites[r]._sounds[t]._node.bufferSource.playbackRate &&
            (this.sprites[r]._sounds[t]._node.bufferSource.playbackRate.value = s);
      o && !l && delete this.activeSounds[e],
        o ||
          (this.sprites[r].once(
            "stop",
            () => {
              this.activeSounds[e] && delete this.activeSounds[e];
            },
            this.activeSounds[e],
          ),
          l ||
            this.sprites[r].once(
              "end",
              () => {
                this.activeSounds[e] && delete this.activeSounds[e], n && n();
              },
              this.activeSounds[e],
            ));
    }
    isPlaying(e) {
      return !!this.activeSounds[e];
    }
    lerpSpeed(e, t, i) {
      const [s, o] = mo(e);
      if (this.sprites[s]._sprite[o])
        for (let e = 0; e < this.sprites[s]._sounds.length; e++) {
          const a = this.sprites[s]._sounds[e];
          if (a._sprite === o) {
            var n, r;
            const e =
              null == a ||
              null === (n = a._node) ||
              void 0 === n ||
              null === (r = n.bufferSource) ||
              void 0 === r
                ? void 0
                : r.playbackRate.value;
            if (!e) return;
            const s = (e > t ? e - t : t - e) / (i / 50),
              o = setInterval(() => {
                var i, n, r;
                const l =
                  null == a ||
                  null === (i = a._node) ||
                  void 0 === i ||
                  null === (n = i.bufferSource) ||
                  void 0 === n ||
                  null === (r = n.playbackRate) ||
                  void 0 === r
                    ? void 0
                    : r.value;
                if (l)
                  if (e > t) {
                    if (l <= t) return void window.clearInterval(o);
                    a._node.bufferSource.playbackRate.value = l - s;
                  } else {
                    if (l >= t) return void window.clearInterval(o);
                    a._node.bufferSource.playbackRate.value = l + s;
                  }
                else window.clearInterval(o);
              }, 50);
            break;
          }
        }
    }
    filterTo({ key: e, type: t, duration: i, from: s = {}, to: o = {} }) {
      if (this.html5) return void this.fadeToStop({ key: e, duration: 1 });
      const [n, r] = mo(e),
        a = Object.assign({ frequency: 350, q: 1, gain: 0, detune: 0 }, s),
        l = Object.assign({ frequency: 350, q: 1, gain: 0, detune: 0 }, o);
      if (this.sprites[n]._sprite[r])
        for (let e = 0; e < this.sprites[n]._sounds.length; e++) {
          const s = this.sprites[n]._sounds[e];
          if (s._sprite === r) {
            const e = ho.Howler.ctx.createBiquadFilter();
            (e.type = t),
              (e.frequency.value = a.frequency),
              (e.Q.value = a.q),
              (e.gain.value = a.gain),
              (e.detune.value = a.detune),
              s._node.bufferSource.disconnect(),
              s.filter && s.filter.disconnect(),
              s._node.bufferSource.connect(e),
              (s.filter = e),
              e.connect(s._node),
              e.frequency.exponentialRampToValueAtTime(
                l.frequency,
                s._node.context.currentTime + i / 1e3,
              ),
              a.detune !== l.detune &&
                e.detune.exponentialRampToValueAtTime(
                  l.detune,
                  s._node.context.currentTime + i / 1e3,
                ),
              a.q !== l.q &&
                e.q.exponentialRampToValueAtTime(l.q, s._node.context.currentTime + i / 1e3);
            break;
          }
        }
    }
    fadeTo({ key: e, to: t, duration: i, callback: s }) {
      const o = () => {
        s && s();
      };
      if (e) {
        const [s] = mo(e);
        this.activeSounds[e] &&
          (this.sprites[s].once("fade", o, this.activeSounds[e]),
          this.sprites[s].fade(
            this.sprites[s].volume(this.activeSounds[e]),
            t,
            1e3 * i,
            this.activeSounds[e],
          ));
      } else {
        let e = null;
        for (const s in this.activeSounds) {
          const n = this.activeSounds[s],
            [r] = mo(s);
          e || (this.sprites[r].once("fade", o, n), (e = !0)),
            this.sprites[r].fade(this.sprites[r].volume(n), t, 1e3 * i, n);
        }
      }
    }
    fadeToStop({ key: e, to: t = 0, duration: i }) {
      this.fadeTo({ key: e, to: t, duration: i, callback: () => this.stop(e) });
    }
    stop(e) {
      if (this.activeSounds[e]) {
        const [t] = mo(e);
        this.sprites[t].stop(this.activeSounds[e], !1), delete this.activeSounds[e];
      }
    }
    stopAll() {
      ho.Howler.stop(), (this.activeSounds = {});
    }
    setVolume({ key: e, volume: t }) {
      if (this.activeSounds[e]) {
        const [i] = mo(e);
        this.sprites[i].volume(t, this.activeSounds[e]);
      }
    }
    mute(e, t) {
      if (this.activeSounds[e]) {
        const [i] = mo(e);
        this.sprites[i].mute(t, this.activeSounds[e]);
      }
    }
    muteAll(e) {
      ho.Howler.mute(e), n.emit("AudioMute", e);
    }
    duration(e) {
      const [t, i] = mo(e);
      return this.sprites[t]._sprite[i] ? this.sprites[t]._sprite[i][1] : null;
    }
    lerp(e, t, i) {
      return e + (t - e) * (i = (i = i < 0 ? 0 : i) > 1 ? 1 : i);
    }
  }
