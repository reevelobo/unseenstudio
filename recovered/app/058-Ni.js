// source: 3329.js lines 7283-7434
class Ni {
    static get selector() {
      return ".js-mute";
    }
    constructor(e) {
      var t, i, s;
      (s = (e) => {
        e
          ? ((o.audioMuted = !0), this.unmuteAnimationTL.pause(), this.muteAnimationTL.restart())
          : ((o.audioMuted = !1), this.muteAnimationTL.pause(), this.unmuteAnimationTL.restart());
      }),
        (i = "onAudioMuteChange") in (t = this)
          ? Object.defineProperty(t, i, {
              value: s,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (t[i] = s),
        n.bindAll(this),
        (this.dom = {
          el: e,
          bg: e.querySelector(".js-mute-bg"),
          icon: e.querySelectorAll(".js-mute-icon"),
          lines: e.querySelectorAll(".js-sound-line"),
          fill: e.querySelectorAll(".js-mute-fill"),
        }),
        (this.scales = [0.4, 0.3, 1, 0.8, 0.6]),
        (o.audioMuted = !1),
        this.build();
    }
    build() {
      this.animateLines(),
        this.resetLines(),
        this.muteAnimation(),
        this.unmuteAnimation(),
        o.audioMuted && (this.mutedOnLoad = !0),
        this.resetLinesTL.play(),
        this.addEvents();
    }
    addEvents() {
      n.on("mouseenter", this.dom.el, this.onMouseEnter),
        n.on("mouseleave", this.dom.el, this.onMouseLeave),
        n.on("click", this.dom.el, this.handleToggle),
        n.on("AudioMute", this.onAudioMuteChange);
    }
    onMouseEnter() {
      o.audioMuted ||
        (this.animateLines(),
        this.animateLinesTL.play(),
        l.ZP.timeline()
          .to(this.dom.bg, { scale: 1.15, duration: 0.25, ease: "none" })
          .to(this.dom.bg, { scale: 1, duration: 0.25, ease: "none" }, "<0.15"));
    }
    onMouseLeave() {
      o.audioMuted ||
        (this.animateLinesTL.pause(),
        this.resetLinesTL.invalidate().restart(),
        this.animateLinesTL.clear());
    }
    handleToggle() {
      var e;
      null === (e = this.toggleTL) || void 0 === e || e.kill(),
        (this.toggleTL = l.ZP.timeline({ defaults: { ease: "none", duration: 0.1 } })),
        o.audioMuted
          ? this.toggleTL
              .to([this.dom.fill, this.dom.bg], { scale: 0.9 })
              .to([this.dom.fill, this.dom.bg], {
                scale: 1.05,
                onComplete: () => {
                  this.unmute();
                },
              })
          : (this.mute(),
            this.toggleTL.to(this.dom.bg, { scale: 0.9 }).to(this.dom.bg, { scale: 1 }));
    }
    mute() {
      (o.audioMuted = !0), o.Audio.muteAll(!0);
    }
    unmute() {
      (o.audioMuted = !1), o.Audio.muteAll(!1);
    }
    animateLines() {
      l.ZP.set(this.dom.lines, { transformOrigin: "50% 100%" }),
        (this.animateLinesTL = l.ZP.timeline({
          repeat: -1,
          repeatRefresh: !0,
          yoyo: !0,
          paused: !0,
        }));
      for (let e = 0; e < this.dom.lines.length; e++)
        this.animateLinesTL.to(
          this.dom.lines[e],
          { scaleY: "random(0.1, 0.95, 0.05)", duration: 0.45, ease: "none" },
          "<",
        );
    }
    resetLines() {
      this.resetLinesTL = l.ZP.timeline({
        paused: !0,
        onComplete: () => {
          this.mutedOnLoad && (this.muteAnimationTL.play(), (this.mutedOnLoad = !1));
        },
      });
      for (let e = 0; e < this.dom.lines.length; e++)
        this.resetLinesTL.to(
          this.dom.lines[e],
          { scaleY: this.scales[e], duration: 0.5, ease: "none" },
          "<",
        );
    }
    muteAnimation() {
      this.muteAnimationTL = l.ZP.timeline({
        paused: !0,
        defaults: { ease: "expo.inOut", duration: 0.3 },
        onStart: () => {
          this.animateLinesTL.pause();
        },
      })
        .to(this.dom.icon, { scaleY: 0.15 })
        .to(this.dom.fill, { scale: 1.05, duration: 0.7 }, "<")
        .to(this.dom.lines, { scaleY: 1, stroke: "#fff" }, "<0.05");
    }
    unmuteAnimation() {
      (this.unmuteAnimationTL = l.ZP.timeline({
        paused: !0,
        defaults: { ease: "expo.inOut", duration: 0.5 },
        onComplete: () => {
          this.animateLinesTL.invalidate().restart();
        },
      })),
        this.unmuteAnimationTL
          .to(this.dom.fill, { scale: 0 })
          .to(this.dom.lines, { stroke: "#000" }, "<")
          .to(
            this.dom.icon,
            {
              scaleY: 1,
              onStart: () => {
                this.resetLinesTL.invalidate().restart();
              },
            },
            "<",
          );
    }
    destroy() {
      n.off("mouseenter", this.dom.el, this.onMouseEnter),
        n.off("mouseleave", this.dom.el, this.onMouseLeave),
        n.off("click", this.dom.el, this.handleToggle),
        n.off("AudioMute", this.onAudioMuteChange);
    }
  }
